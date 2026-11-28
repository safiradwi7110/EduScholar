
import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';

import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsersModule } from './users/users.module';
import { ScholarshipProvidersModule } from './scholarship-providers/scholarship-providers.module';
import { ScholarshipsModule } from './scholarships/scholarships.module';
import { ScholarshipCriteriaModule } from './scholarship-criteria/scholarship-criteria.module';
import { ScholarshipRequirementsModule } from './scholarship-requirements/scholarship-requirements.module';
import { ApplicationsModule } from './applications/applications.module';
import { ApplicationDocumentsModule } from './application-documents/application-documents.module';
import { VerificationsModule } from './verifications/verifications.module';
import { AssessmentsModule } from './assessments/assessments.module';
import { AssessmentScoresModule } from './assessment-scores/assessment-scores.module';
import { ApplicationDecisionsModule } from './application-decisions/application-decisions.module';
import { ScholarshipRecipientsModule } from './scholarship-recipients/scholarship-recipients.module';
import { DisbursementsModule } from './disbursements/disbursements.module';
import { AuthModule } from './auth/auth.module';

@Module({
  imports: [
    UsersModule,
    ScholarshipProvidersModule,
    ScholarshipsModule,
    ScholarshipCriteriaModule,
    ScholarshipRequirementsModule,
    ApplicationsModule,
    ApplicationDocumentsModule,
    VerificationsModule,
    AssessmentsModule,
    AssessmentScoresModule,
    ApplicationDecisionsModule,

    // Membaca konfigurasi dari file .env
    ConfigModule.forRoot({
      isGlobal: true,
    }),

    // Menghubungkan NestJS dengan PostgreSQL
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],

      useFactory: (configService: ConfigService) => ({
        type: 'postgres',
        url: configService.getOrThrow<string>('DATABASE_URL'),

        autoLoadEntities: true,
        synchronize: false,

        ssl: {
          rejectUnauthorized: false,
        },

        logging: true,
      }),
    }),

    ScholarshipRecipientsModule,

    DisbursementsModule,

    AuthModule,
  ],

  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
