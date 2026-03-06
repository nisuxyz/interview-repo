import { SetMetadata } from '@nestjs/common';

/**
 * Roles decorator -- sets metadata on route handlers for the AuthGuard to read.
 *
 * Usage:
 *   @Roles('viewer', 'admin')
 *   @Get()
 *   getTasks() { ... }
 */
export const ROLES_KEY = 'roles';
export const Roles = (...roles: string[]) => SetMetadata(ROLES_KEY, roles);
