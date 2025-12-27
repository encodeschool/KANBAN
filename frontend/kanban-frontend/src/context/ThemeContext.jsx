import { createContext, useContext, useEffect, useState } from "react";

const ThemeContext = createContext();

export const ThemeProvider = ({children}) => {
    const [dark, setDark] = useState(
        localStorage.getItem('theme') === 'dark'
    );

    useEffect(() => {
        document.body.style.background = dark ? '#1e1e2d' : "#f5f5f5";
        document.body.style.color = dark ? '#fff' : "#000";
        localStorage.setItem('theme', dark ? "dark" : "light");
    }, [dark]);

    return (
        <ThemeContext.Provider value={{dark, setDark}}>
            {children}
        </ThemeContext.Provider>  
    );
};

export const useTheme = () => useContext(ThemeContext);