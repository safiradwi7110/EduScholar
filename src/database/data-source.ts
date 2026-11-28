
import 'dotenv/config';
import { DataSource } from 'typeorm';

import { User } from '../users/user.entity';
import { StudentProfile } from '../users/student-profile.entity';
import { ScholarshipProvider } from '../scholarship-providers/scholarship-provider.entity';
import { Scholarship } from '../scholarships/scholarships.entity';
import { ScholarshipCriteria } from '../scholarship-criteria/scholarship-criteria.entity';
import { ApplicationDocument } from '../application-documents/application-document.entity';
import { ScholarshipRequirement } from '../scholarship-requirements/scholarship-requirements.entity';
import { Application } from '../applications/applicaton.entity';
import { Verification } from '../verifications/verification.entity';
import { Assessment } from '../assessments/assessment.entity';
import { AssessmentScore } from '../assessment-scores/assessment-score.entity';
import { ApplicationDecision } from '../application-decisions/application-decision.entity';
import { ScholarshipRecipient } from '../scholarship-recipients/scholarship-recipient.entity';
import { Disbursement } from '../disbursements/disbursement.entity';

export const AppDataSource = new DataSource({
  type: 'postgres',
  url: process.env.DATABASE_URL,

  ssl: {
    rejectUnauthorized: false,
  },

  entities: [
    User,
    StudentProfile,
    ScholarshipProvider,
    Scholarship,
    ScholarshipCriteria,
    ScholarshipRequirement,
    Application,
    ApplicationDocument,
    Verification,
    Assessment,
    AssessmentScore,
    ApplicationDecision,
    ScholarshipRecipient,
    Disbursement,
  ],

  migrations: [__dirname + '/migrations/*{.ts,.js}'],

  synchronize: false,
  logging: true,
});
