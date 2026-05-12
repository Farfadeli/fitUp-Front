import { Activity, useContext } from "react";
import { AuthButton } from "../components/custom/authButton";
import { SwitchThemeButton } from "../components/custom/switchThemeButton";
import { Title } from "../components/custom/title";
import { ThemeContext } from "../hook/themeContext";
import { SwitchThemeButtonDark } from "../components/custom/switchThemeButtonDark";

export const StartView = () => {

  const {theme} = useContext(ThemeContext)

  return (
    <div id="Start-view-container" className={theme === 'light' ? 'bg-light' : 'bg-dark'} style={{ width: "100%", height: "100vh" }}>
      <Title />
      <Activity mode={theme === 'light' ? "visible" : "hidden"}>
        <SwitchThemeButton/>
      </Activity>
      <Activity mode={theme === 'dark' ? "visible" : "hidden"}>
        <SwitchThemeButtonDark/>
      </Activity>
      <AuthButton/>
    </div>
  );
};
