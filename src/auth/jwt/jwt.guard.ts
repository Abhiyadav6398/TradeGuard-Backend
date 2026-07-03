import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import * as jwt from 'jsonwebtoken';

@Injectable()
export class JwtGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest();

    console.log('==============================');
    console.log(request.headers);

    const authHeader = request.headers.authorization;

    console.log('Authorization =', authHeader);

    if (!authHeader) {
      throw new UnauthorizedException('Token Missing');
    }

    const token = authHeader.replace('Bearer ', '');

    console.log('Token =', token);

    try {
      const decoded = jwt.verify(token, 'TradeGuardSecretKey');

      console.log('Decoded =', decoded);

      request.user = decoded;

      return true;
    } catch (err) {
      console.log('JWT VERIFY ERROR =', err);

      throw new UnauthorizedException('Invalid Token');
    }
  }
}