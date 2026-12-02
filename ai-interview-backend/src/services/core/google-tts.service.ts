import { MsEdgeTTS, OUTPUT_FORMAT } from 'msedge-tts';
import { AppException } from '../../exceptions';
import { InterviewPersona, InterviewLanguage } from '@prisma/client';
import { PERSONA_VOICES } from '../../const/persona-tts';

export class GoogleTtsService {
  async synthesizeSpeech(
    text: string,
    language: InterviewLanguage = InterviewLanguage.VIETNAMESE,
    persona: InterviewPersona = InterviewPersona.PROFESSIONAL,
  ): Promise<Buffer> {
    const voiceConfig =
      PERSONA_VOICES[language]?.[persona] ||
      PERSONA_VOICES[InterviewLanguage.VIETNAMESE][InterviewPersona.PROFESSIONAL];

    try {
      const tts = new MsEdgeTTS();
      await tts.setMetadata(voiceConfig.voiceId, OUTPUT_FORMAT.AUDIO_24KHZ_48KBITRATE_MONO_MP3);

      const { audioStream } = tts.toStream(text);
      const chunks: Buffer[] = [];

      return await new Promise<Buffer>((resolve, reject) => {
        audioStream.on('data', (chunk: Buffer) => chunks.push(chunk));
        audioStream.on('end', () => resolve(Buffer.concat(chunks)));
        audioStream.on('error', (err: Error) => reject(err));
      });
    } catch (error) {
      console.warn(
        'Edge TTS không khả dụng, trả về buffer rỗng để không làm gián đoạn luồng chat:',
        error,
      );
      return Buffer.alloc(0);
    }
  }
}

export const googleTtsService = new GoogleTtsService();
