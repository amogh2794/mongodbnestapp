import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Product } from './schemas/product.schema';

@Injectable()
export class ProductService {
    constructor(@InjectModel(Product.name) private productModel: Model<Product>){}

    async createProduct(): Promise<Product>{
        const product = new this.productModel({
            title:'Gaming Laptop',
            tags:[
                {name:'electronics'},
                {name:'gaming'},
                {name:'laptop'},
            ]
        })
        return product.save();
    }

    async getAllProducts(): Promise<Product[]>{
        return this.productModel.find();
    }
}
