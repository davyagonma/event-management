import { Controller, Post, Body, UseGuards, Param } from '@nestjs/common';
import { TicketsService } from './tickets.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('tickets')
@UseGuards(JwtAuthGuard)
export class TicketsController {
  constructor(private readonly ticketsService: TicketsService) {}

  @Post(':code/redeem')
  redeem(@Param('code') code: string) {
    return this.ticketsService.redeem(code);
  }
}
