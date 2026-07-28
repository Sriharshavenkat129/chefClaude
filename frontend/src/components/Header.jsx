import chefImage from "../assets/logo.png"

export default function Header(){
    return(
        <header>
            <img src={chefImage} alt="chef image"/>
            <p>Chef Calude</p>
        </header>
    )
}