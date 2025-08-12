import { useContext } from 'react'
import {ContextTheme, ContextLanguage} from "../context/AppContext.jsx";

const LanguageComponent = () => {
    const theme = useContext(ContextTheme)
    const language = useContext(ContextLanguage)

    return (
        <div>
            <h2>Current theme: {theme}</h2>
            <h2>Current language: {language}</h2>
        </div>
    )
}
export default LanguageComponent