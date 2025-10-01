import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableShutdownHooks(); // para microservicios y cerrar clients correctamente
  await app.listen(3000);
  console.log('cart-service listening on http://localhost:3000');
}
bootstrap();
