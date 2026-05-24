import { Injectable, Req, UnauthorizedException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Mode } from 'fs';
import { Model } from 'mongoose';
import { User } from 'src/schemas/users.schema';

@Injectable()
export class AdminService {
  constructor(
    @InjectModel(User.name) private readonly userModel: Model<User>,
  ) {}
  async getAll(@Req() req: Request) {
    if (req['user'].role !== 'Admin') {
      throw new UnauthorizedException();
    }
    const users = await this.userModel
      .find({ email: { $ne: req['user'].email } })
      .lean();
    return [...users];
  }
}
