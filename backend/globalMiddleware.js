const fs=require('fs').promises

const globalErrorHandler=async (error,req,res,next)=>{
    try{
        await fs.appendFile('./logs.log',`Error: ${error.name} occured on ${new Date().toISOString()} \n`)
        res.status(error.status).send(error.name)
    }
    catch(err){
        res.status(500).send(err.message)
    }

}

module.exports={globalErrorHandler}