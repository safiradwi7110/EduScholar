
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Scholarship } from '../scholarships/scholarships.entity';
import { User } from '../users/user.entity';
import { ApplicationsService } from './applications.service';
import { ApplicationsController } from './applications.controller';
import { Application } from './applicaton.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Application,
      Scholarship,
      User,
    ]),
  ],
  providers: [ApplicationsService],
  controllers: [ApplicationsController],
  exports: [ApplicationsService],
})
export class ApplicationsModule {}
