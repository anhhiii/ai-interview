import { Router } from 'express';
import { CvTemplateController } from '../../../controllers/v1/admin/cv-template.controller';
import { auth } from '../../../middlewares/auth.middleware';

const router: Router = Router();

// Client route: cho phép người dùng đã đăng nhập xem danh sách mẫu CV
router.get('/', auth, CvTemplateController.getTemplates);

export default router;
