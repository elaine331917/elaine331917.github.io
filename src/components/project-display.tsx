import { Project } from "@/data/projects";
import { cn } from "@/lib/utils";
import ProjectLinks from "./project-links";
import Tags from "./tags";

interface ProjectDisplayProps {
    project: Project;
    /** Puts the image on the right from tablet width up. */
    imageRight: boolean;
}

/** Large featured project: image takes a third of the row, text takes the rest. */
export default function ProjectDisplay({ project, imageRight }: ProjectDisplayProps) {
    return (
        <article className={cn("flex flex-col gap-5 md:items-center md:gap-12", imageRight ? "md:flex-row-reverse" : "md:flex-row")}>
            <div className="aspect-[2/1] w-full overflow-hidden rounded bg-card md:aspect-[16/10] md:w-1/3 md:shrink-0">
                {project.thumbnail ? (
                    <img src={project.thumbnail} alt={`Screenshot of ${project.title}`} loading="lazy" className="h-full w-full object-contain p-4" />
                ) : (
                    <div className="flex h-full items-center justify-center font-mono text-[13px]">[Project image]</div>
                )}
            </div>
            <div className="flex min-w-0 flex-1 flex-col gap-3">
                <h3 className="text-[22px] font-bold leading-snug md:text-[26px]">{project.title}</h3>
                <p className="leading-relaxed md:text-[17px]">{project.description}</p>
                <Tags tags={project.technologies} />
                <div className="-ml-[11px]">
                    <ProjectLinks project={project} />
                </div>
            </div>
        </article>
    );
}
