import { Inject, Injectable } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { RedisService } from '../redis/redis.service';

@Injectable()
export class CartService {
  constructor(
    private readonly redisService: RedisService,
    @Inject('NATS_SERVICE') private readonly client: ClientProxy,
  ) {}

  async addItem(userId: string, item: any) {
    // Guardar en Redis
    const cartKey = `cart:${userId}`;
    await this.redisService.set(cartKey, JSON.stringify(item));

    // Enviar mensaje a NATS
    this.client.emit('cart_item_added', { userId, item });
  }

  async getCart(userId: string) {
    const cartKey = `cart:${userId}`;
    const data = await this.redisService.get(cartKey);
    return data ? JSON.parse(data) : null;
  }
}
