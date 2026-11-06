import express from 'express';
import { interviewAIController } from '../../../controllers/v1/client/interview-ai.controller';
import { auth } from '../../../middlewares/auth.middleware';
import { validate } from '../../../middlewares/validate.middleware';
import {
  interviewAISchema,
  chatMessageWithTTSSchema,
} from '../../../validations/interview-ai.validation';
import multer from 'multer';
import { chatRateLimiter, aiHeavyLimiter } from '../../../middlewares/rate-limit.middleware';

const audioUpload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 10 * 1024 * 1024, // Giới hạn 10MB cho file âm thanh
  },
  fileFilter: (_req, file, cb) => {
    if (file.mimetype.startsWith('audio/') || file.mimetype === 'video/webm') {
      cb(null, true);
    } else {
      cb(new Error('Chỉ chấp nhận file định dạng âm thanh (audio/webm, wav, mp3,...)'));
    }
  },
});

const router = express.Router();

router.post(
  '/setup',
  auth,
  aiHeavyLimiter,
  validate(interviewAISchema),
  interviewAIController.setupInterview,
);
router.get('/:id', auth, interviewAIController.getInterview);
router.get('/:id/messages', auth, interviewAIController.getInterviewMessages); // Bổ sung API lấy lịch sử tin nhắn
router.get('/:id/stream', auth, interviewAIController.streamInterviewEvents); // Bổ sung API SSE stream
router.post('/:id/start', auth, aiHeavyLimiter, interviewAIController.startInterview);
router.post('/:id/chat', auth, chatRateLimiter, interviewAIController.sendChatMessage);
router.post(
  '/:id/chat-audio',
  auth,
  chatRateLimiter,
  audioUpload.single('audio'),
  validate(chatMessageWithTTSSchema),
  interviewAIController.sendChatMessageWithTTS,
);
router.post('/:id/submit', auth, aiHeavyLimiter, interviewAIController.submitInterviewResult);
router.get('/:id/result', auth, interviewAIController.getInterviewResult);

export default router;
