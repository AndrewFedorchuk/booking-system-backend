import { Module } from '@nestjs/common';
import { UsersModule } from './users/users.module';
import { BookingsModule } from './bookings/bookings.module';
import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from '../prisma/prisma.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    UsersModule,
    BookingsModule,
    PrismaModule,
  ],
  providers: [],
})
export class AppModule {}
