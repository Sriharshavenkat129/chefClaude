import Markdown from "react-markdown";

export default function RecipeSection(props) {
    return (
        <section className="recipe-section" aria-live="polite" ref={props.refer}>
           {props.response.status==200 &&
           <>
            <h3>Chef Calude recommended:</h3>
            <Markdown>
                    {
                        props.response.recipe
                    }
            </Markdown>
            </>
            }
            {props.response.status==500 && <div className="Error"><h3>{props.response.recipe}</h3></div>}
        </section>
    )
}