import {
  Body,
  Controller,
  Get,
  HttpCode,
  Post,
  UnauthorizedException,
  UseGuards,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtAuthGuard } from './guards/jwt-auth.guard';
import { CurrentUser } from './decorators/current-user.decorator';

@Controller('auth')
export class AuthController {
  constructor(private readonly configService: ConfigService) {}

  @Get('profile')
  @UseGuards(JwtAuthGuard)
  getProfile(@CurrentUser() user: { userId: string; email?: string }) {
    return user;
  }

  @Post('verify-beta')
  @HttpCode(200)
  verifyBeta(@Body() body: { password?: string }) {
    const betaEnabled = this.configService.get<string>('BETA_ENABLED', 'true');

    if (betaEnabled !== 'true') {
      return { success: true, gateDisabled: true };
    }

    if (!body.password) {
      throw new UnauthorizedException('Access denied');
    }

    const betaPassword = this.configService.get<string>('BETA_PASSWORD', '');

    if (body.password !== betaPassword) {
      throw new UnauthorizedException('Access denied');
    }

    return { success: true };
  }
}
