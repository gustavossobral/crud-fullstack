import express from "express";
import {
  saveUser,
  getUsers,
  editUser,
  deleteUser,
} from "../services/userService.js";

const router = express.Router();

//Endpoint de cadastro de usuário
router.post("/user", async (req, res) => {
  try {
    const savedUser = await saveUser(req.body);
    res.status(201).json(savedUser);
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Error at saving the user on database." });
  }
});

//Endpoint de listagem de usuários
router.get("/user", async (req, res) => {
  try {
    const allUsers = await getUsers();
    res.status(200).json(allUsers);
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Error at getting the users on database." });
  }
});

//Endpoint de edição de usuário
router.patch("/user/:id", async (req, res) => {
  try {
    const userId = req.params.id;
    const user = await editUser(userId, req.body);
    res.status(200).json(user);
  } catch (error) {
    console.log(error);
    res
      .status(500)
      .json({ error: `Error at editing the user of id: ${userId}` });
  }
});

//Endpoint de deleção de usuário
router.delete("/user/:id", async (req, res) => {
  try {
    const userId = req.params.id;
    const user = await deleteUser(userId);
    res.status(204).json(user);
  } catch (error) {
    res.status(500).json(`Error at deleting the user of id: ${userId}`);
  }
});

export default router;