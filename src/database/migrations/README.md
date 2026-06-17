# Database Migrations

This folder contains TypeORM migrations for the database schema.

## Commands

- Create migration: `typeorm migration:create src/database/migrations/NameOfMigration`
- Run migrations: `npm run migration:run`
- Revert migration: `npm run migration:revert`

## Naming Convention

Use descriptive names for migrations:
- `1686000000000-CreateUsersTable.ts`
- `1686000001000-AddEmailColumnToUsers.ts`
