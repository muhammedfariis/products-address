import express from "express"
import dotenv from "dotenv"
import cors from "cors"
import ora from "ora"
import DBconnect from "./config/datasbase.js"
import addressRouter from "./routes/address_route.js"
import productRouter from "./routes/product_route.js"
const app = express()
dotenv.config()
app.use(cors())
app.use(express.json())

// serving routes to serverssss

app.use("/api/address" ,addressRouter)
app.use("/api/product" , productRouter)

const spinner  = ora({
    color : "yellow" ,
    hideCursor : true,
    spinner : "aesthetic"

})

const PORT = process.env.PORT
DBconnect()
app.listen(PORT , ()=>{
  console.log("Running..");
  spinner.start()
   
})