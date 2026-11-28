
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
  ApiBearerAuth,
} from '@nestjs/swagger';

import { ScholarshipRecipientsService } from './scholarship-recipients.service';

import { CreateScholarshipRecipientDto } from './dto/create-scholarship-recipient.dto';
import { UpdateScholarshipRecipientDto } from './dto/update-scholarship-recipient.dto';

import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { UserRole } from '../users/user.entity';

@ApiTags('Scholarship Recipients')
@Controller('scholarship-recipients')
export class ScholarshipRecipientsController {
  constructor(
    private readonly scholarshipRecipientsService: ScholarshipRecipientsService,
  ) {}

  // CREATE - ADMIN
  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Menambahkan penerima beasiswa' })
  create(@Body() dto: CreateScholarshipRecipientDto) {
    return this.scholarshipRecipientsService.create(dto);
  }

  // READ ALL - AUTHENTICATED USER
  @Get()
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Mengambil semua penerima beasiswa' })
  findAll() {
    return this.scholarshipRecipientsService.findAll();
  }

  // READ DETAIL - AUTHENTICATED USER
  @Get(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Mengambil detail penerima beasiswa' })
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.scholarshipRecipientsService.findOne(id);
  }

  // UPDATE - ADMIN
  @Patch(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Memperbarui data penerima beasiswa' })
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateScholarshipRecipientDto,
  ) {
    return this.scholarshipRecipientsService.update(id, dto);
  }

  // DELETE - ADMIN
  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Menghapus data penerima beasiswa' })
  remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.scholarshipRecipientsService.remove(id);
  }
}
