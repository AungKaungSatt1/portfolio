import { useContext } from "react";
import ProjectCard from "../components/ProjectCard";
import data from "../data/projects.json";
import { Link } from "react-router-dom";
import { AppContext } from "../App";

export default function Projects() {
    const { projectRef } = useContext(AppContext);

    return (
        <div
            ref={projectRef}
            className="relative bg-(--primary-color)"
            style={{ paddingTop: "100px" }}
        >
            <h1 className="text-center text-[2.5em] font-bold">Projects</h1>
            {data.map((project, index) => (
                <ProjectCard
                    key={project.id}
                    project={project}
                    index={index + 1}
                    projectsLength={data.length}
                />
            ))}
            <Link
                to="https://github.com/AungKaungSatt1"
                rel="noopener reference"
                target="_blank"
                className="inline-block absolute left-[50%] transform translate-x-[-50%] translate-y-[-50%] mx-auto font-semibold text-(--additional-color) text-center cursor-pointer"
                style={{ paddingBottom: "100px" }}
            >
                See more projects on Github
            </Link>
        </div>
    );
}
