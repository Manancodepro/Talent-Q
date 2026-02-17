import express from "express";
import dotenv from "dotenv";
import { ENV } from "./lib/env.js"
dotenv.config();
const app = express();
console.log(process.env.PORT);
console.log(process.env.DB_URL);
app.get("/health", (req, res) => {
  res.status(200).json({ msg: "Success api is up and running" });
});
app.listen(ENV.PORT, () => console.log("Server is running on port", ENV.PORT));
