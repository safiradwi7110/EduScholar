import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateDisbursementsTable1795745811929 implements MigrationInterface {
    name = 'CreateDisbursementsTable1795745811929'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TYPE "public"."disbursements_status_enum" AS ENUM('PENDING', 'PAID', 'FAILED')`);
        await queryRunner.query(`CREATE TABLE "disbursements" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "amount" numeric(14,2) NOT NULL, "disbursement_date" date NOT NULL, "status" "public"."disbursements_status_enum" NOT NULL DEFAULT 'PENDING', "reference_number" character varying(100), "notes" text, "created_at" TIMESTAMP NOT NULL DEFAULT now(), "recipient_id" uuid NOT NULL, CONSTRAINT "PK_2f9ea0e5b8382113aaa3e51cdfa" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "disbursements" ADD CONSTRAINT "FK_0498ed739560f268d14b9760f08" FOREIGN KEY ("recipient_id") REFERENCES "scholarship_recipients"("id") ON DELETE RESTRICT ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "disbursements" DROP CONSTRAINT "FK_0498ed739560f268d14b9760f08"`);
        await queryRunner.query(`DROP TABLE "disbursements"`);
        await queryRunner.query(`DROP TYPE "public"."disbursements_status_enum"`);
    }

}
