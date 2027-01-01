import { GithubLogo, LinkedinLogo } from "phosphor-react";
import ScrambleText from "../components/ScrambleText";
import { useContext } from "react";
import { AppContext } from "../App";
import { Link } from "react-router-dom";

export default function Contact() {
    const { contactRef } = useContext(AppContext);

    return (
        <div
            ref={contactRef}
            className="bg-(--additional-color-2) flex justify-center items-center h-175 relative"
            style={{ marginBottom: "-50px" }}
        >
            <h1
                className="absolute top-[50%] left-[50%] transform translate-x-[-50%] translate-y-[-50%] text-[5rem] md:text-[10rem] lg:text-[10rem] font-semibold text-(--primary-color)"
                data-aos="fade-up"
                data-aos-duration="300"
                data-aos-easing="ease-in-out"
                style={{ opacity: 0.1 }}
            >
                CONTACT
            </h1>
            <div
                className="relative z-10 text-(--primary-color) text-center flex flex-col"
                data-aos="fade-up"
                data-aos-delay="500"
                data-aos-duration="700"
                data-aos-easing="ease-in-out"
            >
                <h1
                    className="font-semibold text-[4rem]/[1.1em] md:text-[6rem]/[1.1em] lg:text-[6rem]/[1.1em] w-125"
                    style={{ marginBlock: "50px" }}
                >
                    Let's
                    <span className="stylish-title font-semibold"> Work </span>
                    Together
                </h1>
                <a className="cursor-pointer text-[1.2em]">
                    <ScrambleText
                        prop_text={"aungkgsatt56@gmail.com"}
                        delay={700}
                    />
                </a>
                <span
                    className="inline-block *:inline-block *:cursor-pointer"
                    style={{
                        marginInline: "auto",
                        marginTop: "20px",
                        marginBottom: "100px",
                    }}
                >
                    <Link
                        to="https://www.linkedin.com/in/aung-kaung-satt-2474772b7"
                        rel="noopener reference"
                        target="_blank"
                    >
                        <LinkedinLogo size="2em" />{" "}
                    </Link>
                    <Link
                        to="https://github.com/AungKaungSatt1"
                        rel="noopener reference"
                        target="_blank"
                    >
                        <GithubLogo
                            size="2em"
                            style={{ marginInline: "10px" }}
                        />
                    </Link>
                </span>
                <span>
                    Copyright &copy; {new Date().getFullYear()}. All Rights
                    reserved.
                </span>
            </div>
        </div>
    );
}
