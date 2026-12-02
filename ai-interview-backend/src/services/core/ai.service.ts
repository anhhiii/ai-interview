import { ai, AI_MODEL_CONFIG } from '../../config/ai.config';
import { InterviewLanguage } from '@prisma/client';
import {
  CV_ANALYSIS_RESPONSE_SCHEMA,
  CV_ANALYSIS_SYSTEM_PROMPT,
  getCVAnalysisUserPrompt,
} from '../../prompts/cv-analysis.prompt';
import {
  CV_OPTIMIZATION_SYSTEM_PROMPT,
  CV_OPTIMIZATION_RESPONSE_SCHEMA,
  getCVOptimizationUserPrompt,
} from '../../prompts/cv-optimization.prompt';
import {
  CREATE_QUESTIONS_SYSTEM_PROMPT,
  getCreateQuestionsUserPrompt,
  CREATE_QUESTIONS_RESPONSE_SCHEMA,
  GenerateQuestionsInput,
} from '../../prompts/create-quesition-interview.prompt';
import {
  INTERVIEW_CHAT_RESPONSE_SCHEMA,
  getInterviewChatUserPrompt,
  getInterviewChatSystemPrompt,
  InterviewChatInput,
} from '../../prompts/interview-chat.prompt';
import {
  SubmitInterviewResultInput,
  getSubmitInterviewResultSystemPrompt,
  getSubmitInterviewResultUserPrompt,
  SUBMIT_INTERVIEW_RESULT_RESPONSE_SCHEMA,
} from '../../prompts/submit-interview-result.prompt';
import { AppException } from '../../exceptions';

const isOverloadedOrRateLimited = (error: any): boolean => {
  const status = error?.status || error?.code || error?.statusCode;
  const message = error?.message || '';
  return (
    status === 503 ||
    status === 429 ||
    status === 'UNAVAILABLE' ||
    message.includes('503') ||
    message.includes('high demand') ||
    message.includes('UNAVAILABLE') ||
    message.includes('Resource has been exhausted')
  );
};

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export class AiService {
  private async generateWithFallback(
    params: {
      contents: any;
      config: any;
    },
    preferredModel: string = AI_MODEL_CONFIG.model,
  ) {
    const modelsToTry = [
      preferredModel,
      ...(preferredModel !== AI_MODEL_CONFIG.fallbackModel ? [AI_MODEL_CONFIG.fallbackModel] : []),
    ];

    let lastError: any = null;

    for (const model of modelsToTry) {
      for (let attempt = 1; attempt <= 2; attempt++) {
        try {
          return await ai.models.generateContent({
            model,
            contents: params.contents,
            config: params.config,
          });
        } catch (error: any) {
          lastError = error;
          if (
            error?.status === 404 ||
            error?.message?.includes('no longer available') ||
            error?.message?.includes('NOT_FOUND')
          ) {
            console.warn(
              `⚠️ [Gemini API] Model "${model}" không còn khả dụng (404/Retired). Đang chuyển sang model tiếp theo...`,
            );
            break;
          }
          if (isOverloadedOrRateLimited(error)) {
            console.warn(
              `⚠️ [Gemini API] Model "${model}" quá tải (503/429) ở lần thử ${attempt}. ${
                attempt < 2
                  ? 'Đang thử lại sau 1.5s...'
                  : model !== modelsToTry[modelsToTry.length - 1]
                    ? `Tự động chuyển sang fallback model "${AI_MODEL_CONFIG.fallbackModel}"...`
                    : ''
              }`,
            );
            if (attempt < 2) {
              await delay(1500);
              continue;
            }
          } else {
            throw error;
          }
        }
      }
    }

    throw lastError;
  }

  private async generateStreamWithFallback(
    params: {
      contents: any;
      config: any;
    },
    preferredModel: string = AI_MODEL_CONFIG.model,
  ) {
    const modelsToTry = [
      preferredModel,
      ...(preferredModel !== AI_MODEL_CONFIG.fallbackModel ? [AI_MODEL_CONFIG.fallbackModel] : []),
    ];

    let lastError: any = null;

    for (const model of modelsToTry) {
      for (let attempt = 1; attempt <= 2; attempt++) {
        try {
          return await ai.models.generateContentStream({
            model,
            contents: params.contents,
            config: params.config,
          });
        } catch (error: any) {
          lastError = error;
          if (
            error?.status === 404 ||
            error?.message?.includes('no longer available') ||
            error?.message?.includes('NOT_FOUND')
          ) {
            console.warn(
              `⚠️ [Gemini API] Model "${model}" không còn khả dụng (404/Retired). Đang chuyển sang model tiếp theo...`,
            );
            break;
          }
          if (isOverloadedOrRateLimited(error)) {
            console.warn(
              `⚠️ [Gemini API Stream] Model "${model}" quá tải (503/429) ở lần thử ${attempt}. ${
                attempt < 2
                  ? 'Đang thử lại sau 1.5s...'
                  : model !== modelsToTry[modelsToTry.length - 1]
                    ? `Tự động chuyển sang fallback model "${AI_MODEL_CONFIG.fallbackModel}"...`
                    : ''
              }`,
            );
            if (attempt < 2) {
              await delay(1500);
              continue;
            }
          } else {
            throw error;
          }
        }
      }
    }

    throw lastError;
  }

  async transcribeAudio(
    audioBuffer: Buffer,
    mimeType: string,
    language: InterviewLanguage = InterviewLanguage.VIETNAMESE,
  ): Promise<string> {
    const langStr = language === InterviewLanguage.ENGLISH ? 'Tiếng Anh' : 'Tiếng Việt';
    try {
      const response = await this.generateWithFallback(
        {
          contents: [
            {
              role: 'user',
              parts: [
                {
                  inlineData: {
                    data: audioBuffer.toString('base64'),
                    mimeType,
                  },
                },
                {
                  text: `Bạn là một chuyên gia nhận diện giọng nói. Ngôn ngữ của đoạn hội thoại này là: ${langStr}. Hãy chuyển đổi đoạn âm thanh này thành văn bản một cách chính xác nhất. Chỉ trả về văn bản được nói, không thêm bất kỳ nhận xét, chú thích hay văn bản nào khác. Nếu không nghe rõ, hãy trả về rỗng.`,
                },
              ],
            },
          ],
          config: {
            temperature: 0.1, // Low temperature for factual transcription
          },
        },
        AI_MODEL_CONFIG.model,
      );

      return response.text?.trim() || '';
    } catch (error) {
      console.error('Lỗi khi transcribe audio với Gemini:', error);
      throw new AppException('Lỗi chuyển đổi giọng nói thành văn bản', 500);
    }
  }

  async analysisCV(cvContent: string, jobDescription: string) {
    try {
      const userPrompt = getCVAnalysisUserPrompt(cvContent, jobDescription);

      const response = await this.generateWithFallback({
        contents: userPrompt,
        config: {
          ...AI_MODEL_CONFIG.config,
          systemInstruction: CV_ANALYSIS_SYSTEM_PROMPT,
          responseSchema: CV_ANALYSIS_RESPONSE_SCHEMA,
        },
      });

      if (!response.text) {
        throw new Error('AI không trả về nội dung phân tích.');
      }
      return JSON.parse(response.text);
    } catch (error: any) {
      console.error('AI Service Error:', error);
      throw new (Error as any)('Lỗi khi kết nối với bộ não AI.', { cause: error });
    }
  }

  async optimizeCV(cvContent: string, missingKeywords: string[], improvementSuggestions: any[]) {
    try {
      const userPrompt = getCVOptimizationUserPrompt(
        cvContent,
        missingKeywords,
        improvementSuggestions,
      );

      const response = await this.generateWithFallback({
        contents: userPrompt,
        config: {
          ...AI_MODEL_CONFIG.config,
          systemInstruction: CV_OPTIMIZATION_SYSTEM_PROMPT,
          responseSchema: CV_OPTIMIZATION_RESPONSE_SCHEMA,
        },
      });

      if (!response.text) {
        throw new Error('AI không trả về nội dung tối ưu.');
      }
      return JSON.parse(response.text);
    } catch (error: any) {
      console.error('AI Service Error:', error);
      throw new (Error as any)('Lỗi khi kết nối với bộ não AI (optimizeCV).', { cause: error });
    }
  }

  async createQuestionForInterview(input: GenerateQuestionsInput) {
    try {
      const userPrompt = getCreateQuestionsUserPrompt(input);

      const response = await this.generateWithFallback({
        contents: userPrompt,
        config: {
          ...AI_MODEL_CONFIG.config,
          systemInstruction: CREATE_QUESTIONS_SYSTEM_PROMPT,
          responseSchema: CREATE_QUESTIONS_RESPONSE_SCHEMA,
        },
      });

      if (!response.text) {
        throw new Error('AI không phản hồi dữ liệu câu hỏi phỏng vấn.');
      }

      const parsed = JSON.parse(response.text);
      if (parsed && Array.isArray(parsed.questions)) {
        return parsed.questions.map((q: any) => ({
          title: q.title || q.topic || 'Chủ đề phỏng vấn',
          reason: q.reason || q.explanation || 'Đánh giá năng lực chuyên môn của ứng viên.',
        })) as { title: string; reason: string }[];
      } else {
        throw new Error('Cấu trúc câu hỏi trả về từ AI không đúng định dạng mong muốn.');
      }
    } catch (error: any) {
      console.error('Lỗi khi gọi AI thiết lập bộ câu hỏi:', error);
      throw new (Error as any)('Lỗi khi kết nối với bộ não AI.', { cause: error });
    }
  }

  async chatInterview(input: InterviewChatInput, onStream?: (text: string) => void) {
    const systemInstruction = getInterviewChatSystemPrompt(input);
    const userPrompt = getInterviewChatUserPrompt(input);

    // 1. Nếu không có callback onStream (ví dụ khi khởi động phiên startInterviewSession),
    // dùng non-streaming để tối ưu tốc độ, độ ổn định và loại bỏ hoàn toàn lỗi SSE buffer của SDK.
    if (!onStream) {
      try {
        const response = await this.generateWithFallback({
          contents: userPrompt,
          config: {
            ...AI_MODEL_CONFIG.config,
            systemInstruction,
            responseSchema: INTERVIEW_CHAT_RESPONSE_SCHEMA,
          },
        });

        if (!response.text) {
          throw new Error('AI không phản hồi dữ liệu hội thoại phỏng vấn.');
        }

        const parsed = JSON.parse(response.text) as {
          reply: string;
          suggestedAction: 'CONTINUE' | 'TRANSITION' | 'FINISH';
        };

        if (!parsed.reply || !parsed.suggestedAction) {
          throw new Error('Cấu trúc phản hồi chat từ AI không đúng định dạng mong muốn.');
        }

        return parsed;
      } catch (error: any) {
        console.error('Lỗi khi gọi AI chat phỏng vấn (non-stream):', error);
        throw new (Error as any)('Lỗi khi kết nối với bộ não AI.', { cause: error });
      }
    }

    // 2. Khi có onStream, thực hiện streaming và bọc try-catch phòng trường hợp stream đứt quãng
    try {
      const responseStream = await this.generateStreamWithFallback({
        contents: userPrompt,
        config: {
          ...AI_MODEL_CONFIG.config,
          systemInstruction,
          responseSchema: INTERVIEW_CHAT_RESPONSE_SCHEMA,
        },
      });

      let fullText = '';
      let lastExtractedReply = '';

      try {
        for await (const chunk of responseStream) {
          if (chunk.text) {
            fullText += chunk.text;
            // Regex bóc tách chữ nằm trong field "reply": "..."
            const match = fullText.match(/"reply"\s*:\s*"((?:\\.|[^"\\])*)"?/);
            if (match && match[1]) {
              const currentReply = match[1]
                .replace(/\\n/g, '\n')
                .replace(/\\"/g, '"')
                .replace(/\\\\/g, '\\');

              if (currentReply !== lastExtractedReply) {
                lastExtractedReply = currentReply;
                onStream(currentReply);
              }
            }
          }
        }
      } catch (streamErr: any) {
        console.warn('⚠️ [Stream Warning] Quá trình stream gặp cảnh báo:', streamErr?.message);
      }

      // Nếu đã gom được fullText và parse thành công
      if (fullText) {
        try {
          const parsed = JSON.parse(fullText) as {
            reply: string;
            suggestedAction: 'CONTINUE' | 'TRANSITION' | 'FINISH';
          };
          if (parsed.reply && parsed.suggestedAction) {
            return parsed;
          }
        } catch {
          // fullText chưa hoàn thiện JSON
        }
      }

      // Fallback sang non-streaming nếu stream bị đứt quãng giữa chừng
      console.warn(
        '⚠️ [Stream Fallback] Tự động chuyển sang non-streaming để hoàn tất câu trả lời...',
      );
      const fallbackResponse = await this.generateWithFallback({
        contents: userPrompt,
        config: {
          ...AI_MODEL_CONFIG.config,
          systemInstruction,
          responseSchema: INTERVIEW_CHAT_RESPONSE_SCHEMA,
        },
      });

      if (!fallbackResponse.text) {
        throw new Error('AI không phản hồi dữ liệu hội thoại phỏng vấn.');
      }

      const parsedFallback = JSON.parse(fallbackResponse.text) as {
        reply: string;
        suggestedAction: 'CONTINUE' | 'TRANSITION' | 'FINISH';
      };

      if (parsedFallback.reply) {
        onStream(parsedFallback.reply);
      }

      return parsedFallback;
    } catch (error: any) {
      console.error('Lỗi khi gọi AI chat phỏng vấn (stream):', error);
      throw new (Error as any)('Lỗi khi kết nối với bộ não AI.', { cause: error });
    }
  }
  async submitInterviewResult(input: SubmitInterviewResultInput) {
    try {
      const systemInstruction = getSubmitInterviewResultSystemPrompt(input);
      const userPrompt = getSubmitInterviewResultUserPrompt(input);

      const response = await this.generateWithFallback({
        contents: userPrompt,
        config: {
          ...AI_MODEL_CONFIG.config,
          systemInstruction,
          responseSchema: SUBMIT_INTERVIEW_RESULT_RESPONSE_SCHEMA,
        },
      });

      if (!response.text) {
        throw new Error('AI không phản hồi dữ liệu báo cáo đánh giá.');
      }

      // 3. Parse JSON từ phản hồi của AI
      const parsed = JSON.parse(response.text) as {
        generalEvaluation: {
          overall: { score: number; reason: string };
          domain: { score: number; reason: string };
          problemSolving: { score: number; reason: string };
          clarity: { score: number; reason: string };
          confidence: { score: number; reason: string };
          relevance: { score: number; reason: string };
        };
        recommendation: string;
        summary: string;
        strengths: string[];
        weaknesses: string[];
        learningPath: string[];
        questionEvaluations: Array<{
          questionIndex: number;
          questionTitle: string;
          feedback: string;
          score: number;
        }>;
      };

      // Tùy chọn: Validate cấu trúc cơ bản
      if (!parsed.generalEvaluation || !parsed.recommendation || !Array.isArray(parsed.strengths)) {
        throw new Error('Cấu trúc phản hồi phân tích từ AI không đúng định dạng Schema quy định.');
      }

      return parsed;
    } catch (error: any) {
      console.error('Lỗi khi gọi AI submit interview result:', error);
      throw new (Error as any)('Lỗi khi kết nối với bộ não AI.', { cause: error });
    }
  }
}

export const aiService = new AiService();
