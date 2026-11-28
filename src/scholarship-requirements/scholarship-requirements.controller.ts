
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

import { ScholarshipRequirementsService } from './scholarship-requirements.service';

import { CreateScholarshipRequirementDto } from './dto/create-scholarship-requirement.dto';
import { UpdateScholarshipRequirementDto } from './dto/update-scholarship-requirement.dto';

import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { UserRole } from '../users/user.entity';

@ApiTags('Scholarship Requirements')
@Controller('scholarship-requirements')
export class ScholarshipRequirementsController {
  constructor(
    private readonly scholarshipRequirementsService: ScholarshipRequirementsService,
  ) {}

  // CREATE - ADMIN ONLY
  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Membuat persyaratan beasiswa baru (Admin)' })
  @ApiResponse({ status: 201, description: 'Persyaratan berhasil dibuat' })
  create(@Body() dto: CreateScholarshipRequirementDto) {
    return this.scholarshipRequirementsService.create(dto);
  }

  // READ ALL - AUTHENTICATED USERS
  @Get()
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Mengambil semua persyaratan beasiswa' })
  findAll() {
    return this.scholarshipRequirementsService.findAll();
  }

  // READ BY ID - AUTHENTICATED USERS
  @Get(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Mengambil detail persyaratan berdasarkan ID' })
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.scholarshipRequirementsService.findOne(id);
  }

  // UPDATE - ADMIN ONLY
  @Patch(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Mengubah persyaratan beasiswa (Admin)' })
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateScholarshipRequirementDto,
  ) {
    return this.scholarshipRequirementsService.update(id, dto);
  }

  // DELETE - ADMIN ONLY
  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Menghapus persyaratan beasiswa (Admin)' })
  remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.scholarshipRequirementsService.remove(id);
  }
}
