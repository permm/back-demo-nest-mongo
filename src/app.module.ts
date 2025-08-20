import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { MongooseModule } from '@nestjs/mongoose';
import { CommentsModule } from './comments/comments.module';
import { UsersModule } from './users/users.module';

@Module({
  imports: [MongooseModule.forRoot('mongodb+srv://root:12345@cluster0.lk3htvk.mongodb.net/sample_mflix'), CommentsModule, UsersModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
