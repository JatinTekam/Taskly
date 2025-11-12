import express from "express";
import mongoConnection from "./dbConnection/connection.js";
import { corsConfig } from "./config/config.js";
import cors from "cors";
import { userRoute } from "./controller/user.controller.js";
import dotenv from "dotenv";
import { taskRoute } from "./controller/task.controller.js";

dotenv.config();

const app=express();


app.use(cors(corsConfig));

async function getConnection() {
await mongoConnection()
.then(()=>console.log("Database Connected"))
.catch(err=>console.log("Database Not Connected Due To",err))
}

await getConnection();

app.use(express.json());

//User Routes
app.use(userRoute);

//Task Routes
app.use(taskRoute);

const PORT=process.env.PORT || 3001;

app.listen(PORT,()=>{
    console.log(`Server Running on ${PORT}`)
})