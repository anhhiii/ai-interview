import rateLimit from 'express-rate-limit';

/**
 * Giới hạn chung cho toàn bộ hệ thống API
 */
export const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 phút
  max: 1500, // Tối đa 1500 request từ mỗi IP trong 15 phút (cho phép Polling QR Code thoải mái)
  message: {
    success: false,
    message: 'Bạn đã gửi quá nhiều yêu cầu, vui lòng thử lại sau 15 phút.',
  },
  standardHeaders: true, // Trả về thông tin giới hạn trong headers `RateLimit-*`
  legacyHeaders: false, // Tắt header `X-RateLimit-*` cũ
});

/**
 * Giới hạn khắt khe cho các API nhạy cảm (Login, Register, OTP)
 * Chống brute-force và spam mail
 */
export const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 phút
  max: 15, // Tối đa 15 lần thử trong 15 phút
  message: {
    success: false,
    message: 'Quá nhiều lần thử đăng nhập/đăng ký không thành công. Vui lòng thử lại sau 15 phút.',
  },
  standardHeaders: true,
  legacyHeaders: false,
});

/**
 * Giới hạn gửi OTP: 10 phút mới được gửi lại 1 lần
 */
export const otpLimiter = rateLimit({
  windowMs: 3 * 60 * 1000, // 3 phút
  max: 1, // Chỉ cho phép 1 lần gửi trong 3 phút
  message: {
    success: false,
    message: 'Vui lòng đợi 3 phút trước khi yêu cầu mã OTP mới.',
  },
  standardHeaders: true,
  legacyHeaders: false,
  skipSuccessfulRequests: false, // Tính cả request thành công
});

export const chatRateLimiter = rateLimit({
  windowMs: 10 * 1000, // 10 giây
  max: 3,
  keyGenerator: (req) => (req as any).user?.id || req.ip || 'unknown',
  validate: { keyGeneratorIpFallback: false },
  message: {
    success: false,
    error: 'Bạn đang gửi tin nhắn quá nhanh. Vui lòng chờ một chút!',
  },
  standardHeaders: true,
  legacyHeaders: false,
});

/**
 * Giới hạn cho các tác vụ AI nặng (Tạo phòng, Phân tích CV, Nộp kết quả)
 * 30 lượt / 5 phút trên mỗi User/IP
 */
export const aiHeavyLimiter = rateLimit({
  windowMs: 5 * 60 * 1000, // 5 phút
  max: 30,
  keyGenerator: (req) => (req as any).user?.id || req.ip || 'unknown',
  validate: { keyGeneratorIpFallback: false },
  message: {
    success: false,
    error: 'Bạn đã thực hiện quá nhiều thao tác AI. Vui lòng thử lại sau 5 phút.',
  },
  standardHeaders: true,
  legacyHeaders: false,
});
