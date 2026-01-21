import { MigrationInterface, QueryRunner } from 'typeorm';

export class RemovedTheTestColumn1769014153448 implements MigrationInterface {
  name = 'RemovedTheTestColumn1769014153448';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "users" DROP COLUMN "isTested"`);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "users" ADD "isTested" boolean NOT NULL DEFAULT true`,
    );
  }
}
