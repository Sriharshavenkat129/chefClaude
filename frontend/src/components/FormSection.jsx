
export default function FormSection(props){
    const ingredientsListItems=props.ingredients.map((ingredient)=><li key={ingredient}>{ingredient}</li>)
    const addRecipe=async ()=>{
        const recipe=await props.getRecipe(props.ingredients)
        props.setRecipe(recipe)
    }
    return(
        <section>
        <form action={props.addIngredient}>
            <input type="text" placeholder="e.g orange" name="ingredient" minLength={4} required></input>
            <button type="submit">+ Add Ingredient</button>
        </form>
        { ingredientsListItems.length>0 &&
        <section className="ingredients-list">
            <h2>Ingredients in hand:</h2>
            <ul>{ingredientsListItems}</ul>
        </section>
        }
        { ingredientsListItems.length>=4 &&
            <section className="recipe-reveal-container">
                <div>
                <h4>Ready for a recipe?</h4>
                <p>generate a recipe from your list of ingredients</p>
                </div>
                <button onClick={addRecipe}>Get a recipe</button>
            </section>
        }
        </section>
    )
}