import { Injectable } from '@nestjs/common';
import { PrismaService } from '../common/prisma/prisma.service';

@Injectable({})
export class UserService {
  constructor(private readonly prismaService: PrismaService) {}

  async getListing() {
    return await this.prismaService.user.findMany();
  }
}
