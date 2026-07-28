import React from "react"
import FormSection from "./FormSection"
import RecipeSection from "./RecipeSection"
import axios from 'axios'
//import RecipeSection from "./RecipeSection"

export default function Main() {
    const [ingredients, setIngredients] = React.useState([])
    const addIngredients = (formdata) => {
        const ingredient = formdata.get("ingredient")
        setIngredients(ele => [...ele, ingredient])
    }
    const url = "https://chefclaude-7bjw.onrender.com/api/v1/getRecipe"
    const getRecipe = async () => {
        try {
            const body = { "ingredients": ingredients }
            const response = await axios.post(url, body)
            console.log(response)
            return {
                "recipe": response.data.recipe,
                "status": 200
            };
        }
        catch (error) {
            return {
                "recipe": "API SERVER ERROR!",
                "status": 500
            }
        }
    }
    const [recipe, setRecipe] = React.useState()
    return (
        <main>
            <FormSection ingredients={ingredients} addIngredient={addIngredients} getRecipe={getRecipe} setRecipe={setRecipe} />
            {recipe &&
                <RecipeSection response={recipe} />
            }
        </main>
    )
}