import { useContext } from 'react'
import {ContextTheme, ContextLanguage} from "../context/AppContext";
import Language from "./Language";

function ThemeComponent() {
    const theme = useContext(ContextTheme)
    const language = useContext(ContextLanguage)

return (
    <div>
        <h2>Current theme: {theme}</h2>
        <h2>Current language: {language}</h2>
        <Language />
    </div>
)
}
export default ThemeComponent
