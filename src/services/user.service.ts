import { IUser } from "../interface/user.interface";
import { UserRepository } from "../respositories/user.repositories";

export class UserService{
    private userRepo = new UserRepository();
    createUser(data:IUser){
        return this.userRepo.createUser(data)
    }
}