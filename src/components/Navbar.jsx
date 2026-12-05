export default function Navbar() {
    return (
        <nav className="flex justify-around w-full border-b border-white h-15 items-center px-10000 backdrop-blur-[25px] bg-(--primary-color-blur) fixed top-0">
            <img src="" alt="Logo" />
            <ul className="flex gap-4 font-semibold text-(--additional-color-2) *:cursor-pointer *:hover:text-(--secondary-color) *:transition-all *:duration-300">
                <li>Home</li>
                <li>About</li>
                <li>Projects</li>
                <li>Contact</li>
            </ul>
        </nav>
    );
}
