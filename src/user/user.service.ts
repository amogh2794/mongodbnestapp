import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { User } from './schemas/user.schemas';
import { Model } from 'mongoose';

@Injectable()
export class UserService {
    constructor(@InjectModel(User.name) private userModel: Model<User>){}

    async createUser(): Promise<User>{
        const user = new this.userModel({
            name:'Amogh Vaidya',
            address:{
                street: '34 Street',
                city: 'Munich'
            }
        })
        return user.save();
    }

    async findAll(): Promise<User[]>{
        return this.userModel.find();
    }
}
