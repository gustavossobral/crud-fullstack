import mongoose from "mongoose";
import User from "../models/userSchema.js";

const UserModel = mongoose.model("User", User);

async function saveUser(data) {
  try {
    const newUser = await UserModel.create(data);
    return newUser;
  } catch (error) {
    console.log(error);
    throw error;
  }
}

async function getUsers() {
  try {
    const allUsers = await UserModel.find();
    return allUsers;
  } catch (error) {
    console.log(error);
    throw error;
  }
}

async function editUser(userId, data) {
  try {
    const editedUser = await UserModel.findOneAndUpdate(
      { _id: userId },
      {
        $set: {
          name: data.name,
          email: data.email,
          age: data.age,
        },
      },
      { new: true, runValidators: true },
    );
    return editedUser;
  } catch (error) {
    console.log(error);
    throw error;
  }
}

async function deleteUser(userId) {
  try {
    await UserModel.deleteOne({ _id: userId });
  } catch (error) {
    console.log(error);
    throw error;
  }
}

export { saveUser, getUsers, editUser, deleteUser };
