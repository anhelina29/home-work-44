import './App.css'
import {ContextLanguage, ContextTheme} from "./context/AppContext.tsx";
import Theme from "./components/Theme.tsx";



function App() {

  return (
    <>
        <ContextTheme.Provider value="dark">
            <ContextLanguage.Provider value="english">
                <Theme />
            </ContextLanguage.Provider>
        </ContextTheme.Provider>
    </>
  )
}

export default App
