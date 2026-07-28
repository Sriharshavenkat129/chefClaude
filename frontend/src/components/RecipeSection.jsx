import Markdown from "react-markdown";

export default function RecipeSection(props) {
    return (
        <section className="recipe-section" aria-live="polite">
           {props.response.status==200 &&
            <h3>Chef Calude recommended:</h3>
           }
                <Markdown>
                    {
                        props.response.recipe
                    }
                </Markdown>
        </section>
    )
}