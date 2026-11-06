# Hướng Dẫn Triển Khai Docker & CI/CD (Deployment Guide)

Hệ thống AI Interview được đóng gói hoàn chỉnh bằng Docker và tự động hóa toàn bộ quy trình CI/CD qua GitHub Actions kết nối trực tiếp với tài khoản GitHub: **[anhhiii/ai-interview](https://github.com/anhhiii/ai-interview)**.

---

## 📁 1. Cấu Trúc Các File Triển Khai

```text
ai-interview/
├── .github/
│   └── workflows/
│       ├── deploy.yml            # Pipeline CI/CD tự động build, test, push Docker & deploy
│       └── cypress.yml           # Pipeline chạy E2E tests với Cypress
├── ai-interview-backend/
│   ├── Dockerfile                # Multi-stage build Node.js 22 + Chromium (Puppeteer)
│   ├── .dockerignore
│   └── .env.example              # Mẫu biến môi trường Backend
├── ai-interview-frontend/
│   ├── Dockerfile                # Multi-stage build Vite + Nginx Alpine
│   ├── nginx.conf                # Nginx SPA config + Gzip + Reverse Proxy /api/v1
│   └── .dockerignore
├── docker-compose.yml            # Chạy toàn bộ hệ thống bằng Docker Compose (Build tại chỗ)
└── docker-compose.prod.yml       # Chạy Production kéo Image từ GitHub Packages (GHCR)
```

---

## 🚀 2. Chạy Hệ Thống Nhanh Bằng Docker Compose (Local Dev / Staging)

### Bước 1: Chuẩn bị file `.env`
Đảm bảo bạn đã có file `.env` tại thư mục `ai-interview-backend/.env` (tham khảo mẫu tại `.env.example`).

### Bước 2: Khởi động hệ thống
Từ thư mục gốc của dự án (`ai-interview`), chạy lệnh:
```bash
docker compose up -d --build
```

### Bước 3: Truy cập ứng dụng
* **Frontend Web:** [http://localhost](http://localhost) (Cổng 80)
* **Backend API:** [http://localhost:3000](http://localhost:3000) (Cổng 3000)
* **API Documentation / Health:** [http://localhost:3000/api/v1](http://localhost:3000/api/v1)

### Bước 4: Chạy nạp dữ liệu mẫu (Seeding) trong Container
```bash
docker compose exec backend npx prisma db seed
```

---

## 🔄 3. Cơ Chế CI/CD Trên GitHub Actions

Pipeline trong file [`.github/workflows/deploy.yml`](file:///.github/workflows/deploy.yml) sẽ tự động kích hoạt khi có commit đẩy lên nhánh `main`, `master` hoặc khi tạo Git tag phiên bản `v*.*.*`:

1. **Giai đoạn 1 (CI - Validation):**
   - Cài đặt môi trường Node.js 22.
   - Biên dịch và kiểm tra kiểu dữ liệu của cả Backend (Prisma generate, `npm run build`) và Frontend (`npm run build`).
2. **Giai đoạn 2 (Docker Build & Push GHCR):**
   - Đóng gói Docker Image đa tầng siêu nhẹ.
   - Tự động đẩy hình ảnh lên **GitHub Container Registry (GHCR)**:
     - `ghcr.io/anhhiii/ai-interview-backend:latest`
     - `ghcr.io/anhhiii/ai-interview-frontend:latest`
3. **Giai đoạn 3 (CD - Automated Deployment):**
   - Tự động kết nối SSH đến máy chủ Production (VPS/Cloud) thông qua GitHub Secrets.
   - Kéo Image mới nhất và khởi động lại container không gián đoạn (`zero downtime`).

---

## 🔑 4. Cấu Hình GitHub Secrets (Dành Cho Triển Khai Lên Server VPS)

Nếu bạn muốn tự động deploy lên VPS (Ubuntu / Debian / CentOS) qua SSH, hãy vào GitHub:
👉 **Repository Settings** $\rightarrow$ **Secrets and variables** $\rightarrow$ **Actions** $\rightarrow$ **New repository secret**:

| Tên Secret | Ý nghĩa | Ví dụ |
| :--- | :--- | :--- |
| `SERVER_HOST` | IP hoặc Domain của máy chủ VPS | `103.xxx.xxx.xxx` |
| `SERVER_USER` | Tên người dùng SSH | `root` hoặc `ubuntu` |
| `SERVER_SSH_KEY` | Khóa SSH Private Key (`id_rsa`) | `-----BEGIN OPENSSH PRIVATE KEY...` |
| `SERVER_PORT` | Cổng SSH của server (tùy chọn) | `22` |

> [!NOTE]
> Nếu bạn chưa cấu hình các Secret SSH trên, pipeline vẫn sẽ build và push Docker Image lên GitHub Packages thành công bình thường mà không bị báo lỗi gián đoạn.



