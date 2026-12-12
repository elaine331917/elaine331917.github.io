import { Project } from "@/data/projects";
import ProjectLinks from "./project-links";
import Tags from "./tags";

/** Compact tile used for the "Other projects" grid. */
export default function ProjectCard({ project }: { project: Project }) {
    return (
        <article className="flex min-h-full flex-col gap-2.5 rounded bg-card px-6 pb-6 pt-[18px] md:aspect-[6/5]">
            <div className="flex min-h-11 items-center justify-between gap-3">
                <h4 className="text-lg font-bold leading-snug">{project.title}</h4>
                <div className="-mr-[11px] shrink-0">
                    <ProjectLinks project={project} />
                </div>
            </div>
            <p className="flex-1 leading-relaxed">{project.description}</p>
            <Tags tags={project.technologies} />
        </article>
    );
}
