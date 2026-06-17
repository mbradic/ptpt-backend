import { AppDataSource } from '../config/database';

/**
 * Run all pending migrations
 */
export async function runMigrations() {
  try {
    console.log('⏳ Running migrations...');
    const migrations = await AppDataSource.runMigrations();
    console.log(`✓ ${migrations.length} migration(s) executed successfully`);
    return migrations;
  } catch (error) {
    console.error('✗ Migration failed:', error);
    throw error;
  }
}

/**
 * Revert the last migration
 */
export async function revertLastMigration() {
  try {
    console.log('⏳ Reverting last migration...');
    const migration = await AppDataSource.undoLastMigration();
    console.log(`✓ Migration reverted: ${migration.name}`);
    return migration;
  } catch (error) {
    console.error('✗ Revert failed:', error);
    throw error;
  }
}

/**
 * Show pending migrations
 */
export async function showPendingMigrations() {
  try {
    const migrations = await AppDataSource.showMigrations();
    console.log('📋 Migration status:');
    console.log(migrations);
  } catch (error) {
    console.error('✗ Failed to show migrations:', error);
    throw error;
  }
}
