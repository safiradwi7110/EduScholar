
import {
  Controller,
  Post,
  Body,
  Get,
  UseGuards,
  Request,
} from '@nestjs/common';

import {
  ApiTags,
  ApiOperation,
  ApiBearerAuth,
} from '@nestjs/swagger';

import { Request as ExpressRequest } from 'express';

import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
import { JwtAuthGuard } from './jwt-auth.guard';

@ApiTags('Authentication')
@Controller('auth')
export class AuthController {
  constructor(
    private readonly authService: AuthService,
  ) {}

  // LOGIN
  @Post('login')
  @ApiOperation({
    summary: 'Login pengguna dan mendapatkan JWT token',
  })
  login(@Body() dto: LoginDto) {
    return this.authService.login(dto);
  }

  // GET PROFILE
  @Get('profile')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({
    summary: 'Melihat profil pengguna yang sedang login',
  })
  getProfile(
    @Request()
    req: ExpressRequest & {
      user: {
        userId: string;
        email: string;
        role: string;
      };
    },
  ) {
    return req.user;
  }
}
