import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateVerificationsTable1795706837551 implements MigrationInterface {
    name = 'CreateVerificationsTable1795706837551'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TYPE "public"."verifications_status_enum" AS ENUM('APPROVED', 'REJECTED', 'REVISION_REQUIRED')`);
        await queryRunner.query(`CREATE TABLE "verifications" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "status" "public"."verifications_status_enum" NOT NULL, "notes" text, "verified_at" TIMESTAMP NOT NULL DEFAULT now(), "application_document_id" uuid NOT NULL, "verifier_id" uuid NOT NULL, CONSTRAINT "PK_2127ad1b143cf012280390b01d1" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "verifications" ADD CONSTRAINT "FK_57628a2c4d8b9cc31c112ead75d" FOREIGN KEY ("application_document_id") REFERENCES "application_documents"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "verifications" ADD CONSTRAINT "FK_ef0a9933e821a7af8f0df27f9f1" FOREIGN KEY ("verifier_id") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "verifications" DROP CONSTRAINT "FK_ef0a9933e821a7af8f0df27f9f1"`);
        await queryRunner.query(`ALTER TABLE "verifications" DROP CONSTRAINT "FK_57628a2c4d8b9cc31c112ead75d"`);
        await queryRunner.query(`DROP TABLE "verifications"`);
        await queryRunner.query(`DROP TYPE "public"."verifications_status_enum"`);
    }

}
