import { Resolver, Mutation, Args, Query } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { LoginInput } from './dto/login.input';
import { RegisterInput } from './dto/register.input';
import { AuthPayload } from './dto/auth-payload.output';
import { JwtAuthGuard } from './guards/jwt-auth.guard';
import { CurrentUser } from './decorators/current-user.decorator';
import { User } from '../users/user.entity';

@Resolver()
export class AuthResolver {
  constructor(private readonly authService: AuthService) {}

  @Mutation(() => AuthPayload)
  login(@Args('input') loginInput: LoginInput) {
    return this.authService.login(loginInput);
  }

  @Mutation(() => AuthPayload)
  register(@Args('input') registerInput: RegisterInput) {
    return this.authService.register(registerInput);
  }

  @Mutation(() => AuthPayload)
  refreshToken(@Args('refreshToken') refreshToken: string) {
    return this.authService.refreshToken(refreshToken);
  }

  @Query(() => User)
  @UseGuards(JwtAuthGuard)
  currentUser(@CurrentUser() user: User) {
    return user;
  }

  @Mutation(() => Boolean)
  @UseGuards(JwtAuthGuard)
  resendVerificationEmail(@CurrentUser() user: User) {
    return this.authService.resendVerificationEmail(user.id);
  }

  @Mutation(() => AuthPayload)
  verifyMfa(
    @Args('mfaToken') mfaToken: string,
    @Args('code') code: string,
  ) {
    return this.authService.verifyMfa(mfaToken, code);
  }

  @Mutation(() => Boolean)
  resendMfaCode(@Args('mfaToken') mfaToken: string) {
    return this.authService.resendMfaCode(mfaToken);
  }
}
