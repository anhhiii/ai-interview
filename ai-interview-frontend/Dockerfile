# ==========================================
# GIAI ĐOẠN 1: BUILD STAGE
# ==========================================
FROM node:22-alpine AS builder

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .

# Build argument cho API URL (mặc định /api/v1 qua Nginx proxy)
ARG VITE_API_URL=/api/v1
ENV VITE_API_URL=$VITE_API_URL

RUN npm run build

# ==========================================
# GIAI ĐOẠN 2: NGINX PRODUCTION SERVE
# ==========================================
FROM nginx:alpine

# Copy cấu hình Nginx tối ưu cho React SPA & Reverse Proxy
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copy build artifacts từ builder
COPY --from=builder /app/dist /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]

