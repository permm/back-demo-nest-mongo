import { PartialType } from '@nestjs/mapped-types';
import { CreateCommentDto } from './create-comment.dto';
import {
    IsString,
    IsEmail,
    IsOptional,
    IsDateString,
    IsMongoId
} from "class-validator";

export class UpdateCommentDto extends PartialType(CreateCommentDto) {
    @IsString()
    @IsOptional()
    readonly name?: string;

    @IsEmail()
    @IsOptional()
    readonly email?: string;

    @IsMongoId()
    @IsOptional()
    readonly movie_id?: string;

    @IsString()
    @IsOptional()
    readonly text?: string;

    @IsDateString()
    readonly date: Date;
}
