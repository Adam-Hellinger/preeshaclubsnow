import { Injectable, UnauthorizedException, BadRequestException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { v4 as uuidv4 } from 'uuid';
import * as bcrypt from 'bcrypt';
import { UsersService } from '../users/users.service';
import { User } from '../users/user.entity';
import { LoginInput } from './dto/login.input';
import { RegisterInput } from './dto/register.input';
import { AuthPayload } from './dto/auth-payload.output';
import { EmailService } from '../email/email.service';

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
    private readonly emailService: EmailService,
  ) {}

  async validateUser(email: string, password: string): Promise<User | null> {
    const user = await this.usersService.findByEmail(email);
    if (user && (await this.usersService.validatePassword(user, password))) {
      return user;
    }
    return null;
  }

  async login(loginInput: LoginInput): Promise<AuthPayload> {
    const user = await this.validateUser(loginInput.email, loginInput.password);
    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    if (user.mfaEnabled) {
      return this.initiateMfaChallenge(user);
    }

    return this.generateTokens(user);
  }

  private async initiateMfaChallenge(user: User): Promise<AuthPayload> {
    const code = Math.floor(100000 + Math.random() * 900000).toString();
    const hashedCode = await bcrypt.hash(code, 10);
    const expiresAt = new Date(Date.now() + 10 * 60 * 1000);

    await this.usersService.setMfaCode(user.id, hashedCode, expiresAt);

    try {
      await this.emailService.sendMfaCode(user.email, code, user.firstName);
    } catch (err) {
      console.error('Failed to send MFA code:', err);
    }

    const mfaToken = this.jwtService.sign(
      { sub: user.id, purpose: 'mfa' },
      { expiresIn: '10m' },
    );

    return {
      accessToken: '',
      refreshToken: '',
      user,
      mfaRequired: true,
      mfaToken,
    };
  }

  async verifyMfa(mfaToken: string, code: string): Promise<AuthPayload> {
    let payload: any;
    try {
      payload = this.jwtService.verify(mfaToken);
    } catch {
      throw new UnauthorizedException('MFA session expired. Please sign in again.');
    }

    if (payload.purpose !== 'mfa') {
      throw new UnauthorizedException('Invalid MFA token');
    }

    const user = await this.usersService.getMfaFields(payload.sub);

    if (!user.mfaCode || !user.mfaCodeExpiresAt) {
      throw new UnauthorizedException('No MFA code pending. Please sign in again.');
    }

    if (new Date() > user.mfaCodeExpiresAt) {
      await this.usersService.clearMfaCode(user.id);
      throw new UnauthorizedException('MFA code has expired. Please request a new one.');
    }

    const codeValid = await bcrypt.compare(code, user.mfaCode);
    if (!codeValid) {
      throw new UnauthorizedException('Invalid verification code');
    }

    await this.usersService.clearMfaCode(user.id);

    const fullUser = await this.usersService.findOne(user.id);
    return this.generateTokens(fullUser);
  }

  async resendMfaCode(mfaToken: string): Promise<boolean> {
    let payload: any;
    try {
      payload = this.jwtService.verify(mfaToken);
    } catch {
      throw new UnauthorizedException('MFA session expired. Please sign in again.');
    }

    if (payload.purpose !== 'mfa') {
      throw new UnauthorizedException('Invalid MFA token');
    }

    const user = await this.usersService.getMfaFields(payload.sub);
    const code = Math.floor(100000 + Math.random() * 900000).toString();
    const hashedCode = await bcrypt.hash(code, 10);
    const expiresAt = new Date(Date.now() + 10 * 60 * 1000);

    await this.usersService.setMfaCode(user.id, hashedCode, expiresAt);

    try {
      await this.emailService.sendMfaCode(user.email, code, user.firstName);
    } catch (err) {
      console.error('Failed to send MFA code:', err);
    }

    return true;
  }

  async register(registerInput: RegisterInput): Promise<AuthPayload> {
    const token = uuidv4();
    const user = await this.usersService.create(registerInput, token);

    try {
      await this.emailService.sendVerificationEmail(user.email, token, user.firstName);
    } catch (err) {
      console.error('Failed to send verification email:', err);
    }

    return this.generateTokens(user);
  }

  async validateGoogleUser(profile: {
    googleId: string;
    email: string;
    firstName: string;
    lastName: string;
    avatar?: string;
  }): Promise<User> {
    let user = await this.usersService.findByGoogleId(profile.googleId);
    if (user) {
      return user;
    }

    user = await this.usersService.findByEmail(profile.email);
    if (user) {
      return this.usersService.update(user.id, { googleId: profile.googleId } as any);
    }

    const newUser = await this.usersService.createGoogleUser(profile);

    try {
      await this.emailService.sendWelcomeEmail(newUser.email, newUser.firstName);
    } catch (err) {
      console.error('Failed to send welcome email:', err);
    }

    return newUser;
  }

  async googleLogin(user: User): Promise<AuthPayload> {
    return this.generateTokens(user);
  }

  async refreshToken(refreshToken: string): Promise<AuthPayload> {
    try {
      const payload = this.jwtService.verify(refreshToken, {
        secret: this.configService.get('JWT_REFRESH_SECRET'),
      });

      const user = await this.usersService.findOne(payload.sub);
      return this.generateTokens(user);
    } catch {
      throw new UnauthorizedException('Invalid refresh token');
    }
  }

  private generateTokens(user: User): AuthPayload {
    const payload = { sub: user.id, email: user.email, role: user.role };

    const accessToken = this.jwtService.sign(payload);
    const refreshToken = this.jwtService.sign(payload, {
      secret: this.configService.get('JWT_REFRESH_SECRET'),
      expiresIn: this.configService.get('JWT_REFRESH_EXPIRES_IN', '30d'),
    });

    return {
      accessToken,
      refreshToken,
      user,
      mfaRequired: false,
    };
  }

  async resendVerificationEmail(userId: string): Promise<boolean> {
    const token = uuidv4();
    const user = await this.usersService.setVerificationToken(userId, token);
    await this.emailService.sendVerificationEmail(user.email, token, user.firstName);
    return true;
  }

  async verifyEmail(token: string): Promise<User> {
    if (!token) {
      throw new BadRequestException('Token is required');
    }
    const user = await this.usersService.verifyEmail(token);

    try {
      await this.emailService.sendWelcomeEmail(user.email, user.firstName);
    } catch (err) {
      console.error('Failed to send welcome email:', err);
    }

    return user;
  }

  async validateToken(token: string): Promise<User | null> {
    try {
      const payload = this.jwtService.verify(token);
      return this.usersService.findOne(payload.sub);
    } catch {
      return null;
    }
  }
}
