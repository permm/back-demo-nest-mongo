import {
    IsString,
    IsEmail,
    IsNotEmpty,
    IsMongoId,
    IsDateString
} from "class-validator";

export class CreateCommentDto {
    @IsString()
    @IsNotEmpty()
    readonly name: string;

    @IsEmail()
    @IsNotEmpty()
    readonly email: string;

    @IsMongoId()
    @IsNotEmpty()
    readonly movie_id: string;

    @IsString()
    @IsNotEmpty()
    readonly text: string;

    @IsDateString()
    readonly date: Date;
}

