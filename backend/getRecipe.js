const {GoogleGenAI}=require('@google/genai')
const {globalErrorHandler}=require('./globalMiddleware')
require('dotenv').config()

const ai=new GoogleGenAI({apiKey:process.env.GEMINI_API_KEY})

const prompt="act like a chef for recipe suggestor , I will give you list of ingredients I have and give me a recipe name , \
                ingredients needed and step by step process in markdown form so i can use it directly in my react app and it \
                is allowed to use some ingredients that not in my list of ingredients but not too many and do not give any \
                unecessary matter just \"give me ready to render markdown only\" this is the ingredients list "

const getRecipe=async (req,res,next)=>{
        const {ingredients}=req.body
        const actualPrompt=prompt+"["+ingredients+"]"
        //console.log(actualPrompt)
        try{
            const result=await ai.models.generateContent({
            model:'gemini-3.5-flash',
            contents:actualPrompt,
        })
        res.status(200).json({"recipe":result.text})
        }
        catch(error){
            next(error)
        }
}

module.exports={getRecipe}