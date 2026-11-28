
import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  ParseUUIDPipe,
  UseGuards,
} from '@nestjs/common';

import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
} from '@nestjs/swagger';

import { ScholarshipProvidersService } from './scholarship-providers.service';
import { CreateScholarshipProviderDto } from './dto/create-scholarship-provider.dto';
import { UpdateScholarshipProviderDto } from './dto/update-scholarship-provider.dto';

import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { UserRole } from '../users/user.entity';

@ApiTags('Scholarship Providers')
@Controller('scholarship-providers')
export class ScholarshipProvidersController {
  constructor(
    private readonly scholarshipProvidersService: ScholarshipProvidersService,
  ) {}

  // CREATE - ADMIN ONLY
  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Membuat scholarship provider baru (Admin)' })
  @ApiResponse({ status: 201, description: 'Provider berhasil dibuat' })
  create(@Body() dto: CreateScholarshipProviderDto) {
    return this.scholarshipProvidersService.create(dto);
  }

  // READ ALL - AUTHENTICATED USERS
  @Get()
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Mengambil semua scholarship provider' })
  findAll() {
    return this.scholarshipProvidersService.findAll();
  }

  // READ ONE - AUTHENTICATED USERS
  @Get(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Mengambil detail scholarship provider' })
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.scholarshipProvidersService.findOne(id);
  }

  // UPDATE - ADMIN ONLY
  @Patch(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Mengubah scholarship provider (Admin)' })
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateScholarshipProviderDto,
  ) {
    return this.scholarshipProvidersService.update(id, dto);
  }

  // DELETE - ADMIN ONLY
  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Menghapus scholarship provider (Admin)' })
  remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.scholarshipProvidersService.remove(id);
  }
}
