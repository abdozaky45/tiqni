import { CanActivate, ExecutionContext, HttpException, HttpStatus, Injectable } from '@nestjs/common'
import { Request } from 'express'

interface Hit {
  count: number
  resetAt: number
}

const buckets = new Map<string, Hit>()

@Injectable()
export class RateLimitGuard implements CanActivate {
  private readonly windowMs = 60 * 60 * 1000
  private readonly max = 5

  canActivate(context: ExecutionContext): boolean {
    const req = context.switchToHttp().getRequest<Request>()
    const ip = (req.headers['x-forwarded-for'] as string)?.split(',')[0].trim() || req.ip || 'unknown'
    const key = `${ip}:${req.path}`
    const now = Date.now()
    const hit = buckets.get(key)

    if (!hit || hit.resetAt <= now) {
      buckets.set(key, { count: 1, resetAt: now + this.windowMs })
      return true
    }

    if (hit.count >= this.max) {
      throw new HttpException(
        'تجاوزت الحد المسموح. حاول مرة أخرى بعد ساعة.',
        HttpStatus.TOO_MANY_REQUESTS,
      )
    }

    hit.count += 1
    return true
  }
}
