# AI Interview Platform

Nền tảng luyện tập phỏng vấn thông minh tích hợp AI, hỗ trợ phân tích & tối ưu CV, mô phỏng phỏng vấn bằng giọng nói/video theo thời gian thực và đánh giá kết quả chi tiết.

---

## Chức năng chính

- **Quản lý tài khoản & Phân quyền:** Đăng ký, đăng nhập (Email/Password & Google OAuth), quản lý hồ sơ cá nhân, phân quyền Client / Admin.
- **Quản lý & Tối ưu CV:** Tải lên CV (PDF), phân tích CV bằng AI, gợi ý chỉnh sửa theo vị trí ứng tuyển và hỗ trợ các mẫu CV (CV Templates).
- **Phỏng vấn với AI (AI Interview):**
  - Thiết lập buổi phỏng vấn theo vị trí công việc (Job Templates), cấp độ và persona của người phỏng vấn.
  - Phỏng vấn tương tác qua Text / Voice (Text-to-Speech & Speech-to-Text) / Video.
  - Chấm điểm, nhận xét chi tiết từng câu trả lời và tổng kết năng lực sau buổi phỏng vấn.
- **Dashboard & Theo dõi tiến độ:** Thống kê lịch sử phỏng vấn, biểu đồ hiệu suất và quản lý gói dịch vụ (Subscription).
- **Trang quản trị (Admin):** Quản lý người dùng, mẫu công việc (Job Templates), mẫu CV và dữ liệu hệ thống.

---

## Tech Stack

### Backend (`ai-interview-backend`)
- **Runtime:** Node.js v22+ / v24 (LTS)
- **Framework:** ExpressJS
- **Language:** TypeScript
- **Database:** MongoDB (via Prisma ORM)
- **AI & Services:** Google Gemini / OpenAI, Google Cloud TTS, Cloudinary / Storage
- **Quality & Tooling:** tsx, ESLint, Prettier, Husky, Commitlint, Zod

### Frontend (`ai-interview-frontend`)
- **Framework:** React 19 + Vite
- **Language:** TypeScript
- **Styling:** Tailwind CSS, Framer Motion, Lucide Icons
- **State & Data Fetching:** Zustand, TanStack React Query, Axios
- **Form & Validation:** React Hook Form, Zod

### DevOps & CI/CD
- **Containerization:** Docker, Docker Compose
- **CI/CD:** GitHub Actions (`.github/workflows/deploy.yml`) — tự động kiểm tra build trên PR và build/push Docker image lên GHCR + deploy khi merge vào `main`.

---

## Cấu trúc dự án

```text
ai-interview/
├── .github/workflows/       # GitHub Actions CI/CD
├── ai-interview-backend/    # Backend API (Node.js + Express + TypeScript + Prisma)
│   ├── prisma/              # Prisma schema & seed scripts
│   └── src/
│       ├── config/          # Cấu hình Database, AI, Prisma
│       ├── controllers/v1/  # Xử lý Request/Response (API v1)
│       ├── services/        # Logic nghiệp vụ (Business Logic)
│       ├── routes/v1/       # Định tuyến API (API v1)
│       ├── middlewares/     # Auth, Error, Validate
│       ├── prompts/         # AI Prompts
│       ├── utils/           # JWT, Bcrypt, Helper
│       ├── types/           # TypeScript Types/Interfaces
│       └── validations/     # Zod Schemas
├── ai-interview-frontend/   # Frontend App (React + Vite + TypeScript)
│   └── src/
│       ├── features/        # Modules theo tính năng (auth, cvs, dashboard, ...)
│       ├── pages/           # Các trang giao diện
│       └── ...
└── docker-compose.prod.yml  # Cấu hình chạy Production với Docker
```

---

## 🛠 Quy tắc phát triển (Development Rules)

### 1. Quy tắc đặt tên File (Backend)
- Sử dụng **Số ít (Singular)** và **kebab-case** với file, **số nhiều (Plural)** với thư mục.
- Luôn đi kèm hậu tố (Suffix) theo nhiệm vụ của file: `user.controller.ts`, `auth.service.ts`, `jwt.middleware.ts`.

### 2. Quy tắc Commit Git (Conventional Commits)
Hệ thống sẽ tự động kiểm tra commit thông qua **Husky & Commitlint**:
- `feat:` Thêm tính năng mới
- `fix:` Sửa lỗi
- `docs:` Thay đổi tài liệu
- `style:` Thay đổi format code (không đổi logic)
- `refactor:` Tái cấu trúc code
- `ci:` Thay đổi cấu hình CI/CD
- `chore:` Cập nhật thư viện, cấu hình hệ thống

### 3. Kiểm soát chất lượng (Linting & Formatting)
- Code được tự động kiểm tra bằng **ESLint** và định dạng bằng **Prettier** trước mỗi lần commit.
- Chạy `npm run lint:fix` trong `ai-interview-backend` để tự động sửa lỗi format.

---

## Cài đặt & Chạy dự án (Local)

### 1. Backend
```bash
cd ai-interview-backend
npm install
# Tạo file .env với DATABASE_URL, JWT_ACCESS_SECRET, JWT_REFRESH_SECRET, ...
npx prisma generate
npm run dev
```

### 2. Frontend
```bash
cd ai-interview-frontend
npm install
# Tạo file .env với VITE_API_URL, ...
npm run dev
```

---

## 📜 Các lệnh quan trọng

| Lệnh | Backend (`ai-interview-backend`) | Frontend (`ai-interview-frontend`) |
| --- | --- | --- |
| Chạy dev | `npm run dev` | `npm run dev` |
| Build | `npm run build` | `npm run build` |
| Kiểm tra lint | `npm run lint` | `npm run lint` |
| Sửa lint/format | `npm run lint:fix` | - |

