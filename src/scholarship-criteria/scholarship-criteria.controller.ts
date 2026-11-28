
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

import { ScholarshipCriteriaService } from './scholarship-criteria.service';

import { CreateScholarshipCriteriaDto } from './dto/create-scholarship-criteria.dto';
import { UpdateScholarshipCriteriaDto } from './dto/update-scholarship-criteria.dto';

import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { UserRole } from '../users/user.entity';

@ApiTags('Scholarship Criteria')
@Controller('scholarship-criteria')
export class ScholarshipCriteriaController {
  constructor(
    private readonly scholarshipCriteriaService: ScholarshipCriteriaService,
  ) {}

  // CREATE - ADMIN ONLY
  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Membuat kriteria beasiswa baru (Admin)' })
  @ApiResponse({ status: 201, description: 'Kriteria berhasil dibuat' })
  create(@Body() dto: CreateScholarshipCriteriaDto) {
    return this.scholarshipCriteriaService.create(dto);
  }

  // READ ALL - AUTHENTICATED USERS
  @Get()
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Mengambil semua kriteria beasiswa' })
  findAll() {
    return this.scholarshipCriteriaService.findAll();
  }

  // READ BY ID - AUTHENTICATED USERS
  @Get(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Mengambil detail kriteria berdasarkan ID' })
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.scholarshipCriteriaService.findOne(id);
  }

  // UPDATE - ADMIN ONLY
  @Patch(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Mengubah data kriteria beasiswa (Admin)' })
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateScholarshipCriteriaDto,
  ) {
    return this.scholarshipCriteriaService.update(id, dto);
  }

  // DELETE - ADMIN ONLY
  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Menghapus kriteria beasiswa (Admin)' })
  remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.scholarshipCriteriaService.remove(id);
  }
}
