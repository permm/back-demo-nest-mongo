import { PartialType } from '@nestjs/mapped-types';
import { CreateUserDto } from './create-user.dto';
import { IsEmail, IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class UpdateUserDto extends PartialType(CreateUserDto) {
    @IsString()
    @IsOptional()
    readonly name?: string;
    
    @IsEmail()
    @IsOptional()
    readonly email?: string;
    
    @IsOptional()
    readonly password?: string;
}
