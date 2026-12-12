export interface Job {
    title: string;
    company: string;
    dates: string;
    description: string;
    skills: string[];
}

// Placeholders to fill in before launch, most recent job first.
export const jobs: Job[] = [1, 2, 3, 4].map((n) => ({
    title: "[Job title]",
    company: `[Company ${n}]`,
    dates: "[Start – End]",
    description: "[One short paragraph about what you did there]",
    skills: ["[Skill 1]", "[Skill 2]", "[Skill 3]"],
}));
