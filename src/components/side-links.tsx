import SocialLinks from "./social-links";

/** Contact icons pinned to the left edge. Desktop only; smaller screens show them in the page. */
export default function SideLinks() {
    return (
        <div className="fixed bottom-0 left-[max(36px,calc((100vw-1440px)/2+36px))] z-10 hidden flex-col items-center gap-3 lg:flex">
            <SocialLinks className="flex-col gap-1.5" />
            <div aria-hidden="true" className="h-[90px] w-px bg-foreground" />
        </div>
    );
}
