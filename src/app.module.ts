
import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { UsersModule } from './users/users_module.js';

@Module({
  imports: [
    MongooseModule.forRoot(
      process.env.MONGODB_URI ??
        'mongodb://127.0.0.1:27017/smart_bike_rental',
    ),
    UsersModule,
  ],
})
export class AppModule {}
