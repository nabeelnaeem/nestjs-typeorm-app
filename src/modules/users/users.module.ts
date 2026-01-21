import { Module } from '@nestjs/common';
import { UsersService } from './users.service';
import { UsersController } from './users.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './entities/user.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([User]), //Register User Entity
  ],
  providers: [UsersService],
  controllers: [UsersController],
  exports: [UsersService], //Export service for other modules to use
})
export class UsersModule {}
