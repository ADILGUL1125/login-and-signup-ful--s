import express from "express"
import  Mongoose  from "mongoose"
import "dotenv/config"
import cors from "cors"
import authroutes from "./routes/auth/auth.js";
import userroute from "./routes/auth/user.js";
// import productroutes from "./routes/products.js";
const app = express()
var corsOptions = {
    origin: '*',
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    optionsSuccessStatus: 200 // some legacy browsers (IE11, various SmartTVs) choke on 204
}

app.use(express.json());
app.use(cors(
  corsOptions
))

const port = 3000
const dburl =process.env.MONGO_URL
app.get('/', (req, res) => {
  res.send('Hello i am adil gul !')
})
Mongoose.connect(dburl).then(()=>{
    console.log("mongodb is connectd")
    app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
}).catch((error)=>{
    console.log("cannot connect mongodb !")
    console.log(error)
})

app.use("/auth",authroutes)
app.use("/users",userroute)



