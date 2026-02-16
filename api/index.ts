import { createApp } from '../server/src/main';

export default async function handler(req, res) {
  const app = await createApp();
  // Vercel rewrites requests to /api, but the original path is available
  // To handle routing correctly with NestJS, we might need to adjust the prefix
  // If the rewrites send everything to /api, NestJS sees /api
  // We set global prefix to 'api' to match the incoming URL structure if needed.
  app.setGlobalPrefix('api');
  
  await app.init();
  const instance = app.getHttpAdapter().getInstance();
  return instance(req, res);
}
