import Reveal from "@/components/reveal";
import SectionHeading from "@/components/section-heading";
import Tags from "@/components/tags";
import { jobs } from "@/data/experience";

export default function Experience() {
    return (
        <section id="experience" className="-scroll-mt-12 flex flex-col gap-7 py-14 md:gap-10 md:py-20">
            <SectionHeading>Experience</SectionHeading>
            <ol className="flex flex-col gap-7 md:gap-8">
                {jobs.map((job) => (
                    <li key={`${job.company}-${job.dates}`}>
                        <Reveal className="flex flex-col gap-1.5 md:flex-row md:gap-6">
                            <p className="shrink-0 font-mono text-[13px] leading-[2] md:w-[180px]">{job.dates}</p>
                            <div className="flex min-w-0 flex-1 flex-col gap-2">
                                <h3 className="text-lg font-bold leading-normal">
                                    {job.title} · <span className="text-accent">{job.company}</span>
                                </h3>
                                {job.previousRoles?.map((role) => (
                                    <p key={role.title} className="text-sm leading-normal">
                                        Previously {role.title}, {role.dates}
                                    </p>
                                ))}
                                <p className="leading-[1.7]">{job.description}</p>
                                <Tags tags={job.skills} />
                            </div>
                        </Reveal>
                    </li>
                ))}
            </ol>
        </section>
    );
}
