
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

import { AssessmentScoresService } from './assessment-scores.service';
import { CreateAssessmentScoreDto } from './dto/create-assessment-score.dto';
import { UpdateAssessmentScoreDto } from './dto/update-assessment-score.dto';

import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { UserRole } from '../users/user.entity';

@ApiTags('Assessment Scores')
@Controller('assessment-scores')
export class AssessmentScoresController {
  constructor(
    private readonly assessmentScoresService: AssessmentScoresService,
  ) {}

  // CREATE - SELECTOR AND ADMIN
  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.SELECTOR, UserRole.ADMIN)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Menambahkan nilai assessment' })
  create(@Body() dto: CreateAssessmentScoreDto) {
    return this.assessmentScoresService.create(dto);
  }

  // READ ALL - AUTHENTICATED USERS
  @Get()
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Mengambil semua nilai assessment' })
  findAll() {
    return this.assessmentScoresService.findAll();
  }

  // READ BY ID - AUTHENTICATED USERS
  @Get(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Mengambil detail nilai assessment' })
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.assessmentScoresService.findOne(id);
  }

  // UPDATE - SELECTOR AND ADMIN
  @Patch(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.SELECTOR, UserRole.ADMIN)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Memperbarui nilai assessment' })
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateAssessmentScoreDto,
  ) {
    return this.assessmentScoresService.update(id, dto);
  }

  // DELETE - ADMIN ONLY
  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Menghapus nilai assessment (Admin)' })
  remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.assessmentScoresService.remove(id);
  }
}
