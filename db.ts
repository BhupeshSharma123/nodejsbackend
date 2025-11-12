import mongoose from "mongoose";

export function connectDB() {
  mongoose
    .connect(process.env.MONGODB_KEY!)
    .then(() => {
      console.log("Database is connected");
    })
    .catch((error) => {
      console.log("error occured while connected to db", error);
    });
}
