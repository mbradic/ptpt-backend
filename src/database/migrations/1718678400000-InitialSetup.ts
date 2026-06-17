import { MigrationInterface, QueryRunner } from 'typeorm';

export class InitialSetup1718678400000 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    // This is the initial migration template
    // Add your database schema creation here
    console.log('Running InitialSetup migration...');
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    // Revert changes made in up() method
    console.log('Reverting InitialSetup migration...');
  }
}
