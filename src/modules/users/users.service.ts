import { Injectable, NotFoundException, Req } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User } from 'src/schemas/users.schema';
import { CreateUserDto } from './dtos';
import bcrypt from 'bcrypt';
@Injectable()
export class UsersService {
  constructor(
    @InjectModel(User.name) private readonly userModel: Model<User>,
  ) {}
  async findProfile(@Req() req: Request) {
    const user = req['user'];
    const found = await this.userModel.findOne({ email: user.email }).lean();
    if (!found) {
      throw new NotFoundException();
    }
    const { password, __v, _id, ...payload } = found;
    console.log(payload);
    return payload;
  }
  async create(dto: CreateUserDto) {
    dto.password = await this.hashPassword(dto.password);
    const result = (await this.userModel.create(dto)).toObject();
    const { password, ...payload } = result;
    return payload;
  }
  async hashPassword(password: string) {
    return bcrypt.hash(password, 12);
  }
}
