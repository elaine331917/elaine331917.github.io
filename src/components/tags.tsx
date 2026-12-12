export default function Tags({ tags }: { tags: string[] }) {
    return (
        <ul className="flex flex-wrap gap-x-3 gap-y-1">
            {tags.map((tag) => (
                <li key={tag} className="font-mono text-[13px] leading-relaxed text-muted-foreground">{tag}</li>
            ))}
        </ul>
    );
}
