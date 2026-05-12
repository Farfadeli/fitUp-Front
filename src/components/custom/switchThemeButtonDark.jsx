import { useContext, useEffect } from "react"
import { ThemeContext } from "../../hook/themeContext"

export const SwitchThemeButtonDark = () => {

    const {theme, toggleTheme} = useContext(ThemeContext)

    useEffect(() => {console.log(theme)},[theme])

    return(
        <div id="switchThemeBtn-dark">
            <div className="background-switch-dark">
                <div className="button-switch-dark" onClick={toggleTheme}>
                <img src={require("../../assets/ico/moon.png")} alt=""/>
            </div>
            </div>
        </div>
    )
}