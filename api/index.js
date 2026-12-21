const { NestFactory } = require('@nestjs/core');
const { ValidationPipe } = require('@nestjs/common');
const helmet = require('helmet');
const { AppModule } = require('../dist/app.module');

let cachedApp;

async function getApp() {
  if (!cachedApp) {
    const app = await NestFactory.create(AppModule);
    app.use(helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' } }));
    app.useGlobalPipes(new ValidationPipe({ whitelist: true }));
    app.enableCors({
      origin: ['https://keiflow-frontend.vercel.app', 'http://localhost:5173'],
      methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
      allowedHeaders: ['Content-Type', 'Authorization'],
      credentials: true,
    });
    await app.init();
    cachedApp = app.getHttpAdapter().getInstance();
  }
  return cachedApp;
}

module.exports = async (req, res) => {
  const app = await getApp();
  return app(req, res);
};