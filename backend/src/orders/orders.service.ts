import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateOrderDto } from './dto/create-order.dto';

@Injectable()
export class OrdersService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createOrderDto: CreateOrderDto) {
    const { userId, items, eventId } = createOrderDto;

    // In a real application, you would calculate the total price based on the ticket types
    // and quantities. For simplicity, we'll assume the total is provided.
    const totalCents = items.reduce((acc, item) => acc + item.priceCents * item.quantity, 0);

    const order = await this.prisma.order.create({
      data: {
        userId,
        eventId,
        totalCents,
        items: {
          create: items.map(item => ({
            ticketTypeId: item.ticketTypeId,
            quantity: item.quantity,
            priceCents: item.priceCents,
          })),
        },
      },
      include: {
        items: true,
      },
    });

    return order;
  }

  async findOne(id: string) {
    const order = await this.prisma.order.findUnique({
      where: { id },
      include: { items: { include: { ticketType: true } }, event: true },
    });
    if (!order) {
      throw new NotFoundException('Order not found');
    }
    return order;
  }
}
