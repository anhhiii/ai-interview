# ==========================================
# GIAI ĐOẠN 1: BUILD STAGE
# ==========================================
FROM node:22-bookworm-slim AS builder

WORKDIR /app

# Cài đặt OpenSSL cần thiết cho Prisma Client
RUN apt-get update -y && apt-get install -y openssl ca-certificates && rm -rf /var/lib/apt/lists/*

COPY package*.json ./
COPY prisma ./prisma/

# Cài đặt toàn bộ dependencies (bao gồm devDependencies để biên dịch TypeScript)
RUN npm ci --ignore-scripts

# Copy toàn bộ mã nguồn
COPY . .

# Generate Prisma Client & Build TypeScript sang thư mục dist
RUN npx prisma generate
RUN npm run build

# ==========================================
# GIAI ĐOẠN 2: PRODUCTION RUNTIME
# ==========================================
FROM node:22-bookworm-slim AS runner

WORKDIR /app

# Cài đặt Chromium và font chữ để Puppeteer xuất PDF CV tiếng Việt chuẩn xác
RUN apt-get update && apt-get install -y \
    chromium \
    fonts-ipafont-gothic \
    fonts-wqy-zenhei \
    fonts-freefont-ttf \
    openssl \
    ca-certificates \
    --no-install-recommends \
    && rm -rf /var/lib/apt/lists/*

# Cấu hình Puppeteer dùng Chromium của hệ thống
ENV PUPPETEER_SKIP_CHROMIUM_DOWNLOAD=true
ENV PUPPETEER_EXECUTABLE_PATH=/usr/bin/chromium
ENV NODE_ENV=production
ENV PORT=3000

# Copy package files và prisma
COPY package*.json ./
COPY prisma ./prisma/

# Cài đặt production dependencies & copy Prisma runtime client từ builder
RUN npm ci --omit=dev --ignore-scripts
COPY --from=builder /app/node_modules/.prisma ./node_modules/.prisma

# Copy code JavaScript đã build từ builder
COPY --from=builder /app/dist ./dist

# Đảm bảo quyền thư mục cho user node
RUN chown -R node:node /app

USER node

EXPOSE 3000

CMD ["node", "dist/index.js"]

