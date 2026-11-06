import nodemailer from 'nodemailer';
import type { Transporter } from 'nodemailer';
import { verifyAccountTemplate, resetPasswordTemplate } from '../../utils/mail.template';
import dotenv from 'dotenv';
dotenv.config();

class MailService {
  private transporter: Transporter | null = null;

  constructor() {
    const user = process.env.NODEMAILER_EMAIL || process.env.EMAIL_USER;
    const pass = process.env.NODEMAILER_PASSWORD || process.env.EMAIL_PASS;

    if (user && pass) {
      this.transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
          user,
          pass,
        },
      });
    }
  }

  private async sendEmail(
    recipientEmail: string,
    subject: string,
    htmlContent: string,
  ): Promise<boolean> {
    try {
      // 1. Gửi qua Nodemailer SMTP nếu có cấu hình
      if (this.transporter) {
        const fromEmail = process.env.NODEMAILER_EMAIL || process.env.EMAIL_USER;
        const info = await this.transporter.sendMail({
          from: `"AI Interview" <${fromEmail}>`,
          to: recipientEmail,
          subject,
          html: htmlContent,
        });
        console.log('✅ Đã gửi Email qua Nodemailer thành công:', info.messageId);
        return true;
      }

      // 2. Dự phòng: Gửi qua URL_EMAIL API nếu có
      if (process.env.URL_EMAIL) {
        const url = `${process.env.URL_EMAIL}/api/email/send`;
        const response = await fetch(url, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ recipientEmail, subject, content: htmlContent }),
        });

        if (response.ok) {
          console.log('✅ Đã gửi Email qua Email API thành công');
          return true;
        }
      }

      console.warn('⚠️ Chưa cấu hình NODEMAILER_EMAIL hoặc NODEMAILER_PASSWORD trong .env');
      return false;
    } catch (error) {
      console.error('💥 Lỗi khi gửi Email:', error);
      return false;
    }
  }

  /**
   * Gửi mã OTP xác thực tài khoản
   */
  async sendVerifyAccountOtp(email: string, otp: string): Promise<boolean> {
    console.log(`📧 Đang gửi OTP xác thực tài khoản tới ${email}...`);
    const content = verifyAccountTemplate(otp);
    return this.sendEmail(email, 'Mã xác thực tài khoản - AI Interview', content);
  }

  /**
   * Gửi mã OTP đặt lại mật khẩu
   */
  async sendResetPasswordOtp(email: string, otp: string): Promise<boolean> {
    console.log(`📧 Đang gửi OTP đặt lại mật khẩu tới ${email}...`);
    const content = resetPasswordTemplate(otp);
    return this.sendEmail(email, 'Mã đặt lại mật khẩu - AI Interview', content);
  }
}

export const mailService = new MailService();
export { MailService };
