import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateScholarshipProvidersTable1795348230557 implements MigrationInterface {
    name = 'CreateScholarshipProvidersTable1795348230557'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TYPE "public"."scholarship_providers_provider_type_enum" AS ENUM('SCHOOL', 'EXTERNAL_INSTITUTION')`);
        await queryRunner.query(`CREATE TABLE "scholarship_providers" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "name" character varying(150) NOT NULL, "provider_type" "public"."scholarship_providers_provider_type_enum" NOT NULL, "description" text, "contact_email" character varying(150), "phone" character varying(20), "created_at" TIMESTAMP NOT NULL DEFAULT now(), "updated_at" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "PK_cf8ccc0897a37a21762b09b320a" PRIMARY KEY ("id"))`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TABLE "scholarship_providers"`);
        await queryRunner.query(`DROP TYPE "public"."scholarship_providers_provider_type_enum"`);
    }

}
