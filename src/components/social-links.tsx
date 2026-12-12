import { Github, Linkedin, Mail } from "lucide-react";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";

const links = [
    { label: "GitHub", href: site.github, icon: Github },
    { label: "LinkedIn", href: site.linkedin, icon: Linkedin },
    { label: "Email", href: `mailto:${site.email}`, icon: Mail },
];

export default function SocialLinks({ className }: { className?: string }) {
    return (
        <ul className={cn("flex", className)}>
            {links.map(({ label, href, icon: Icon }) => (
                <li key={label}>
                    <a
                        href={href}
                        aria-label={label}
                        {...(href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}
                        className="flex h-[52px] w-[52px] items-center justify-center text-muted-foreground transition hover:text-accent motion-safe:hover:-translate-y-0.5"
                    >
                        <Icon size={28} strokeWidth={1.75} aria-hidden="true" />
                    </a>
                </li>
            ))}
        </ul>
    );
}
