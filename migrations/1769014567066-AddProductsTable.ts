import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddProductsTable1769014567066 implements MigrationInterface {
  name = 'AddProductsTable1769014567066';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE "products" (
      "id" uuid NOT NULL DEFAULT uuid_generate_v4(), 
      "name" character varying(200) NOT NULL, 
      "description" text, 
      "price" numeric(10,2) NOT NULL, 
      "sku" character varying(50) NOT NULL, 
      "stock" integer NOT NULL DEFAULT '0', 
      "isAvailable" boolean NOT NULL DEFAULT true, 
      "category" character varying(100), 
      "createdAt" TIMESTAMP NOT NULL DEFAULT now(), 
      "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), 
      CONSTRAINT "UQ_c44ac33a05b144dd0d9ddcf9327" UNIQUE ("sku"), 
      CONSTRAINT "PK_0806c755e0aca124e67c0cf6d7d" PRIMARY KEY ("id"))`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE "products"`);
  }
}
