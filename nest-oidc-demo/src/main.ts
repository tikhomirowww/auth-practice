import { NestFactory } from '@nestjs/core';
import session from 'express-session';
import passport from 'passport';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { keycloak, memoryStore } from './auth/keycloak.instance';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // const memoryStore = new session.MemoryStore();
  app.use(
    session({
      secret: process.env.SESSION_SECRET || 'some secret',
      resave: false,
      saveUninitialized: true,
      store: memoryStore,
    }),
  );

  app.use(passport.initialize());
  app.use(passport.session());

  // passport.serializeUser((user, done) => done(null, user));
  // passport.deserializeUser((user, done) => done(null, user));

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

  app.use(keycloak.middleware());

  const swaggerConfig = new DocumentBuilder().setTitle('Auth project').build();
  const document = SwaggerModule.createDocument(app, swaggerConfig);
  SwaggerModule.setup('api', app, document);

  await app.listen(3000);
}
bootstrap();
