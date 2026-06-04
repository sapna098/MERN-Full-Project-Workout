const express = require('express')
const dotenv = require('dotenv')
const workoutRoutes = require('./routes/workout')
const userRoutes = require('./routes/user')
const mongoose = require('mongoose')

dotenv.config()

const app = express()

app.use(express.json())
app.use((req,res,next)=>{
    console.log(req.path,req.method)
    next()
})

app.get('/',(req,res)=>{
    res.json({
        message : "Welcome to my Project"
    })
})

app.use('/workouts',workoutRoutes)
app.use('/user',userRoutes)

mongoose.connect(process.env.MONGO_URI)
.then(()=>{
    app.listen(PORT,()=>{
    console.log(`http://localhost:${PORT} and connected to database`);
})
})
.catch((error)=>{
    console.log(error)
})

const PORT = process.env.PORT