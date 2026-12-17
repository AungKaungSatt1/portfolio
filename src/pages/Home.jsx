import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { GithubLogo, LinkedinLogo } from "phosphor-react";
import Navbar from "../components/Navbar";
import About from "./About";
import Projects from "./Projects";
import Footer from "../components/Footer";
import { motion, useAnimate } from "motion/react";

const phrases = ["I'm Jake", "I'm a Web Dev"];

export default function Home() {
    const [scope, animate] = useAnimate();
    const [phraseIndex, setPhraseIndex] = useState(0);
    const [phraseWidths, setPhraseWidths] = useState([]);
    const phraseRefs = useRef([]);
    const phraseIndexRef = useRef(0);

    useLayoutEffect(() => {
        setPhraseWidths(
            phraseRefs.current.map(
                (phrase) => phrase.getBoundingClientRect().width + 100,
            ),
        );
    }, []);

    useEffect(() => {
        if (phraseWidths.length === 0) return;

        let cancelled = false;
        let starAnimation;
        let windowAnimation;

        async function animateStar() {
            while (!cancelled) {
                const phraseWidth =
                    phraseRefs.current[
                        phraseIndexRef.current
                    ].getBoundingClientRect().width;

                starAnimation = animate(
                    "[data-rolling-star]",
                    { x: phraseWidth, rotate: 340 },
                    { duration: 0.3, ease: "linear" },
                );
                windowAnimation = animate(
                    "[data-text-window]",
                    { width: phraseWidths[phraseIndexRef.current] },
                    { duration: 0.3, ease: "linear" },
                );
                await Promise.all([starAnimation, windowAnimation]);
                if (cancelled) break;

                await new Promise((resolve) => setTimeout(resolve, 3000));
                if (cancelled) break;

                starAnimation = animate(
                    "[data-rolling-star]",
                    { x: 0, rotate: 0 },
                    { duration: 0.3, ease: "linear" },
                );
                windowAnimation = animate(
                    "[data-text-window]",
                    { width: 0 },
                    { duration: 0.3, ease: "linear" },
                );
                await Promise.all([starAnimation, windowAnimation]);
                if (cancelled) break;

                phraseIndexRef.current =
                    (phraseIndexRef.current + 1) % phrases.length;
                setPhraseIndex(phraseIndexRef.current);
                await new Promise((resolve) =>
                    requestAnimationFrame(() => resolve()),
                );
            }
        }

        animateStar();

        return () => {
            cancelled = true;
            starAnimation?.stop();
            windowAnimation?.stop();
        };
    }, [animate, phraseWidths]);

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

                            <div
                                ref={scope}
                                className="relative isolate inline-block"
                            >
                                <motion.div
                                    data-text-window
                                    className="relative z-10 overflow-hidden whitespace-nowrap"
                                    style={{ width: 0 }}
                                >
                                    <h1 className="whitespace-nowrap text-[48px] font-semibold leading-[1.2]">
                                        {phraseIndex === 0 ? (
                                            <>
                                                I'm Jak
                                                <span className="text-(--primary-color)">
                                                    e
                                                </span>
                                            </>
                                        ) : (
                                            <>
                                                I'm a Web D
                                                <span className="text-(--primary-color)">
                                                    ev
                                                </span>
                                            </>
                                        )}
                                    </h1>
                                </motion.div>
                                {phrases.map((phrase, index) => (
                                    <span
                                        key={phrase}
                                        ref={(element) => {
                                            phraseRefs.current[index] = element;
                                        }}
                                        aria-hidden="true"
                                        className="invisible absolute left-0 top-0 whitespace-nowrap text-[48px] font-semibold leading-[1.2]"
                                    >
                                        {phrase}
                                    </span>
                                ))}
                                <motion.img
                                    data-rolling-star
                                    className="absolute left-[-9%] top-[-10%] z-0"
                                    src="/Star.svg"
                                    alt=""
                                    aria-hidden="true"
                                />
                            </div>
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
