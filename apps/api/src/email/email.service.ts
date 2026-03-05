import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as nodemailer from 'nodemailer';

@Injectable()
export class EmailService {
  private transporter: nodemailer.Transporter;
  private from: string;
  private frontendUrl: string;

  constructor(private configService: ConfigService) {
    this.from = this.configService.get('SMTP_FROM', 'noreply@clubsnow.net');
    this.frontendUrl = this.configService.get('FRONTEND_URL', 'http://localhost:5173');

    const host = this.configService.get('SMTP_HOST');
    if (host) {
      this.transporter = nodemailer.createTransport({
        host,
        port: this.configService.get<number>('SMTP_PORT', 587),
        secure: false,
        requireTLS: true,
        auth: {
          user: this.configService.get('SMTP_USER'),
          pass: this.configService.get('SMTP_PASS'),
        },
        debug: true,
        logger: true,
      });
    }
  }

  private baseLayout(content: string): string {
    return `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"></head>
<body style="margin:0;padding:0;background-color:#f3f4f6;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#f3f4f6;padding:32px 16px;">
    <tr><td align="center">
      <table width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background-color:#ffffff;border-radius:12px;overflow:hidden;box-shadow:0 1px 3px rgba(0,0,0,0.1);">
        <!-- Header -->
        <tr>
          <td style="background: linear-gradient(135deg, #dc2626 0%, #b91c1c 100%); padding: 28px 32px; text-align: center;">
            <h1 style="margin:0;color:#ffffff;font-size:22px;font-weight:700;letter-spacing:-0.3px;">ClubsNow</h1>
          </td>
        </tr>
        <!-- Body -->
        <tr>
          <td style="padding:32px;">
            ${content}
          </td>
        </tr>
        <!-- Footer -->
        <tr>
          <td style="padding:20px 32px;background-color:#f9fafb;border-top:1px solid #e5e7eb;text-align:center;">
            <p style="margin:0;color:#9ca3af;font-size:12px;">&copy; ${new Date().getFullYear()} ClubsNow. All rights reserved.</p>
            <p style="margin:4px 0 0;color:#9ca3af;font-size:12px;">
              <a href="${this.frontendUrl}" style="color:#9ca3af;text-decoration:underline;">clubsnow.net</a>
            </p>
          </td>
        </tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;
  }

  private button(text: string, href: string): string {
    return `
<div style="text-align:center;margin:28px 0;">
  <a href="${href}" style="display:inline-block;background-color:#dc2626;color:#ffffff;padding:12px 36px;text-decoration:none;border-radius:8px;font-weight:600;font-size:15px;">
    ${text}
  </a>
</div>`;
  }

  private async send(to: string, subject: string, html: string): Promise<void> {
    if (!this.transporter) {
      console.log(`\n╔══════════════════════════════════════════════════╗`);
      console.log(`║  📧 ${subject.toUpperCase().substring(0, 42).padEnd(42)} ║`);
      console.log(`╠══════════════════════════════════════════════════╣`);
      console.log(`║  To: ${to}`);
      console.log(`╚══════════════════════════════════════════════════╝\n`);
      return;
    }

    await this.transporter.sendMail({
      from: `"ClubsNow" <${this.from}>`,
      to,
      subject,
      html,
    });
  }

  async sendVerificationEmail(to: string, token: string, firstName: string): Promise<void> {
    const apiUrl = this.configService.get(
      'API_URL',
      `http://localhost:${this.configService.get('PORT', '4000')}`,
    );
    const verifyUrl = `${apiUrl}/api/auth/verify-email?token=${token}`;

    const html = this.baseLayout(`
      <h2 style="margin:0 0 8px;color:#111827;font-size:20px;font-weight:700;">Verify your email</h2>
      <p style="margin:0 0 20px;color:#6b7280;font-size:15px;line-height:1.6;">
        Hi ${firstName}, thanks for signing up! Please confirm your email address to get full access to ClubsNow.
      </p>
      ${this.button('Verify Email Address', verifyUrl)}
      <p style="margin:0;color:#9ca3af;font-size:13px;line-height:1.5;word-break:break-all;">
        Or copy this link: <a href="${verifyUrl}" style="color:#dc2626;">${verifyUrl}</a>
      </p>
      <p style="margin:16px 0 0;color:#9ca3af;font-size:12px;">If you didn't create a ClubsNow account, you can safely ignore this email.</p>
    `);

    if (!this.transporter) {
      console.log(`\n╔══════════════════════════════════════════════════════════╗`);
      console.log(`║  📧 EMAIL VERIFICATION (no SMTP configured)            ║`);
      console.log(`╠══════════════════════════════════════════════════════════╣`);
      console.log(`║  To: ${to}`);
      console.log(`║  Link: ${verifyUrl}`);
      console.log(`╚══════════════════════════════════════════════════════════╝\n`);
      return;
    }

    await this.transporter.sendMail({
      from: `"ClubsNow" <${this.from}>`,
      to,
      subject: 'Verify your ClubsNow email',
      html,
    });
  }

  async sendWelcomeEmail(to: string, firstName: string): Promise<void> {
    const clubsUrl = `${this.frontendUrl}/clubs`;
    const settingsUrl = `${this.frontendUrl}/settings`;

    const html = this.baseLayout(`
      <h2 style="margin:0 0 8px;color:#111827;font-size:20px;font-weight:700;">Welcome to ClubsNow! 🎉</h2>
      <p style="margin:0 0 20px;color:#6b7280;font-size:15px;line-height:1.6;">
        Hi ${firstName}, your email is verified and your account is all set. Here's how to get started:
      </p>

      <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:24px;">
        <tr>
          <td style="padding:12px 16px;background-color:#fef2f2;border-radius:8px;margin-bottom:8px;">
            <p style="margin:0;color:#991b1b;font-size:14px;font-weight:600;">📋 Browse & join clubs</p>
            <p style="margin:4px 0 0;color:#b91c1c;font-size:13px;">Discover clubs at your institution or across the platform.</p>
          </td>
        </tr>
        <tr><td style="height:8px;"></td></tr>
        <tr>
          <td style="padding:12px 16px;background-color:#f0fdf4;border-radius:8px;">
            <p style="margin:0;color:#166534;font-size:14px;font-weight:600;">💬 Chat with members</p>
            <p style="margin:4px 0 0;color:#15803d;font-size:13px;">Direct message anyone who shares a club or institution with you.</p>
          </td>
        </tr>
        <tr><td style="height:8px;"></td></tr>
        <tr>
          <td style="padding:12px 16px;background-color:#eff6ff;border-radius:8px;">
            <p style="margin:0;color:#1e40af;font-size:14px;font-weight:600;">📅 Stay in the loop</p>
            <p style="margin:4px 0 0;color:#1d4ed8;font-size:13px;">See upcoming events, announcements, and never miss a meeting.</p>
          </td>
        </tr>
      </table>

      ${this.button('Explore Clubs', clubsUrl)}

      <p style="margin:0;color:#9ca3af;font-size:13px;text-align:center;">
        You can update your profile anytime in <a href="${settingsUrl}" style="color:#dc2626;">Settings</a>.
      </p>
    `);

    await this.send(to, 'Welcome to ClubsNow!', html);
  }

  async sendMfaCode(to: string, code: string, firstName: string): Promise<void> {
    const html = this.baseLayout(`
      <h2 style="margin:0 0 8px;color:#111827;font-size:20px;font-weight:700;">Your login code</h2>
      <p style="margin:0 0 24px;color:#6b7280;font-size:15px;line-height:1.6;">
        Hi ${firstName}, use the code below to complete your sign-in. It expires in 10 minutes.
      </p>
      <div style="text-align:center;margin:0 0 24px;">
        <div style="display:inline-block;background-color:#f3f4f6;border:2px dashed #d1d5db;border-radius:12px;padding:20px 40px;">
          <span style="font-family:'Courier New',monospace;font-size:36px;font-weight:700;letter-spacing:8px;color:#111827;">${code}</span>
        </div>
      </div>
      <p style="margin:0;color:#9ca3af;font-size:13px;text-align:center;">
        If you didn't try to sign in, someone may be using your credentials. Consider changing your password.
      </p>
    `);

    if (!this.transporter) {
      console.log(`\n╔══════════════════════════════════════════════════╗`);
      console.log(`║  🔐 MFA CODE (no SMTP configured)               ║`);
      console.log(`╠══════════════════════════════════════════════════╣`);
      console.log(`║  To: ${to}`);
      console.log(`║  Code: ${code}`);
      console.log(`╚══════════════════════════════════════════════════╝\n`);
      return;
    }

    await this.transporter.sendMail({
      from: `"ClubsNow" <${this.from}>`,
      to,
      subject: `${code} is your ClubsNow login code`,
      html,
    });
  }
}
