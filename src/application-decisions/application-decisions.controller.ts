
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

import { ApplicationDecisionsService } from './application-decisions.service';

import { CreateApplicationDecisionDto } from './dto/create-application-decision.dto';
import { UpdateApplicationDecisionDto } from './dto/update-application-decision.dto';

import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { UserRole } from '../users/user.entity';

@ApiTags('Application Decisions')
@Controller('application-decisions')
export class ApplicationDecisionsController {
  constructor(
    private readonly applicationDecisionsService: ApplicationDecisionsService,
  ) {}

  // CREATE - ADMIN ONLY
  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Membuat keputusan beasiswa (Admin)' })
  create(@Body() dto: CreateApplicationDecisionDto) {
    return this.applicationDecisionsService.create(dto);
  }

  // READ ALL - AUTHENTICATED USERS
  @Get()
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Mengambil semua keputusan beasiswa' })
  findAll() {
    return this.applicationDecisionsService.findAll();
  }

  // READ BY ID - AUTHENTICATED USERS
  @Get(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Mengambil detail keputusan beasiswa' })
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.applicationDecisionsService.findOne(id);
  }

  // UPDATE - ADMIN ONLY
  @Patch(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Memperbarui keputusan beasiswa (Admin)' })
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateApplicationDecisionDto,
  ) {
    return this.applicationDecisionsService.update(id, dto);
  }

  // DELETE - ADMIN ONLY
  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Menghapus keputusan beasiswa (Admin)' })
  remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.applicationDecisionsService.remove(id);
  }
}
