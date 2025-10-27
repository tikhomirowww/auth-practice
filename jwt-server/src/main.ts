import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { ValidationPipe } from '@nestjs/common';
import cookieParser from 'cookie-parser';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const swaggerConfig = new DocumentBuilder().setTitle('Auth project').build();
  const document = SwaggerModule.createDocument(app, swaggerConfig);
  SwaggerModule.setup('api', app, document);

  app.enableCors({
    origin: function (origin, callback) {
      // Allow requests with no origin (like mobile apps or curl requests)
      if (!origin) return callback(null, true);

      const allowedOrigins = [
        'http://localhost:3000', // Backend
        'http://localhost:3500', // Frontend (development)
        'http://localhost:5173', // Vite dev server
        process.env.FRONTEND_URL, // Environment variable for production
      ].filter(Boolean); // Remove undefined values

      if (allowedOrigins.includes(origin)) {
        return callback(null, true);
      }

      // In production, you might want to be more restrictive
      const isProduction = process.env.NODE_ENV === 'production';
      if (isProduction) {
        return callback(new Error('Not allowed by CORS'), false);
      }

      return callback(new Error('Not allowed by CORS'), false);
    },
    credentials: true,
  });

  app.use(cookieParser());

  // Enable validation globally
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // remove unknown properties
      forbidNonWhitelisted: true, // throw error if extra properties are sent
      transform: true, // automatically transform payloads to DTO classes
    }),
  );

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
