import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

@Schema()
export class Comment extends Document {
    @Prop({ required: true })
    name: string;

    @Prop({ required: true })
    email: string;

    @Prop({ type: Types.ObjectId, ref: 'Movies', required: true })
    movie_id: Types.ObjectId;

    @Prop({ required: true })
    text: string;

    @Prop({ type: Date, default: Date.now })
    date: Date;
}

export const CommentSchema = SchemaFactory.createForClass(Comment);
