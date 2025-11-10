import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class TicketsService {
  constructor(private readonly prisma: PrismaService) {}

  async redeem(code: string) {
    const ticket = await this.prisma.ticket.findUnique({ where: { code } });

    if (!ticket) {
      throw new NotFoundException('Ticket not found');
    }

    if (ticket.redeemedAt) {
      throw new ConflictException('Ticket already redeemed');
    }

    return this.prisma.ticket.update({
      where: { code },
      data: { redeemedAt: new Date(), status: 'REDEEMED' },
    });
  }
}
