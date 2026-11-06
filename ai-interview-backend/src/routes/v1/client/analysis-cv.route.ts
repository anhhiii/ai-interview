import express from 'express';
import { analysisCVController } from '../../../controllers/v1/client/analysis-cv.controller';
import { auth } from '../../../middlewares/auth.middleware';
import { validate } from '../../../middlewares/validate.middleware';
import { analyzeCvSchema } from '../../../validations/analysis-cv.validation';
import { aiHeavyLimiter } from '../../../middlewares/rate-limit.middleware';

import { cvOptimizationController } from '../../../controllers/v1/client/cv-optimization.controller';

const router = express.Router();

router.post(
  '/analyze',
  auth,
  aiHeavyLimiter,
  validate(analyzeCvSchema),
  analysisCVController.analyzeCV,
);
router.post('/optimize', auth, aiHeavyLimiter, cvOptimizationController.optimizeCV);
router.post('/export-pdf', auth, cvOptimizationController.exportPdf);

export default router;
