require('dotenv').config();
// console.log("Environment Variables:", process.env);
const express=require('express')
const mongoose=require('mongoose');
const authrouter = require('./routes/auth');
const cors = require('cors');
const router = require('./routes/auth');
// const router = require('./routes/payment');
// const payrouter = require("./routes/payment");
const app=express()


app.use(cors());

const port=3000
app.use(express.json())

const connectDb = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
   
    });
    console.log("Database is connected");
  } catch (error) {
    console.error("Database connection failed:", error.message);
  }
};


app.use('/api/auth',authrouter )
app.use('/api/payment',router)

app.listen(port,()=>{
    connectDb();
    console.log("server is connected")
})









