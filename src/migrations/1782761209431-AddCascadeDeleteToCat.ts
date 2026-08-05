import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddCascadeDeleteToCat1782761209431 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    // Elimina la restricción existente
    await queryRunner.query(`
            ALTER TABLE curiosity 
            DROP CONSTRAINT IF EXISTS "FK_8c92d484b6361803ac9b9eb0b70"
        `);

    // Recrea la restricción con ON DELETE CASCADE
    await queryRunner.query(`
            ALTER TABLE curiosity 
            ADD CONSTRAINT "FK_8c92d484b6361803ac9b9eb0b70" 
            FOREIGN KEY ("catId") 
            REFERENCES cat(id) 
            ON DELETE CASCADE
        `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    // Esto revierte los cambios (por si necesitas deshacer la migración)
    await queryRunner.query(`
            ALTER TABLE curiosity 
            DROP CONSTRAINT IF EXISTS "FK_8c92d484b6361803ac9b9eb0b70"
        `);

    // Vuelve a la restricción original sin CASCADE
    await queryRunner.query(`
            ALTER TABLE curiosity 
            ADD CONSTRAINT "FK_8c92d484b6361803ac9b9eb0b70" 
            FOREIGN KEY ("catId") 
            REFERENCES cat(id)
        `);
  }
}
