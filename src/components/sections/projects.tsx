import ProjectCard from "@/components/project-card";
import ProjectDisplay from "@/components/project-display";
import Reveal from "@/components/reveal";
import SectionHeading from "@/components/section-heading";
import { projects } from "@/data/projects";

const featured = projects.filter((project) => project.featured);
const others = projects.filter((project) => !project.featured);

export default function Projects() {
    return (
        <section id="projects" className="-scroll-mt-12 flex flex-col gap-7 py-14 md:gap-10 md:py-20">
            <SectionHeading>Projects</SectionHeading>
            <div className="flex flex-col gap-8 md:gap-14">
                {featured.map((project, index) => (
                    <Reveal key={project.title}>
                        <ProjectDisplay project={project} imageRight={index % 2 === 1} />
                    </Reveal>
                ))}
            </div>
            <h3 className="mt-6 font-mono text-lg font-medium md:text-xl">Other projects</h3>
            <div className="grid gap-4 md:grid-cols-2 md:gap-6 xl:grid-cols-3">
                {others.map((project) => (
                    <Reveal key={project.title}>
                        <ProjectCard project={project} />
                    </Reveal>
                ))}
            </div>
        </section>
    );
}
