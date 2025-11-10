import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateEventDto } from './dto/create-event.dto';
import { UpdateEventDto } from './dto/update-event.dto';

@Injectable()
export class EventsService {
  constructor(private readonly prisma: PrismaService) {}

  create(createEventDto: CreateEventDto) {
    return this.prisma.event.create({ data: createEventDto });
  }

  findAll(params: { search?: string; from?: string; to?: string; category?: string; page?: string }) {
    const { search, from, to, category, page } = params;
    const where = {};
    if (search) {
      where['title'] = { contains: search, mode: 'insensitive' };
    }
    if (from) {
      where['startAt'] = { gte: new Date(from) };
    }
    if (to) {
      where['endAt'] = { lte: new Date(to) };
    }
    // Assuming category is a field on the event model, which it is not.
    // This will be addressed later if needed.

    const pageNumber = page ? parseInt(page, 10) : 1;
    const pageSize = 10;

    return this.prisma.event.findMany({
      where,
      skip: (pageNumber - 1) * pageSize,
      take: pageSize,
      include: {
        orders: {
          include: {
            user: true,
          },
        },
        ticketTypes: true,
      },
    });
  }

  async findOne(id: string) {
    const event = await this.prisma.event.findUnique({
      where: { id },
      include: { ticketTypes: true },
    });
    if (!event) {
      throw new NotFoundException('Event not found');
    }
    return event;
  }

  update(id: string, updateEventDto: UpdateEventDto) {
    return this.prisma.event.update({
      where: { id },
      data: updateEventDto,
    });
  }

  remove(id: string) {
    return this.prisma.event.delete({ where: { id } });
  }
}
