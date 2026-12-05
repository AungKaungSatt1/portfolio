import { createContext } from "react";
import "./css/style.css";
import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";

export default function App() {
    const AppContext = createContext();

    return (
        <AppContext.Provider value={{}}>
            <Routes>
                <Route exact path="/" element={<Home />} />
            </Routes>
        </AppContext.Provider>
    );
}
