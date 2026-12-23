import mongoose,{Schema} from "mongoose";
import { IUser } from "../interface/user.interface";

const userSchema = new Schema({
    name:{type:String},
    email:{type:String},
    password:{type:String}
})

let User = mongoose.model<IUser>('users',userSchema)

export default User;