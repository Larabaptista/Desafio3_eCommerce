import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres', // Ou 'mysql', 'mongodb', etc.
      host: 'localhost', // Endereço do seu banco de dados
      port: 5432, // Porta padrão do PostgreSQL
      username: 'your_username', // Seu usuário do PostgreSQL
      password: 'your_password', // Sua senha do PostgreSQL
      database: 'furniro_db', // Nome do seu banco de dados
      entities: [__dirname + '/**/*.entity{.ts,.js}'], // Onde suas entidades (modelos) estarão
      synchronize: true, // Cuidado: Em produção, 'synchronize' deve ser 'false' e você deve usar migrações
    }),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}