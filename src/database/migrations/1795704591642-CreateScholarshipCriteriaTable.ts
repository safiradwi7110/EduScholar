import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateScholarshipCriteriaTable1795704591642 implements MigrationInterface {
    name = 'CreateScholarshipCriteriaTable1795704591642'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "scholarship_criteria" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "name" character varying(150) NOT NULL, "description" text, "weight" numeric(5,2) NOT NULL, "max_score" numeric(5,2) NOT NULL DEFAULT '100', "is_required" boolean NOT NULL DEFAULT true, "created_at" TIMESTAMP NOT NULL DEFAULT now(), "updated_at" TIMESTAMP NOT NULL DEFAULT now(), "scholarship_id" uuid NOT NULL, CONSTRAINT "PK_5de68cd106c974e71283bcdaefe" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "scholarship_criteria" ADD CONSTRAINT "FK_9b25c6528243d20634ca197120a" FOREIGN KEY ("scholarship_id") REFERENCES "scholarships"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "scholarship_criteria" DROP CONSTRAINT "FK_9b25c6528243d20634ca197120a"`);
        await queryRunner.query(`DROP TABLE "scholarship_criteria"`);
    }

}
