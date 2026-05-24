import {
  Injectable,
  NestMiddleware,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as jwt from 'jsonwebtoken';
@Injectable()
export class AuthenticationMiddleware implements NestMiddleware {
  constructor(private readonly configService: ConfigService) {}
  use(req: any, res: any, next: (error?: any) => void) {
    const [_bearer, token] = (req.headers['authorization'] || '').split(' ');
    if (!token) {
      throw new UnauthorizedException();
    }
    try {
      const payload = jwt.verify(
        token,
        this.configService.getOrThrow('JWT_SECRET'),
      );
      req['user'] = payload;
    } catch (e) {
      throw new UnauthorizedException();
    }
    next();
  }
}
