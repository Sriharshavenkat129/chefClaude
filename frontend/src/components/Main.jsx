import React from "react"
import FormSection from "./FormSection"
import RecipeSection from "./RecipeSection"
import axios from 'axios'
//import RecipeSection from "./RecipeSection"

export default function Main() {
    const [ingredients, setIngredients] = React.useState([])
    const recipeSection=React.useRef(null)
    const [loading,setLoading]=React.useState(false)

    const addIngredients = (formdata) => {
        const ingredient = formdata.get("ingredient")
        setIngredients(ele => [...ele, ingredient])
    }

    //console.log(recipeSection.current)
    React.useEffect(function(){
        if(recipeSection.current)
            recipeSection.current.scrollIntoView({behavior:"smooth"})
    },[loading])

    const url = "https://chefclaude-7bjw.onrender.com/api/v1/getRecipe"
    const getRecipe = async () => {
        try {
            setLoading(true)
            const body = { "ingredients": ingredients }
            const response = await axios.post(url, body)
            //console.log(response)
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
        finally{
            setLoading(false)
        }
    }
    const [recipe, setRecipe] = React.useState()
    return (
        <main>
            <FormSection ingredients={ingredients} addIngredient={addIngredients} getRecipe={getRecipe} setRecipe={setRecipe}/>
            {loading && <span className="loader-container" ref={recipeSection}><div className="loader"></div>Chef is preparing a recipe..</span>}
            {(recipe && !loading) &&
                <RecipeSection response={recipe} refer={recipeSection}/>
            }
        </main>
    )
}