import { Injectable, NotFoundException, ConflictException, ForbiddenException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { User } from './user.entity';
import { CreateUserInput } from './dto/create-user.input';
import { UpdateUserInput } from './dto/update-user.input';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  async findAll(): Promise<User[]> {
    return this.userRepository.find({
      relations: ['clubMemberships', 'clubMemberships.club'],
    });
  }

  async findOne(id: string): Promise<User> {
    const user = await this.userRepository.findOne({
      where: { id },
      relations: ['clubMemberships', 'clubMemberships.club'],
    });
    if (!user) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }
    return user;
  }

  async findByEmail(email: string): Promise<User | null> {
    return this.userRepository.findOne({
      where: { email },
      select: ['id', 'email', 'firstName', 'lastName', 'passwordHash', 'role', 'avatar', 'emailVerified', 'mfaEnabled'],
    });
  }

  async findByGoogleId(googleId: string): Promise<User | null> {
    return this.userRepository.findOne({
      where: { googleId },
    });
  }

  async create(createUserInput: CreateUserInput, emailVerificationToken?: string): Promise<User> {
    const existingUser = await this.findByEmail(createUserInput.email);
    if (existingUser) {
      throw new ConflictException('An account with this email already exists. Please sign in instead.');
    }

    const passwordHash = await bcrypt.hash(createUserInput.password, 10);

    const user = this.userRepository.create({
      ...createUserInput,
      passwordHash,
      emailVerified: false,
      emailVerificationToken: emailVerificationToken || undefined,
    });

    return this.userRepository.save(user);
  }

  async createGoogleUser(profile: {
    googleId: string;
    email: string;
    firstName: string;
    lastName: string;
    avatar?: string;
  }): Promise<User> {
    const user = this.userRepository.create({
      ...profile,
      passwordHash: '',
      emailVerified: true,
    });
    return this.userRepository.save(user);
  }

  async setVerificationToken(userId: string, token: string): Promise<User> {
    const user = await this.findOne(userId);
    if (user.emailVerified) {
      throw new ConflictException('Email is already verified');
    }
    user.emailVerificationToken = token;
    return this.userRepository.save(user);
  }

  async verifyEmail(token: string): Promise<User> {
    const user = await this.userRepository.findOne({
      where: { emailVerificationToken: token },
      select: ['id', 'email', 'firstName', 'lastName', 'role', 'emailVerified', 'emailVerificationToken'],
    });
    if (!user) {
      throw new NotFoundException('Invalid or expired verification token');
    }
    user.emailVerified = true;
    user.emailVerificationToken = undefined;
    return this.userRepository.save(user);
  }

  async findPublicProfile(id: string): Promise<User> {
    const user = await this.findOne(id);

    if (!user.showEmail) {
      user.email = '';
    }
    if (!user.showPronouns) {
      user.pronouns = undefined;
    }
    if (!user.showMajor) {
      user.major = undefined;
    }
    if (!user.showGraduationYear) {
      user.graduationYear = undefined;
    }
    if (!user.showSocials) {
      user.linkedIn = undefined;
      user.instagram = undefined;
      user.website = undefined;
    }

    return user;
  }

  async update(id: string, updateUserInput: UpdateUserInput, callerId?: string): Promise<User> {
    if (callerId && callerId !== id) {
      throw new ForbiddenException('You can only update your own profile');
    }

    const user = await this.findOne(id);

    if (updateUserInput.password) {
      (updateUserInput as any).passwordHash = await bcrypt.hash(updateUserInput.password, 10);
      delete updateUserInput.password;
    }

    Object.assign(user, updateUserInput);
    return this.userRepository.save(user);
  }

  async remove(id: string): Promise<boolean> {
    const user = await this.findOne(id);
    await this.userRepository.remove(user);
    return true;
  }

  async setMfaCode(userId: string, hashedCode: string, expiresAt: Date): Promise<void> {
    await this.userRepository.update(userId, {
      mfaCode: hashedCode,
      mfaCodeExpiresAt: expiresAt,
    });
  }

  async getMfaFields(userId: string): Promise<User> {
    const user = await this.userRepository.findOne({
      where: { id: userId },
      select: ['id', 'email', 'firstName', 'lastName', 'role', 'avatar', 'emailVerified', 'mfaEnabled', 'mfaCode', 'mfaCodeExpiresAt'],
    });
    if (!user) {
      throw new NotFoundException(`User with ID ${userId} not found`);
    }
    return user;
  }

  async clearMfaCode(userId: string): Promise<void> {
    await this.userRepository.update(userId, {
      mfaCode: undefined as any,
      mfaCodeExpiresAt: undefined as any,
    });
  }

  async validatePassword(user: User, password: string): Promise<boolean> {
    return bcrypt.compare(password, user.passwordHash);
  }
}
