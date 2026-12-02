import { InterviewPersona, InterviewLanguage } from '@prisma/client';

export const PERSONA_VOICES: Record<
  InterviewLanguage,
  Record<InterviewPersona, { voiceId: string; speed: number; pitch: number }>
> = {
  [InterviewLanguage.VIETNAMESE]: {
    [InterviewPersona.PROFESSIONAL]: { voiceId: 'vi-VN-HoaiMyNeural', speed: 1.0, pitch: 0.0 }, // Nữ, chuẩn mực
    [InterviewPersona.FRIENDLY]: { voiceId: 'vi-VN-NamMinhNeural', speed: 0.95, pitch: 0.5 }, // Nam, giọng ấm
    [InterviewPersona.STRICT]: { voiceId: 'vi-VN-NamMinhNeural', speed: 1.05, pitch: -1.0 }, // Nam, trầm
    [InterviewPersona.CHEERFUL]: { voiceId: 'vi-VN-HoaiMyNeural', speed: 1.1, pitch: 1.0 }, // Nữ, cao
  },
  [InterviewLanguage.ENGLISH]: {
    [InterviewPersona.PROFESSIONAL]: { voiceId: 'en-US-JennyNeural', speed: 1.0, pitch: 0.0 }, // Nữ, điềm đạm
    [InterviewPersona.FRIENDLY]: { voiceId: 'en-US-GuyNeural', speed: 1.0, pitch: 0.0 }, // Nam, thân thiện
    [InterviewPersona.STRICT]: { voiceId: 'en-US-ChristopherNeural', speed: 1.0, pitch: -1.0 }, // Nam, trầm ấm, nghiêm
    [InterviewPersona.CHEERFUL]: { voiceId: 'en-US-AriaNeural', speed: 1.1, pitch: 1.0 }, // Nữ, năng động
  },
  [InterviewLanguage.BILINGUAL]: {
    [InterviewPersona.PROFESSIONAL]: { voiceId: 'en-US-JennyNeural', speed: 1.0, pitch: 0.0 }, // Mặc định dùng tiếng Anh cho song ngữ
    [InterviewPersona.FRIENDLY]: { voiceId: 'en-US-GuyNeural', speed: 1.0, pitch: 0.0 },
    [InterviewPersona.STRICT]: { voiceId: 'en-US-ChristopherNeural', speed: 1.0, pitch: -1.0 },
    [InterviewPersona.CHEERFUL]: { voiceId: 'en-US-AriaNeural', speed: 1.1, pitch: 1.0 },
  },
};
