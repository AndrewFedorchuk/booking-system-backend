import { Injectable } from '@nestjs/common';
import { UserWhereUniqueInput } from '../generated/prisma/models/User';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class UsersService {
  constructor(private prismaService: PrismaService) {}

  async user(userWhereUniqueInput: UserWhereUniqueInput) {
    const user = await this.prismaService.user.findUnique({
      where: userWhereUniqueInput,
    });

    if (!user) {
      throw new Error('User not found');
    }

    return user;
  }

  async addUser() {

  }
}
