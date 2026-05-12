import { useContext, useEffect } from "react"
import { ThemeContext } from "../../hook/themeContext"

export const SwitchThemeButton = () => {

    const {theme, toggleTheme} = useContext(ThemeContext)

    useEffect(() => {console.log(theme)},[theme])

    return(
        <div id="switchThemeBtn">
            <div className="background-switch">
                <div className="button-switch" onClick={toggleTheme}>
                <img src={require("../../assets/ico/sun.png")} alt=""/>
            </div>
            </div>
        </div>
    )
}