import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateApplicationDecisionsTable1795741166642 implements MigrationInterface {
    name = 'CreateApplicationDecisionsTable1795741166642'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TYPE "public"."application_decisions_status_enum" AS ENUM('ACCEPTED', 'REJECTED')`);
        await queryRunner.query(`CREATE TABLE "application_decisions" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "status" "public"."application_decisions_status_enum" NOT NULL, "reason" text, "decided_at" TIMESTAMP NOT NULL DEFAULT now(), "application_id" uuid NOT NULL, "admin_id" uuid NOT NULL, CONSTRAINT "PK_46be316ea762306a2322ba57be4" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "application_decisions" ADD CONSTRAINT "FK_f45230a500a1882fd913ae6c75f" FOREIGN KEY ("application_id") REFERENCES "applications"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "application_decisions" ADD CONSTRAINT "FK_eb6eb4d5448925fad4f204acb94" FOREIGN KEY ("admin_id") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "application_decisions" DROP CONSTRAINT "FK_eb6eb4d5448925fad4f204acb94"`);
        await queryRunner.query(`ALTER TABLE "application_decisions" DROP CONSTRAINT "FK_f45230a500a1882fd913ae6c75f"`);
        await queryRunner.query(`DROP TABLE "application_decisions"`);
        await queryRunner.query(`DROP TYPE "public"."application_decisions_status_enum"`);
    }

}
