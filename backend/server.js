require('dotenv').config()
const express=require('express')
const cors=require('cors')
const {getRecipe}=require('./getRecipe.js')
const {globalErrorHandler}=require('./globalMiddleware.js')

const app=express()
app.use(cors())
app.use(express.json())

const port=process.env.PORT || 3000

app.post('/api/v1/getRecipe',getRecipe)

app.use(globalErrorHandler)

app.listen(port,()=>{console.log(`server is running on port ${port}`)})
