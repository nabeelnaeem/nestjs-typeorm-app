import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddedATestColumn1769014029608 implements MigrationInterface {
  name = 'AddedATestColumn1769014029608';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "users" ADD "isTested" boolean NOT NULL DEFAULT true`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "users" DROP COLUMN "isTested"`);
  }
}
