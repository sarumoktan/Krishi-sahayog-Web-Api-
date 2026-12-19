
import {BadRequestException,HttpException,HttpStatus,Injectable,NotFoundException,} from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto.js';
import { UpdateUserDto } from './dto/update-user.dto.js';

import { InjectModel } from '@nestjs/mongoose';
import { User, UserDocument } from './entities/user.entity.js';
import { Model, isValidObjectId } from 'mongoose';

import * as bcrypt from 'bcryptjs';

@Injectable()
export class UsersService {
  constructor(
    @InjectModel(User.name)
    private readonly studentModel: Model<UserDocument>,
  ) {}

  // Create user
  async create(createUserDto: CreateUserDto) {
    const existingEmail = await this.studentModel.findOne({
      email: createUserDto.email,
    });

    if (existingEmail) {
      throw new HttpException('Duplicate email', HttpStatus.FORBIDDEN);
    }

    const existingUsername = await this.studentModel.findOne({
      username: createUserDto.username,
    });

    if (existingUsername) {
      throw new BadRequestException('Username already exists');
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(
      createUserDto.password,
      salt,
    );

    const student = new this.studentModel({
      ...createUserDto,
      password: hashedPassword,
      profilePicture:
        createUserDto.profilePicture || 'default-profile.png',
    });

    await student.save();

    // Password return nagarne
    const { password, ...result } = student.toObject();
    return result;
  }

  // Get all users
  async findAll() {
    return this.studentModel.find().select('-password');
  }

  // Get one user by ID
  async findOne(id: string) {
    if (!isValidObjectId(id)) {
      throw new BadRequestException('Invalid user ID');
    }

    const student = await this.studentModel
      .findById(id)
      .select('-password');

    if (!student) {
      throw new NotFoundException('User not found');
    }

    return student;
  }

  // Update user
  async update(id: string, updateUserDto: UpdateUserDto) {
    if (!isValidObjectId(id)) {
      throw new BadRequestException('Invalid user ID');
    }

    const updateData = { ...updateUserDto };

    if (updateData.password) {
      const salt = await bcrypt.genSalt(10);
      updateData.password = await bcrypt.hash(
        updateData.password,
        salt,
      );
    }

    const student = await this.studentModel
      .findByIdAndUpdate(id, updateData, {
        new: true,
        runValidators: true,
      })
      .select('-password');

    if (!student) {
      throw new NotFoundException('User not found');
    }

    return student;
  }

  // Delete user
  async remove(id: string) {
    if (!isValidObjectId(id)) {
      throw new BadRequestException('Invalid user ID');
    }

    const student = await this.studentModel.findByIdAndDelete(id);

    if (!student) {
      throw new NotFoundException('User not found');
    }

    return {
      message: 'User deleted successfully',
    };
  }
}
