import express from "express"
import cors from "cors"
import router from "./routes/items.js"


const app = express()

app.use(cors())
app.use(express.json())

app.use("/api/user",router)

app.get("/",(req,res)=>{
    res.send("Server  is running")
})

app.listen(5000,()=>{
    console.log("Port is running on server 5000")
})