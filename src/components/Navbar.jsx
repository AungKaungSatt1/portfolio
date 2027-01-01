import { useContext } from "react";
import { AppContext } from "../App";

export default function Navbar() {
    const { homeRef, aboutRef, contactRef, projectRef } =
        useContext(AppContext);

    return (
        <nav className="flex justify-around w-full border-b border-white h-15 items-center px-4 backdrop-blur-[25px] bg-(--primary-color-blur) fixed top-0 z-100">
            <img
                className="cursor-pointer"
                onClick={() => homeRef.current.scrollIntoView()}
                src="/portfolio/Logo.svg"
                alt="Logo"
            />
            <ul className="flex gap-4 font-semibold text-(--additional-color-2) *:cursor-pointer *:hover:text-(--secondary-color) *:transition-all *:duration-300">
                <li onClick={() => homeRef.current.scrollIntoView()}>Home</li>
                <li onClick={() => aboutRef.current.scrollIntoView()}>About</li>
                <li onClick={() => projectRef.current.scrollIntoView()}>
                    Projects
                </li>
                <li onClick={() => contactRef.current.scrollIntoView()}>
                    Contact
                </li>
            </ul>
        </nav>
    );
}
