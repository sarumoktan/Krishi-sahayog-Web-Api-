// AppModule: Root module — local MongoDB connect garchha ra feature modules import garchha.
import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { UsersModule } from './users/users.module.js';

@Module({
  imports: [
    // Hardcoded local MongoDB connection (no .env required)
    MongooseModule.forRoot('mongodb://127.0.0.1:27017/krishi_sahayog'),
    UsersModule,
  ],
})
export class AppModule {}