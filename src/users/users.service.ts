import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { User } from './schemas/user.schema';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
@Injectable()
export class UsersService {
  constructor(@InjectModel(User.name) private userModel: Model<User>) { }
  create(createUserDto: CreateUserDto) {
    const result = new this.userModel(createUserDto);

    return result.save();
  }

  async findAll(): Promise<User[]> {
    return this.userModel.find().exec();
  }

  async findOne(id: string): Promise<User | null> {
    return this.userModel.findById(id).exec();
  }

  async findByName(name: string): Promise<User | null> {
    return this.userModel.findOne({ name }).exec();
  }

  async update(id: string, updateUserDto: UpdateUserDto): Promise<User | null> {
    const result = this.userModel.findByIdAndUpdate(
      id, updateUserDto, { new: true }).exec()
    return result;
  }

  async remove(id: string) {
    const result = await this.userModel.findByIdAndDelete(id).exec();
    if (!result) {
      throw new NotFoundException('id not found');
    }
    return { message: 'Delete successful' };

  }
}
