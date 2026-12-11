import mongoose from "mongoose";

export async function dbConnect() {
  try {
    await mongoose.connect(process.env.MONGO_URL);

    console.log("Connection Successfull");
  } catch (error) {
    throw new Error(error);
  }
}
