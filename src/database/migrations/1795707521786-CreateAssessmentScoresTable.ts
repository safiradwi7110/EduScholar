import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateAssessmentScoresTable1795707521786 implements MigrationInterface {
    name = 'CreateAssessmentScoresTable1795707521786'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "assessment_scores" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "score" numeric(5,2) NOT NULL, "notes" text, "assessment_id" uuid NOT NULL, "criteria_id" uuid NOT NULL, CONSTRAINT "UQ_45643a75d35a329de83589f3e39" UNIQUE ("assessment_id", "criteria_id"), CONSTRAINT "PK_e4ff9a378c0bffd01452253a5da" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "assessment_scores" ADD CONSTRAINT "FK_3960c2c632d88420fed7f03b683" FOREIGN KEY ("assessment_id") REFERENCES "assessments"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "assessment_scores" ADD CONSTRAINT "FK_e22903ce198068d350171ea8aec" FOREIGN KEY ("criteria_id") REFERENCES "scholarship_criteria"("id") ON DELETE RESTRICT ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "assessment_scores" DROP CONSTRAINT "FK_e22903ce198068d350171ea8aec"`);
        await queryRunner.query(`ALTER TABLE "assessment_scores" DROP CONSTRAINT "FK_3960c2c632d88420fed7f03b683"`);
        await queryRunner.query(`DROP TABLE "assessment_scores"`);
    }

}
