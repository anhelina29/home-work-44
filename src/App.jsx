import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import {ContextLanguage, ContextTheme} from "./context/AppContext.jsx";
import Theme from "./components/Theme.jsx";



function App() {
  const [count, setCount] = useState(0)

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
