import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateApplicationDocumentsTable1795706538415 implements MigrationInterface {
    name = 'CreateApplicationDocumentsTable1795706538415'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "application_documents" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "document_name" character varying(150) NOT NULL, "file_path" text NOT NULL, "uploaded_at" TIMESTAMP NOT NULL DEFAULT now(), "updated_at" TIMESTAMP NOT NULL DEFAULT now(), "application_id" uuid NOT NULL, "requirement_id" uuid NOT NULL, CONSTRAINT "UQ_a10cf6368cb68ff81621c792212" UNIQUE ("application_id", "requirement_id"), CONSTRAINT "PK_592142aa992e003beadf1409e9e" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "application_documents" ADD CONSTRAINT "FK_9ad8ab815e842d67e9aaec900cb" FOREIGN KEY ("application_id") REFERENCES "applications"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "application_documents" ADD CONSTRAINT "FK_a862beedd8ef1c1048066a8be4f" FOREIGN KEY ("requirement_id") REFERENCES "scholarship_requirements"("id") ON DELETE RESTRICT ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "application_documents" DROP CONSTRAINT "FK_a862beedd8ef1c1048066a8be4f"`);
        await queryRunner.query(`ALTER TABLE "application_documents" DROP CONSTRAINT "FK_9ad8ab815e842d67e9aaec900cb"`);
        await queryRunner.query(`DROP TABLE "application_documents"`);
    }

}
