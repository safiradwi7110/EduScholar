import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateScholarshipsTable1795703856823 implements MigrationInterface {
    name = 'CreateScholarshipsTable1795703856823'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TYPE "public"."scholarships_status_enum" AS ENUM('DRAFT', 'PUBLISHED', 'CLOSED')`);
        await queryRunner.query(`CREATE TABLE "scholarships" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "title" character varying(200) NOT NULL, "description" text NOT NULL, "quota" integer NOT NULL, "amount" numeric(14,2) NOT NULL, "start_date" date NOT NULL, "end_date" date NOT NULL, "status" "public"."scholarships_status_enum" NOT NULL DEFAULT 'DRAFT', "created_at" TIMESTAMP NOT NULL DEFAULT now(), "updated_at" TIMESTAMP NOT NULL DEFAULT now(), "provider_id" uuid NOT NULL, "created_by" uuid NOT NULL, CONSTRAINT "PK_2a0dde777a7801b91882e4e69e9" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "scholarships" ADD CONSTRAINT "FK_2864732e8c00c5de7fa0439d228" FOREIGN KEY ("provider_id") REFERENCES "scholarship_providers"("id") ON DELETE RESTRICT ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "scholarships" ADD CONSTRAINT "FK_a829b45c1b332a61c7f6411842a" FOREIGN KEY ("created_by") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "scholarships" DROP CONSTRAINT "FK_a829b45c1b332a61c7f6411842a"`);
        await queryRunner.query(`ALTER TABLE "scholarships" DROP CONSTRAINT "FK_2864732e8c00c5de7fa0439d228"`);
        await queryRunner.query(`DROP TABLE "scholarships"`);
        await queryRunner.query(`DROP TYPE "public"."scholarships_status_enum"`);
    }

}
