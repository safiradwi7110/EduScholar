import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateAssessmentsTable1795707300845 implements MigrationInterface {
    name = 'CreateAssessmentsTable1795707300845'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TYPE "public"."assessments_status_enum" AS ENUM('DRAFT', 'COMPLETED')`);
        await queryRunner.query(`CREATE TABLE "assessments" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "totalScore" numeric(5,2), "status" "public"."assessments_status_enum" NOT NULL DEFAULT 'DRAFT', "recommendation" text, "assessed_at" TIMESTAMP NOT NULL DEFAULT now(), "application_id" uuid NOT NULL, "selector_id" uuid NOT NULL, CONSTRAINT "PK_a3442bd80a00e9111cefca57f6c" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "assessments" ADD CONSTRAINT "FK_db66b8292a37f58378cae08165e" FOREIGN KEY ("application_id") REFERENCES "applications"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "assessments" ADD CONSTRAINT "FK_e65bbb87778f07161eee7ff892c" FOREIGN KEY ("selector_id") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "assessments" DROP CONSTRAINT "FK_e65bbb87778f07161eee7ff892c"`);
        await queryRunner.query(`ALTER TABLE "assessments" DROP CONSTRAINT "FK_db66b8292a37f58378cae08165e"`);
        await queryRunner.query(`DROP TABLE "assessments"`);
        await queryRunner.query(`DROP TYPE "public"."assessments_status_enum"`);
    }

}
