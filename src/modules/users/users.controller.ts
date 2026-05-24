import { Body, Controller, Get, Post, Req } from '@nestjs/common';
import { CreateUserDto } from './dtos';
import { UsersService } from './users.service';
import { ApiBearerAuth } from '@nestjs/swagger';

@ApiBearerAuth()
@Controller('users')
export class UsersController {
  constructor(private readonly userService: UsersService) {}
  @Post('sign-up')
  signUp(@Body() dto: CreateUserDto) {
    return this.userService.create(dto);
  }
  @Get('my-profile')
  findProfile(@Req() req: Request) {
    return this.userService.findProfile(req);
  }
}
