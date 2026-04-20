import mongoose from "mongoose";


async function connectToDatabase() {
  try {
    await mongoose.connect(process.env.DB_URI);
  } catch (error) {
    console.log(error);
  }
}

export default connectToDatabase;
