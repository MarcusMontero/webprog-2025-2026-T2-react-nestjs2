import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.setGlobalPrefix('api');
  app.enableCors();
  await app.listen(process.env.PORT ?? 3000);
}

// Only run the bootstrap function if this file is the main module
if (require.main === module) {
  bootstrap();
}

// Export the bootstrap function (or app creation logic) for serverless use
export async function createApp() {
  const app = await NestFactory.create(AppModule);
  app.enableCors();
  return app;
}
