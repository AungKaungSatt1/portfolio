import { createContext, useEffect } from "react";
import "./css/style.css";
import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import AOS from "aos";
import "aos/dist/aos.css";

export default function App() {
    AOS.init();
    const AppContext = createContext();

    useEffect(() => {
        AOS.init();
    }, []);

    return (
        <AppContext.Provider value={{}}>
            <Routes>
                <Route exact path="/" element={<Home />} />
            </Routes>
        </AppContext.Provider>
    );
}
