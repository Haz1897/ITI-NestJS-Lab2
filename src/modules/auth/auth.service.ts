import {
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User } from 'src/schemas/users.schema';
import { SignInDto } from './dtos';
import bcrypt from 'bcrypt';
import * as jwt from 'jsonwebtoken';
@Injectable()
export class AuthService {
  constructor(
    @InjectModel(User.name) private readonly userModel: Model<User>,
    private readonly configService: ConfigService,
  ) {}
  async signIn(dto: SignInDto) {
    const { email, password } = dto;
    const user = await this.userModel.findOne(
      { email },
      { fullName: 1, email: 1, password: 1, age: 1, mobileNumber: 1, role: 1 },
    );
    if (!user) {
      throw new NotFoundException();
    }
    const passwordMatches = await bcrypt.compare(password, user.password);
    if (!passwordMatches) {
      throw new UnauthorizedException();
    }
    const payload = { email: user.email, role: user.role };
    const token = jwt.sign(
      payload,
      this.configService.getOrThrow<string>('JWT_SECRET'),
    );

    return {
      profile: {
        name: user?.fullName,
        age: user?.age,
      },
      token,
    };
  }
}
