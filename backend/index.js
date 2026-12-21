import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors"
import dotenv from "dotenv";
import mongoose from "mongoose";
import authRoute from "./Routes/auth.js";
import userRoute from "./Routes/user.js"
import doctorRoute from "./Routes/doctor.js"
import reviewRoute from "./Routes/review.js"
import bookingRoute from "./Routes/booking.js"

import dns from "node:dns";

dns.setServers(["8.8.8.8", "8.8.4.4"]);

dotenv.config()

const app=express()
const port = process.env.PORT  || 8000
// const corsOptions={
//     origin:true,
//     credentials: true,
// }
const corsOptions = {
    origin: [
        "http://localhost:5173",
        "https://doctor-appointment-1-zlo9.onrender.com"
    ],
    credentials: true,
};
app.get("/", (req,res)=>{
    res.send("Api is working");
})

//middleware
app.use(express.json())
app.use(cookieParser())
app.use(cors(corsOptions));
app.use('/api/v1/auth', authRoute);
app.use('/api/v1/users', userRoute);
app.use('/api/v1/doctors', doctorRoute);
app.use('/api/v1/reviews',reviewRoute);
app.use('/api/v1/bookings',bookingRoute)

//database connection
/*mongoose.set('strictQuery',false)
const connectDB=async()=>{
    try{
        await mongoose.connect(process.env.MONGO_URL,{
            useNewUrlParser:true,
            useUnifiedTopology:true,
        })
        console.log('MongoDB database is connected')
    }catch(error){
        console.log("MongoDb database is connection failed")

    }
}*/
//mongoose.set("strictQuery", false);

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL);
    console.log("MongoDB database is connected");
  } catch (error) {
    console.error("MongoDB connection failed:", error.message);
    console.error(error.message);
  }
};



app.listen(port,() =>{
    connectDB();
    console.log("Server is running on port" + port);
})


