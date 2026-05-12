import { useContext } from "react"
import { ThemeContext } from "../../hook/themeContext"

export const Title = () => {

    const {theme, toggleTheme} = useContext(ThemeContext)

    return(
        <div id="title-start-page">
            <h1 className={ theme === 'light' ? "text-theme-light" : "text-theme-dark"}>FITUP</h1>
            <h2 className={ theme === 'light' ? "text-theme-light" : "text-theme-dark"}>FITNESS IS A GAME</h2>
        </div>
    )
}