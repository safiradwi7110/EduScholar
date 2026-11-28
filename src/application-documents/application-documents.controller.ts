
import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
  ParseUUIDPipe,
  UseGuards,
} from '@nestjs/common';

import {
  ApiTags,
  ApiOperation,
  ApiBearerAuth,
} from '@nestjs/swagger';

import { ApplicationDocumentsService } from './application-documents.service';

import { CreateApplicationDocumentDto } from './dto/create-application-document.dto';
import { UpdateApplicationDocumentDto } from './dto/update-application-document.dto';

import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { UserRole } from '../users/user.entity';

@ApiTags('Application Documents')
@Controller('application-documents')
export class ApplicationDocumentsController {
  constructor(
    private readonly applicationDocumentsService: ApplicationDocumentsService,
  ) {}

  // CREATE - STUDENT ONLY
  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.STUDENT)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Menambahkan dokumen pendaftaran (Student)' })
  create(@Body() dto: CreateApplicationDocumentDto) {
    return this.applicationDocumentsService.create(dto);
  }

  // READ ALL - AUTHENTICATED USERS
  @Get()
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Mengambil semua dokumen pendaftaran' })
  findAll() {
    return this.applicationDocumentsService.findAll();
  }

  // READ BY ID - AUTHENTICATED USERS
  @Get(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Mengambil dokumen berdasarkan ID' })
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.applicationDocumentsService.findOne(id);
  }

  // UPDATE - ADMIN ONLY
  @Patch(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Memperbarui dokumen pendaftaran (Admin)' })
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateApplicationDocumentDto,
  ) {
    return this.applicationDocumentsService.update(id, dto);
  }

  // DELETE - ADMIN ONLY
  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Menghapus dokumen pendaftaran (Admin)' })
  remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.applicationDocumentsService.remove(id);
  }
}
