import SocialLinks from "./social-links";

/** Desktop already has the side links, so the footer only shows on smaller screens. */
export default function Footer() {
    return (
        <footer className="px-6 pb-12 pt-8 lg:hidden">
            <SocialLinks className="justify-center gap-3" />
        </footer>
    );
}
