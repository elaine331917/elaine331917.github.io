export interface Job {
    title: string;
    company: string;
    /** Whole time at the company, including earlier roles. */
    dates: string;
    /** Earlier titles at the same company, most recent first. */
    previousRoles?: { title: string; dates: string }[];
    description: string;
    skills: string[];
}

// Most recent job first. Text in [brackets] is still to be filled in.
export const jobs: Job[] = [
    {
        title: "Software Engineer",
        company: "CoStar Group",
        dates: "Jul 2024 – Present",
        description: "Build and maintain micro frontend pages with React and TypeScript that display financial and sales data analysis, used by 1,000+ users across leadership, finance, and sales. Built SQL data pipelines that process financial data and feed it into those pages.",
        skills: ["SQL", "React", "TypeScript", "C#"],
    },
    {
        title: "Web Development Intern",
        company: "University of North Carolina at Chapel Hill",
        dates: "Aug 2023 – May 2024",
        description: "Worked on full-stack development of GoNAPSACC, a website that provides 11,000+ childcare programs with child development tools, educational modules, and resources. Utilized PHP and Laravel in the backend and Vue.js and JavaScript in the frontend to improve web accessibility.",
        skills: ["JavaScript", "Vue.js", "Laravel", "PHP"],
    },
    {
        title: "Summer Technology Intern",
        company: "Star EV Corporation",
        dates: "May 2023 – Aug 2023",
        description: "Designed interfaces of dashboard display screens for new vehicle models, creating wireframes and prototypes with Figma to enhance end user experience. Developed frontend of new e-commerce website serving 150+ dealerships using HTML and CSS. Wrote SQL queries to create business reports from large databases.",
        skills: ["Figma", "SQL", "HTML", "CSS"],
    },
];
