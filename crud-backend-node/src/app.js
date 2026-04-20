import express from "express";
import { config } from "dotenv";
import connectToDatabase from "./config/database.js";
import router from "./routes/route.js";
import cors from "cors"

config();

const app = express();

app.use(cors());
app.use(express.json());
app.use(router);

connectToDatabase();

app.listen(3000, () => {
  console.log("server online at port 3000!");
});
