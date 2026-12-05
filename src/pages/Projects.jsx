import ProjectCard from "../components/ProjectCard";
import data from "../data/projects.json";
import { Link } from "react-router-dom";

export default function Projects() {
    return (
        <div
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
                className="inline-block absolute left-[50%] transform translate-x-[-50%] translate-y-[-50%] mx-auto font-semibold text-(--additional-color) text-center cursor-pointer"
                style={{ paddingBottom: "100px" }}
            >
                See more projects on Github
            </Link>
        </div>
    );
}
