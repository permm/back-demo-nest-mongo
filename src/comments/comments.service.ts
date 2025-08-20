import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateCommentDto } from './dto/create-comment.dto';
import { UpdateCommentDto } from './dto/update-comment.dto';
import { Comment } from './schemas/comment.schema';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
@Injectable()
export class CommentsService {
  constructor(@InjectModel(Comment.name) private commentModel: Model<Comment>){}
  async create(createCommentDto: CreateCommentDto): Promise<Comment> {
    // แปลง movie_id จาก string → ObjectId
    const result = new this.commentModel({
      ...createCommentDto,
      movie_id: new Types.ObjectId(createCommentDto.movie_id),
    });

    return result.save();
  }

  async findAll(): Promise<Comment[]> {
    return this.commentModel.find().exec();
  }

  async findOne(id: string): Promise<Comment | null> {
    return this.commentModel.findById(id).exec();
  }

  async update(id: string, updateCommentDto: UpdateCommentDto): Promise<Comment | null> {
    const result = this.commentModel.findByIdAndUpdate(
      id, updateCommentDto, {new: true}).exec()
    return result;
  }

  async remove(id: string) {
      const result = await this.commentModel.findByIdAndDelete(id).exec();
      if (!result) {
        throw new NotFoundException('id not found');
      }
      return { message: 'Delete successful' };
    
  }
}
