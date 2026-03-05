import { Injectable, ExecutionContext } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { GqlExecutionContext } from '@nestjs/graphql';

@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {
  getRequest(context: ExecutionContext) {
    const ctx = GqlExecutionContext.create(context);
    const gqlReq = ctx.getContext().req;
    
    // If it's a GraphQL context, return the request from there
    if (gqlReq) {
      return gqlReq;
    }
    
    // Otherwise, it's a REST context
    return context.switchToHttp().getRequest();
  }
}
