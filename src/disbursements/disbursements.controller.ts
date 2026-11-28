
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

import { DisbursementsService } from './disbursements.service';

import { CreateDisbursementDto } from './dto/create-disbursement.dto';
import { UpdateDisbursementDto } from './dto/update-disbursement.dto';

import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { UserRole } from '../users/user.entity';

@ApiTags('Disbursements')
@Controller('disbursements')
export class DisbursementsController {
  constructor(
    private readonly disbursementsService: DisbursementsService,
  ) {}

  // CREATE - ADMIN
  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Menambahkan data pencairan beasiswa' })
  create(@Body() dto: CreateDisbursementDto) {
    return this.disbursementsService.create(dto);
  }

  // READ ALL - AUTHENTICATED USER
  @Get()
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Mengambil semua data pencairan beasiswa' })
  findAll() {
    return this.disbursementsService.findAll();
  }

  // READ DETAIL - AUTHENTICATED USER
  @Get(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Mengambil detail pencairan beasiswa' })
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.disbursementsService.findOne(id);
  }

  // UPDATE - ADMIN
  @Patch(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Memperbarui data pencairan beasiswa' })
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateDisbursementDto,
  ) {
    return this.disbursementsService.update(id, dto);
  }

  // DELETE - ADMIN
  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Menghapus data pencairan beasiswa' })
  remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.disbursementsService.remove(id);
  }
}
