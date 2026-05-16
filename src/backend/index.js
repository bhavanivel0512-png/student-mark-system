import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
dotenv.config();
const app=express()
app.use(cors());
app.use(express.json());
mongoose.connect(process.env.MONGO_URI, {
  serverSelectionTimeoutMS: 10000,
  socketTimeoutMS: 45000,
  family: 4
})


.then(()=> console.log("mongodb connected successfully"))
.catch((err)=> console.log("error:",err));
 
app.get("/", (req,res)=>{
    res.send("connected successfully")})

app.listen(5000,()=>{
    console.log('server at localhost5000')
});


