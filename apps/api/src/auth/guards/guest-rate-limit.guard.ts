import { Injectable, CanActivate, ExecutionContext } from '@nestjs/common';

// Skeleton — real implementation in Step 15.
// Will check Redis for per-IP request count and return 429 if over limit.
@Injectable()
export class GuestRateLimitGuard implements CanActivate {
  canActivate(_context: ExecutionContext): boolean {
    return true;
  }
}
