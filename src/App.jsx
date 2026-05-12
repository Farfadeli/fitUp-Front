import { ThemeContextProvider } from "./hook/themeContext";
import { StartView } from "./page/startView";

function App() {
  return (
    <ThemeContextProvider id="App">
      <StartView />
    </ThemeContextProvider>
  );
}

export default App;
