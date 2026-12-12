import SectionHeading from "@/components/section-heading";
import SocialLinks from "@/components/social-links";
import { site } from "@/data/site";

export default function Intro() {
    return (
        <div className="grid gap-16 py-12 lg:min-h-[600px] lg:grid-cols-2 lg:content-center lg:items-start lg:py-16">
            <section aria-label="Introduction" className="flex flex-col gap-4">
                <p className="font-mono text-base text-accent md:text-lg">Hello,</p>
                <h1 className="text-5xl font-bold leading-[1.1] md:text-7xl">I'm {site.name}.</h1>
                <p className="text-[28px] leading-tight md:text-4xl">{site.tagline}</p>
                <p className="text-[17px] leading-relaxed md:text-lg">{site.summary}</p>
                <SocialLinks className="-ml-3 gap-3 lg:hidden" />
            </section>
            <section id="about" className="flex flex-col gap-6">
                <SectionHeading>About</SectionHeading>
                <div className="flex flex-col gap-4 text-[17px] leading-[1.7]">
                    {site.about.map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                    ))}
                </div>
            </section>
        </div>
    );
}
