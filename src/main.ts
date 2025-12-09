import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { LoggingInterceptor } from './common/logging.interceptor';

/**
 * Bootstrap Function
 * 
 * This is the entry point of the NestJS application.
 * It creates the NestJS application instance and starts the HTTP server.
 * 
 * Global Interceptors:
 * - LoggingInterceptor: Logs all incoming requests and response times
 * 
 * TODO: Consider adding:
 * - Global validation pipe for DTO validation
 * - CORS configuration
 * - Swagger/OpenAPI documentation
 * - Exception filters for error handling
 */
async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Apply global logging interceptor
  // This will log all HTTP requests and their response times
  app.useGlobalInterceptors(new LoggingInterceptor());

  const port = process.env.PORT ?? 3000;
  await app.listen(port);
  
  console.log(`🚀 Application is running on: http://localhost:${port}`);
}
bootstrap();
