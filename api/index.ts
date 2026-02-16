import { NestFactory } from '@nestjs/core';
import { AppModule } from '../server/src/app.module';

let app;

async function bootstrap() {
  if (!app) {
    app = await NestFactory.create(AppModule);
    app.setGlobalPrefix('api');
    app.enableCors();
    await app.init();
  }
}

export default async function handler(req, res) {
  if (!process.env.SUPABASE_URL || !process.env.SUPABASE_KEY) {
      console.error('Missing Supabase environment variables');
      return res.status(500).json({ error: 'Internal Server Error: Missing Environment Variables' });
  }

  await bootstrap();
  const instance = app.getHttpAdapter().getInstance();
  return instance(req, res);
}
