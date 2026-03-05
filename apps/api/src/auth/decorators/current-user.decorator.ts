import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { GqlExecutionContext } from '@nestjs/graphql';

export const CurrentUser = createParamDecorator(
  (data: unknown, context: ExecutionContext) => {
    const ctx = GqlExecutionContext.create(context);
    const gqlReq = ctx.getContext().req;
    
    // If it's a GraphQL context
    if (gqlReq) {
      return gqlReq.user;
    }
    
    // Otherwise, it's a REST context
    return context.switchToHttp().getRequest().user;
  },
);
