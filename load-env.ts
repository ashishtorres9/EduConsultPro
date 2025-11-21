// load-env.ts — safe to import anywhere, idempotent
import dotenv from 'dotenv';

// Only load once (even if imported multiple times)
if (process.env.DOTENV_LOADED !== 'true') {
  const result = dotenv.config();
  if (result.error) {
    console.error('❌ Failed to load .env:', result.error);
    process.exit(1);
  }
  process.env.DOTENV_LOADED = 'true';
  console.log('✅ .env loaded successfully');
}