import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { ScholarshipProvider } from './scholarship-provider.entity';
import { ScholarshipProvidersService } from './scholarship-providers.service';
import { ScholarshipProvidersController } from './scholarship-providers.controller';

@Module({
  imports: [TypeOrmModule.forFeature([ScholarshipProvider])],
  providers: [ScholarshipProvidersService],
  exports: [ScholarshipProvidersService],
  controllers: [ScholarshipProvidersController],
})
export class ScholarshipProvidersModule {}