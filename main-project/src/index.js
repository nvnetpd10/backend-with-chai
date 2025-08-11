// require('dotenv').config({path: './env'})
import express from 'express'
import mongoose from "mongoose";
import connectDB from "./db/index.js";
import dotenv from "dotenv"
const app = express();

dotenv.config({
    path: './env'
})


connectDB()
.then(() => {
    app.listen(process.env.PORT || 8000 , () => {
        console.log(` server is running : ${process.env.PORT}`);
    })
})
.catch((err) => {
    console.log("mongo failed" , err);
})


