# Backend Setup Guide

## Prerequisites

- Node.js 18+ 
- npm 9+
- PostgreSQL 12+
- Git

## Installation

### 1. Clone Repository
```bash
git clone <repo-url>
cd ptpt-backend
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Setup Environment Variables
Copy `.env.example` to `.env` and update with your database credentials:
```bash
cp .env.example .env
```

Edit `.env`:
```
NODE_ENV=development
PORT=5000
DATABASE_HOST=localhost
DATABASE_PORT=5432
DATABASE_USER=postgres
DATABASE_PASSWORD=your_password
DATABASE_NAME=ptpt
```

### 4. Setup Database

#### Option A: Local PostgreSQL
```bash
# Create database
createdb ptpt

# Verify connection
psql -U postgres -h localhost -d ptpt
# Should show: ptpt=>
# Exit with: \q
```

#### Option B: Docker
```bash
# Start PostgreSQL container
docker run --name ptpt-postgres -e POSTGRES_PASSWORD=password -d -p 5432:5432 postgres:latest

# Create database
docker exec ptpt-postgres createdb -U postgres ptpt

# Verify connection
docker exec -it ptpt-postgres psql -U postgres -d ptpt
```

### 5. Run Development Server
```bash
npm run dev
```

**Expected output**:
```
✓ Database connection established
⏳ Running migrations...
✓ 0 migration(s) executed successfully
✓ Server running on http://localhost:5000
```

Server will start on http://localhost:5000 and run all pending migrations automatically.

## Database Migrations

### Create a New Migration
```bash
npm run migration:create src/database/migrations/NameOfMigration
```

This generates a migration file with `up()` and `down()` methods in `src/database/migrations/`.

**Example Migration**:
```typescript
import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateUsersTable1718678400000 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE "users" (
        "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        "email" varchar UNIQUE NOT NULL,
        "password_hash" varchar NOT NULL,
        "created_at" TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE "users"`);
  }
}
```

### Run Migrations
```bash
npm run migration:run
```

Migrations run automatically on server startup, but you can also run manually.

### Revert Last Migration
```bash
npm run migration:revert
```

This undoes the most recently executed migration.

### View Migration Status
```bash
npm run migration:show
```

Shows which migrations have been executed and which are pending.

## Project Structure
```
src/
├── app.ts                    # Express app configuration
├── index.ts                  # Server entry point (runs migrations)
├── config/
│   └── database.ts           # TypeORM DataSource configuration
├── database/
│   ├── migrations/           # Database migrations (generated)
│   │   └── 1718678400000-InitialSetup.ts
│   └── runMigrations.ts      # Migration utility functions
├── models/                   # TypeORM entity models
├── routes/                   # API route handlers
├── middleware/               # Express middleware
├── services/                 # Business logic
└── utils/                    # Utility functions
```

## API Endpoints

### Health Check
```bash
curl http://localhost:5000/health
```

Response:
```json
{"status":"ok"}
```

## Development Workflow

1. **Create TypeORM entity model** in `src/models/`:
   ```typescript
   import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

   @Entity()
   export class User {
     @PrimaryGeneratedColumn('uuid')
     id: string;

     @Column({ unique: true })
     email: string;

     @Column()
     password_hash: string;

     @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
     created_at: Date;
   }
   ```

2. **Generate migration** from entity:
   ```bash
   npm run migration:create src/database/migrations/CreateUserTable
   ```

3. **Edit generated migration** to implement `up()` and `down()` methods

4. **Run migration** via server startup or manually:
   ```bash
   npm run dev
   # or
   npm run migration:run
   ```

5. **Verify** in database:
   ```bash
   psql -U postgres -h localhost -d ptpt
   ptpt=> \dt  -- List tables
   ptpt=> SELECT * FROM users;  -- Query table
   ptpt=> \q  -- Exit
   ```

## Testing Migration Workflow

### Test Full Migration Cycle
```bash
# 1. Run migrations
npm run migration:run

# 2. Check status
npm run migration:show

# 3. Query database to verify changes
psql -U postgres -h localhost -d ptpt -c "SELECT * FROM typeorm_metadata;"

# 4. Revert last migration
npm run migration:revert

# 5. Verify revert
npm run migration:show

# 6. Re-run migrations
npm run migration:run
```

## Troubleshooting

### Database Connection Fails
```
✗ Database initialization failed: Error: connect ECONNREFUSED 127.0.0.1:5432
```

**Solutions**:
- Verify PostgreSQL is running:
  ```bash
  psql -U postgres
  # If fails: start PostgreSQL service
  ```
- Check `.env` database credentials match PostgreSQL config
- Ensure database `ptpt` exists:
  ```bash
  psql -U postgres -c "\l"  -- List databases
  createdb ptpt              -- Create if missing
  ```
- Test connection directly:
  ```bash
  psql -U postgres -h localhost -d ptpt
  ```

### Migrations Won't Run
```
✗ Migration failed: Error: No migrations are pending
```

**Solutions**:
- Check migration status:
  ```bash
  npm run migration:show
  ```
- View migration files:
  ```bash
  ls -la src/database/migrations/
  ```
- If migration files are corrupted, delete and recreate:
  ```bash
  npm run migration:create src/database/migrations/MyNewMigration
  ```

### Clear All Migrations (Development Only)
```bash
# WARNING: This deletes all migration history in database
psql -U postgres -h localhost -d ptpt -c "DELETE FROM typeorm_metadata;"

# Then restart server to run all migrations fresh
npm run dev
```

### Port Already in Use
```
✗ Error: listen EADDRINUSE: address already in use :::5000
```

**Solutions**:
- Change PORT in `.env`:
  ```
  PORT=5001
  ```
- Or kill process using port 5000:
  ```bash
  # macOS/Linux
  lsof -ti:5000 | xargs kill -9
  
  # Windows (PowerShell)
  netstat -ano | findstr :5000
  taskkill /PID <PID> /F
  ```

## Next Steps

1. **Day 4**: Create User Model & Schema (B-010)
   - Create `src/models/User.ts` entity
   - Generate migration for users table
   - Create UserRepository and UserService
   - Write unit tests

2. **Sprint 2**: Authentication (B-011, B-012, B-013, B-014)
   - User registration endpoint
   - User login endpoint
   - JWT token management
   - Password hashing with bcrypt

3. **Sprint 3**: Goals & Categories
   - Create Goal model and migration
   - Create Category model and migration
   - Implement CRUD endpoints

## Resources

- [TypeORM Documentation](https://typeorm.io)
- [Express.js Guide](https://expressjs.com)
- [PostgreSQL Documentation](https://www.postgresql.org/docs)
- [TypeScript Handbook](https://www.typescriptlang.org/docs)
