// backend/src/main.ts
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // --- ESTA É A PARTE CRÍTICA PARA O CORS ---
  app.enableCors({
    origin: 'http://localhost:5173', // Permite requisições do  frontend
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    credentials: true,
  });


  await app.listen(3000); 
  console.log(`Application is running on: ${await app.getUrl()}`);
}
bootstrap();