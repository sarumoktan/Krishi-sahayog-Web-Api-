// Mongoose schema/entity: MongoDB ma 'users' collection ko structure ra rules define garchha
import {Prop,Schema, SchemaFactory} from '@nestjs/mongoose';
import {HydratedDocument} from 'mongoose';

export type UserDocument = HydratedDocument<User>;

@Schema({ timestamps: true}) 
export class User {
    @Prop({ required: true})
    fullName:string;

    @Prop({required:true, unique:true})
    email:string;

    @Prop({required:true, unique:true})
    username:string;

    @Prop({required:true})
    password:string;

    @Prop({ default: 'default-profile.png' }) // Napathauda default image
    profilePicture: string;

    @Prop({ default: 'farmer' }) 
    role: string;
}
  
    export const UserSchema = SchemaFactory.createForClass(User);
