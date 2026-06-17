import app from './app';
import { AppDataSource } from './config/database';

const PORT = process.env.PORT || 5000;

// Initialize database and start server
AppDataSource.initialize()
  .then(() => {
    console.log('✓ Database connection established');
    
    app.listen(PORT, () => {
      console.log(`✓ Server running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('✗ Database connection failed:', err);
    process.exit(1);
  });
