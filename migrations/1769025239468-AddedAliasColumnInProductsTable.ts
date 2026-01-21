import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddedAliasColumnInProductsTable1769025239468 implements MigrationInterface {
  name = 'AddedAliasColumnInProductsTable1769025239468';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "products" ADD "alias" character varying(200) NOT NULL`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "products" DROP COLUMN "alias"`);
  }
}
