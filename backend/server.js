require('dotenv').config()
const express=require('express')
const {cors}=require('cors')
const {getRecipe}=require('./getRecipe.js')

const app=express()
app.use(express.json())

const port=process.env.PORT || 3000

app.get('/api/v1/getRecipe',getRecipe)

app.listen(port,()=>{console.log(`server is running on port ${port}`)})