import mongoose from "mongoose";

const connectDB = async()=>{
    try{
        let con = await mongoose.connect('');
        if(con){
            console.log(`MongoDB connected:`);
        }
    }catch(err){
        console.log(`Error: ${err}`);
    }
}

export default connectDB;