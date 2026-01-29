import React,{ useState} from "react";
import Context from "./context";

const Provider = ({ Children }) => {
    const [theme,setTheme]=useState("light")
    console.log("🚀 ~ Provider ~ theme:", theme)
    const toggleTheme = () => {
        setTheme((prevTheme) =>
            (prevTheme === "light" ? "dark" : "light"));
    };
    return(
        <Context.Provider  value={{ theme, toggleTheme }}>
            {Children}
            </Context.Provider>
    )

}
export default Provider;