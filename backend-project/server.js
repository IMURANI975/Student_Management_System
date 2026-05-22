import express from "express"
import mongoose from "mongoose"
import dotenv from "dotenv"
import cors from "cors"
import userRoutes from "./routes/userRoute.js"
import classRoute from "./routes/classRoute.js"
import studentRoute from "./routes/studentRoute.js"
import resultRoute from "./routes/resultRoute.js"
import reportRoute from "./routes/reportRoute.js"


dotenv.config()



const app = express()
app.use(cors({
    origin:["http://localhost:5173" , "http://localhost:5174"],
    methods:["POST" , "GET" , "DELETE" , "PATCH"]
}))
app.use(express.json())

app.get("/" , (req,res)=>{
    res.json({mssg:"Hello my api"})
})

app.use("/api/ssrms/user",userRoutes)
app.use("/api/ssrms/class",classRoute)
app.use("/api/ssrms/student",studentRoute)
app.use("/api/ssrms/result",resultRoute)
app.use("/api/ssrms/report",reportRoute)

mongoose.connect("mongodb://localhost:27017/SSRMS")
 .then(()=>{
      app.listen(process.env.PORT,()=>{
        console.log(`server is running on PORT: ${process.env.PORT} && Database is connected successfully`)
      })
 })
