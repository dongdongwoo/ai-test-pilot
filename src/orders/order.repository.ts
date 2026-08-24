import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { NewOrder, Order } from './order';
import { OrderEntity } from './order.entity';

@Injectable()
export class OrderRepository {
  constructor(
    @InjectRepository(OrderEntity)
    private readonly entities: Repository<OrderEntity>,
  ) {}

  async save(order: NewOrder): Promise<Order> {
    const entity = this.entities.create(order);
    return this.entities.save(entity);
  }

  async findById(id: string): Promise<Order | null> {
    return this.entities.findOneBy({ id });
  }
}
