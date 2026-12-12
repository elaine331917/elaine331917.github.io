import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { sections, site } from "@/data/site";
import { ModeToggle } from "./mode-toggle";
import ResumeButton from "./resume-button";

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const menuButton = useRef<HTMLButtonElement>(null);

    useEffect(() => {
        if (!isOpen) return;

        // While the menu covers the page, keep scrolling and keyboard focus out of what's behind it.
        const content = document.getElementById("content");
        if (content) content.inert = true;
        document.body.style.overflow = "hidden";

        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key !== "Escape") return;
            setIsOpen(false);
            menuButton.current?.focus();
        };
        const desktop = window.matchMedia("(min-width: 768px)");
        const onDesktop = () => setIsOpen(false);

        document.addEventListener("keydown", onKeyDown);
        desktop.addEventListener("change", onDesktop);
        return () => {
            if (content) content.inert = false;
            document.body.style.overflow = "";
            document.removeEventListener("keydown", onKeyDown);
            desktop.removeEventListener("change", onDesktop);
        };
    }, [isOpen]);

    const close = () => setIsOpen(false);

    return (
        <header className="sticky top-0 z-20 bg-background">
            <div className="mx-auto flex h-[72px] max-w-[1440px] items-center justify-between pl-6 pr-4 md:h-24 md:px-10">
                <a href="#" onClick={close} aria-label={`${site.fullName}, back to top`} className="inline-flex min-h-11 items-center font-mono text-lg font-medium text-muted-foreground transition-colors hover:text-accent">
                    {site.fullName}
                </a>

                <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
                    {sections.map(({ id, label }) => (
                        <a key={id} href={`#${id}`} className="inline-flex min-h-11 items-center font-mono text-sm text-muted-foreground transition-colors hover:text-accent">
                            {label}
                        </a>
                    ))}
                    <ResumeButton />
                    <ModeToggle />
                </nav>

                <button
                    ref={menuButton}
                    type="button"
                    aria-label={isOpen ? "Close menu" : "Open menu"}
                    aria-expanded={isOpen}
                    aria-controls="mobile-menu"
                    onClick={() => setIsOpen(!isOpen)}
                    className="flex h-11 w-11 items-center justify-center text-muted-foreground md:hidden"
                >
                    {isOpen ? <X size={26} aria-hidden="true" /> : <Menu size={26} aria-hidden="true" />}
                </button>
            </div>

            {isOpen && (
                <nav
                    id="mobile-menu"
                    aria-label="Main"
                    className="fixed inset-x-0 bottom-0 top-[72px] flex flex-col overflow-y-auto bg-background px-12 pb-[72px] md:hidden"
                >
                    <div className="my-auto flex flex-col items-center gap-3">
                        {sections.map(({ id, label }) => (
                            <a key={id} href={`#${id}`} onClick={close} className="flex min-h-14 w-full items-center justify-center font-mono text-xl text-muted-foreground">
                                {label}
                            </a>
                        ))}
                        <ResumeButton onClick={close} className="mb-3 mt-5 w-full bg-accent text-background" />
                        <ModeToggle />
                    </div>
                </nav>
            )}
        </header>
    );
}
