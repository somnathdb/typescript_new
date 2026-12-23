import { IUser } from "../interface/user.interface";
import  User  from "../model/user.model";

export class UserRepository{
    createUser(data:IUser){
        return User.create(data)
    }
}
