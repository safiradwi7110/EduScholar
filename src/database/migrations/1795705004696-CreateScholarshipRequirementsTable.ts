import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateScholarshipRequirementsTable1795705004696 implements MigrationInterface {
    name = 'CreateScholarshipRequirementsTable1795705004696'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "scholarship_requirements" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "name" character varying(150) NOT NULL, "description" text, "is_required" boolean NOT NULL DEFAULT true, "accepted_mime_types" text array, "created_at" TIMESTAMP NOT NULL DEFAULT now(), "updated_at" TIMESTAMP NOT NULL DEFAULT now(), "scholarship_id" uuid NOT NULL, CONSTRAINT "PK_ab14d99950b51c52b329bffb025" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "scholarship_requirements" ADD CONSTRAINT "FK_b2dd876bbc782d71283a1a5a565" FOREIGN KEY ("scholarship_id") REFERENCES "scholarships"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "scholarship_requirements" DROP CONSTRAINT "FK_b2dd876bbc782d71283a1a5a565"`);
        await queryRunner.query(`DROP TABLE "scholarship_requirements"`);
    }

}
