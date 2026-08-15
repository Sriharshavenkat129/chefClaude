const Groq=require('groq-sdk')
const {globalErrorHandler}=require('./globalMiddleware')
require('dotenv').config()

const groq=new Groq()

const prompt=" I will give you list of ingredients I have and give me a recipe name , \
                ingredients needed and step by step process in markdown form so i can use it directly in my react app and it \
                is allowed to use some ingredients that not in my list of ingredients but not too many and also no need to use \
                all ingredients i provided if they are unnecessary to make the dish like (milk not ised in chicken curry ) and do not give any \
                unecessary matter just \"give me ready to render markdown only\" this is the ingredients list "

const getRecipe=async (req,res,next)=>{
        const {ingredients}=req.body
        try{
           const completion = await groq.chat.completions.create({
            messages: [
                {
                    role: "system",
                    content: "You are a professional chef. Generate a clear, easy-to-read recipe based on the provided ingredients. Include a title, ingredients list, and numbered instructions."
                },
                {
                    role: "user",
                    content: `${prompt} + Please make a recipe using these ingredients: ${ingredients}`
                }
            ],
            // Llama 3 is blazing fast and has great free limits
            model: "llama-3.1-8b-instant", 
            temperature: 0.7, // Adds just a little bit of creative flair
            });

            // Extract the text response
            const recipeText = completion.choices[0].message.content;
            res.status(200).json({"recipe":recipeText})
        }
        catch(error){
            console.log(error)
            next(error)
        }
}

module.exports={getRecipe}