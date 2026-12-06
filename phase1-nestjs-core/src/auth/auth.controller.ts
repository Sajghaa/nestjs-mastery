import { Controller, Post, Body, HttpCode, HttpStatus } from '@nestjs/common';
import { AuthService } from './auth.service';

@Controller({ path: 'auth', version: '1' })
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('signup')
  signup(@Body() body: any) {
    return this.authService.signup(body.email, body.password);
  }

  @HttpCode(HttpStatus.OK)
  @Post('signin')
  signin(@Body() body: any) {
    return this.authService.signin(body.email, body.password);
  }
}