import { Module } from '@nestjs/common';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { CartModule } from './cart/cart.module';
import { RedisService } from './redis/redis.service';

@Module({
  imports: [
    // Registramos un cliente NATS con ClientsModule
    ClientsModule.register([
      {
        name: 'NATS_SERVICE',
        transport: Transport.NATS,
        options: {
          // usa variable de entorno o localhost
          url: process.env.NATS_URL || 'nats://localhost:4222',
        },
      },
    ]),
    CartModule,
  ],
  providers: [RedisService],
})
export class AppModule {}