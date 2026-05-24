import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type UserDocument = HydratedDocument<User>;
@Schema()
export class User {
  @Prop({
    required: true,
    unique: true,
  })
  email: string;
  @Prop({
    minlength: 8,
  })
  password: string;
  @Prop()
  fullName: string;
  @Prop({
    min: 8,
    max: 60,
  })
  age: number;
  @Prop({
    length: 11,
    match: [/^01[0-9]+$/, 'Mobile number must start with 01'],
  })
  mobileNumber: string;
  @Prop({
    enum: ['Admin', 'Normal'],
  })
  role: string;
}

export const UserSchema = SchemaFactory.createForClass(User);
