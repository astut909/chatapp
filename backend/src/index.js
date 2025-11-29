import express from "express";
import dotenv from "dotenv";
import authRouter from "./router/auth.route";
dotenv.config();

const app = express();
const PORT = process.env.PORT||3000;

app.use("/api/auth", authRouter);

app.listen(3000,(req,res)=>{
    console.log("server started on http://localhost:"+PORT);
});