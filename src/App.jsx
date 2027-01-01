import { createContext, useEffect, useRef } from "react";
import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import AOS from "aos";
import "aos/dist/aos.css";

export const AppContext = createContext();

export default function App() {
    const homeRef = useRef();
    const aboutRef = useRef();
    const projectRef = useRef();
    const contactRef = useRef();

    useEffect(() => {
        AOS.init();
    }, []);

    return (
        <AppContext.Provider
            value={{ homeRef, aboutRef, projectRef, contactRef }}
        >
            <Routes>
                <Route exact path="/" element={<Home />} />
            </Routes>
        </AppContext.Provider>
    );
}
