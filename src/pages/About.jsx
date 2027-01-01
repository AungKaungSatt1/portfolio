import { useContext } from "react";
import CarouselItem from "../components/CarouselItem";
import ScrambleText from "../components/ScrambleText";
import data from "../data/experiences.json";
import { AppContext } from "../App";
import { motion } from "motion/react";

export default function About() {
    const { aboutRef } = useContext(AppContext);

    return (
        <>
            <section ref={aboutRef} className="sticky z-10">
                <div
                    className="h-25 bg-(--secondary-color)"
                    style={{
                        borderTopLeftRadius: "100%",
                        borderTopRightRadius: "100%",
                    }}
                ></div>
                <div className="h-173 md:h-200 lg:h-173 bg-(--secondary-color) flex justify-center items-center flex-col">
                    <h1 className="text-[1.6em]/[1.5em] md:text-[2.3em]/[1.5em] lg:text-[3.2em]/[1.5em] text-center w-[80%] text-white h-[70%]">
                        <ScrambleText prop_text={"Build"} />{" "}
                        <strong>
                            <ScrambleText
                                prop_text={"Reliable and Trust-worthy"}
                            />
                        </strong>
                        <ScrambleText prop_text={"Innovation with"} />{" "}
                        <strong>
                            <ScrambleText prop_text={"Engaging and Simple"} />
                        </strong>{" "}
                        <ScrambleText prop_text={"Interfaces for"} />{" "}
                        <ScrambleText prop_text={"accessibility for"} />{" "}
                        <strong>
                            <ScrambleText prop_text={"All"} />
                        </strong>
                    </h1>
                    <div className="whitespace-nowrap overflow-hidden text-white bg-(--primary-color) backdrop-opacity-80 w-[30em] items-center justify-center">
                        <div className="*:object-contain group *:inline-block">
                            <img
                                src="/portfolio/skill_images/React.png"
                                alt="React Icon"
                            />
                            <img
                                src="/portfolio/skill_images/TailwindCSS.png"
                                alt="TailwindCSS Icon"
                            />
                            <img
                                src="/portfolio/skill_images/ExpressJS.png"
                                alt="ExpressJS Icon"
                            />
                            <img
                                src="/portfolio/skill_images/MongoDB.png"
                                alt="MongoDB Icon"
                            />
                        </div>
                        <div
                            aria-hidden
                            className="*:object-contain group *:inline-block"
                        >
                            <img
                                src="/portfolio/skill_images/React.png"
                                alt="React Icon"
                            />
                            <img
                                src="/portfolio/skill_images/TailwindCSS.png"
                                alt="TailwindCSS Icon"
                            />
                            <img
                                src="/portfolio/skill_images/ExpressJS.png"
                                alt="ExpressJS Icon"
                            />
                            <img
                                src="/portfolio/skill_images/MongoDB.png"
                                alt="MongoDB Icon"
                            />
                        </div>
                    </div>
                </div>
            </section>
            <section className="bg-(--additional-color-2) lg:h-[35.25em] md:h-[40em] h-[35.25em] text-white relative z-20 ">
                <div
                    className="flex justify-center md:justify-between lg:justify-between w-[90%]"
                    style={{ padding: "50px", margin: "auto" }}
                >
                    <h1 className="stylish-title text-[1.8em]">Experiences</h1>
                    <p className="hidden md:inline-block lg:inline-block">
                        Milestones
                    </p>
                </div>
                <motion.h1
                    initial={{ opacity: 0, marginTop: "100px" }}
                    whileInView={{ margin: 0, opacity: 1 }}
                    className="stroked-text text-[3em] md:text-[6em]  lg:text-[10em]"
                >
                    Experiences
                </motion.h1>
                <div
                    className="absolute inset-x-0 w-full overflow-x-auto scrollbar-hide"
                    data-aos="fade-up"
                    data-aos-delay="500"
                    data-aos-duration="700"
                    data-aos-easing="ease-in-out"
                >
                    <div
                        className="flex w-max min-w-full gap-10 text-black"
                        style={{ paddingInline: "5%" }}
                    >
                        {data.map((experience) => (
                            <CarouselItem
                                key={experience.id}
                                data={experience}
                            />
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}
