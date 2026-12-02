import mongoose from "mongoose";

export async function connectDB(){
    try {
         await mongoose.connect("mongodb://localhost:27017/notes-mini-app");

        console.log("Connection successfull🟢")
    } catch (error) {
        throw new Error(error)
    }
}