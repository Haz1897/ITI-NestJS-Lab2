import {
  MiddlewareConsumer,
  Module,
  Post,
  RequestMethod,
} from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { AuthenticationMiddleware } from './middlewares/authentication.middleware';
import { UserModule } from './modules/users/users.module';
import { AuthModule } from './modules/auth/auth.module';
import { AdminModule } from './modules/admins/admins.module';

@Module({
  imports: [
    ConfigModule.forRoot(),
    MongooseModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: async (configService: ConfigService) => {
        const MONGO_STRING = configService.getOrThrow<string>('MONGO_STRING');
        return {
          uri: MONGO_STRING,
        };
      },
      inject: [ConfigService],
    }),
    UserModule,
    AuthModule,
    AdminModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(AuthenticationMiddleware)
      .exclude(
        { path: 'users/sign-up', method: RequestMethod.POST },
        { path: 'users/sign-in', method: RequestMethod.POST },
      )
      .forRoutes('*');
  }
}
