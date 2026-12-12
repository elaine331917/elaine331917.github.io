import { site } from "@/data/site";
import { cn } from "@/lib/utils";

interface ResumeButtonProps {
    className?: string;
    onClick?: () => void;
}

export default function ResumeButton({ className, onClick }: ResumeButtonProps) {
    return (
        <a
            href={site.resume}
            download
            onClick={onClick}
            className={cn(
                "inline-flex min-h-12 items-center justify-center rounded-[5px] border-[1.5px] border-accent px-[22px] font-mono text-sm text-accent transition-colors hover:bg-accent hover:text-background",
                className
            )}
        >
            Resume
        </a>
    );
}
