import {Request, Response} from "express";
import { UserService } from "../services/user.service";
const userService = new UserService();

export class UserController{
    static async createUser(req:Request,res:Response){
        try{
            let data = await userService.createUser(req.body);
            res.status(200).json({
                message:"User created successfully",
                data:data
            })
        }catch(err){
            res.status(500).json({
                message:"Error creating user",
                error:err
            })
        }
    }
}