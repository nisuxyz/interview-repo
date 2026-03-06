import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { ROLES_KEY } from './roles.decorator';

/**
 * Mock auth guard for development/testing.
 *
 * Assigns a mock user to every request. The role defaults to 'admin'
 * but can be overridden via the x-user-role header (useful for e2e tests).
 *
 * In production this would validate a real JWT or session token.
 */
@Injectable()
export class AuthGuard implements CanActivate {
  constructor(private reflector: Reflector) { }

  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest();

    // Attach a mock user -- role is configurable via header for testing
    request.user = {
      sub: 'mock-user-001',
      email: 'dev@company.com',
      role: request.headers['x-user-role'] || 'admin',
    };

    // Check roles metadata (set by the @Roles() decorator)
    const requiredRoles = this.reflector.get<string[]>(
      ROLES_KEY,
      context.getHandler(),
    );

    if (requiredRoles?.length && !requiredRoles.includes(request.user.role)) {
      throw new ForbiddenException(
        `Role '${request.user.role}' is not authorized. Required: ${requiredRoles.join(', ')}`,
      );
    }

    return true;
  }
}
