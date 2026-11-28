import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateScholarshipRecipientsTable1795741465809 implements MigrationInterface {
    name = 'CreateScholarshipRecipientsTable1795741465809'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "scholarship_recipients" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "recipient_code" character varying(50) NOT NULL, "accepted_at" TIMESTAMP NOT NULL DEFAULT now(), "application_id" uuid NOT NULL, CONSTRAINT "UQ_a0426ed91cb27214b4a424b37d1" UNIQUE ("recipient_code"), CONSTRAINT "REL_f5968d2b275edbea882ba3d724" UNIQUE ("application_id"), CONSTRAINT "PK_401156c93c7624333d75a4d1aa6" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "scholarship_recipients" ADD CONSTRAINT "FK_f5968d2b275edbea882ba3d7242" FOREIGN KEY ("application_id") REFERENCES "applications"("id") ON DELETE RESTRICT ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "scholarship_recipients" DROP CONSTRAINT "FK_f5968d2b275edbea882ba3d7242"`);
        await queryRunner.query(`DROP TABLE "scholarship_recipients"`);
    }

}
