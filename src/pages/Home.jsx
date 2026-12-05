import { GithubLogo, LinkedinLogo } from "phosphor-react";
import Navbar from "../components/Navbar";
import About from "./About";
import Projects from "./Projects";
import Footer from "../components/Footer";

export default function Home() {
    return (
        <>
            <Navbar />
            <main className="py-7.5">
                {/* Hero Section */}
                <section className="h-[35.25em] grid grid-cols-12 gap-7.5 sticky top-0">
                    <div className="col-span-6 flex flex-col justify-center items-end h-full w-full">
                        <div className="h-[50%] flex flex-col gap-7">
                            <span className="text-[16px] opacity-60">
                                Kuala Lumpur • Malaysia
                            </span>
                            <h1 className="text-[78px]">I'm Jake</h1>
                            <p className="w-[90%]">
                                I am 18 and I am a university student, willing
                                to learn and grow!
                            </p>
                            <button className="inline-block w-60 h-15 rounded-full bg-(--secondary-color) text-white cursor-pointer hover:bg-(--additional-color) transition-all duration-300 ease-in-out">
                                Contact Me
                            </button>
                            <span className="flex gap-5">
                                <a href="">
                                    <GithubLogo size="2em" />
                                </a>
                                <a href="">
                                    <LinkedinLogo size="2em" />
                                </a>
                            </span>
                        </div>
                    </div>
                    <div className="col-span-6 flex items-end justify-center h-full w-full">
                        <img
                            className="h-170"
                            src={"/man-blue.png"}
                            alt="Profile"
                        />
                    </div>
                </section>
                <About />
                <Projects />
                <Footer />
            </main>
        </>
    );
}
