import mongoose from "mongoose";


const connectToDB = async()=>{
    const connection = mongoose.connect(process.env.MONGO_URI);
    if(!connection){
        console.log("mongodb  is not connected")
    }

    console.log("mongodb is not connected successfully")
}


export {connectToDB} ;