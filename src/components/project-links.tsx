import { ExternalLink, Github } from "lucide-react";
import { Project } from "@/data/projects";

const linkClass = "flex h-11 w-11 items-center justify-center text-muted-foreground transition-colors hover:text-accent";

export default function ProjectLinks({ project }: { project: Project }) {
    return (
        <div className="flex">
            {project.repository && (
                <a href={project.repository} target="_blank" rel="noopener noreferrer" aria-label={`${project.title} on GitHub`} className={linkClass}>
                    <Github size={22} aria-hidden="true" />
                </a>
            )}
            {project.link && (
                <a href={project.link} target="_blank" rel="noopener noreferrer" aria-label={`Open ${project.title}`} className={linkClass}>
                    <ExternalLink size={22} aria-hidden="true" />
                </a>
            )}
        </div>
    );
}
