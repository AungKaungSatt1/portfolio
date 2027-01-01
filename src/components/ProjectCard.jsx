import { GithubLogo } from "phosphor-react";
import { Link } from "react-router-dom";

export default function ProjectCard({ project, index, projectsLength }) {
    return (
        <div
            className="border-b border-b-(--border-color) w-[85%]"
            style={{
                marginTop: "50px",
                paddingBottom: "100px",
                marginInline: "auto",
            }}
            data-aos="fade-up"
            data-aos-duration={1000}
        >
            <div
                className="flex flex-wrap lg:flex-nowrap md:flex-wrap gap-10"
                style={{ marginInline: "auto", marginBottom: "3em" }}
            >
                <div className="w-full">
                    {project.photo && (
                        <img
                            src={`/portfolio/projects_images/${project.photo}`}
                            alt={project.name}
                            className="w-full"
                            loading="lazy"
                            style={{
                                marginBottom: "60px",
                                borderRadius: "10px",
                            }}
                        />
                    )}
                    <div className="flex flex-col justify-between w-full">
                        <div className="flex gap-5">
                            <span className="text-[18px]">Tech Stack:</span>
                            <span className="flex *:object-contain *:inline-block gap-5 *:w-8.75">
                                {project.techstacks.map((techstack) => (
                                    <img
                                        key={techstack}
                                        src={`/portfolio/tech_images/${techstack}`}
                                        alt={techstack}
                                    />
                                ))}
                            </span>
                        </div>
                    </div>
                </div>
                <div
                    className="w-full flex flex-col justify-between
                "
                >
                    <h1
                        className="font-semibold"
                        style={{ marginBottom: "15px" }}
                    >
                        {project.name}
                    </h1>
                    <p
                        className="text-[1em]/[1.5em] border-b border-b-(--border-color)"
                        style={{
                            paddingBottom: "15px",
                            marginBottom: "15px",
                        }}
                    >
                        {project.description}
                    </p>
                    <h1
                        className="stylish-title"
                        style={{ marginBlock: "15px" }}
                    >
                        Highlights
                    </h1>
                    <ul
                        className="bullet flex flex-col gap-2"
                        style={{
                            paddingInlineStart: "20px",
                            marginBottom: "20px",
                        }}
                    >
                        {project.highlights.map((highlight, index) => (
                            <li className="text-[16px]" key={index}>
                                {highlight}
                            </li>
                        ))}
                    </ul>
                    <Link
                        to={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="*:inline-block bg-(--secondary-color) rounded-full text-center text-(--primary-color) cursor-pointer hover:bg-(--additional-color) duration-300 ease-in-out transition-all"
                        style={{
                            paddingBlock: "10px",
                            paddingInline: "50px",
                        }}
                    >
                        <GithubLogo size="1.5em" /> Github
                    </Link>
                </div>
            </div>
            <p
                className="text-[16px] text-center opacity-50"
                style={{ marginBottom: "20px" }}
            >
                Project 0{index}/0{projectsLength}
            </p>
        </div>
    );
}
