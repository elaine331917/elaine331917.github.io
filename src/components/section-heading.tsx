export default function SectionHeading({ children }: { children: string }) {
    return (
        <div className="flex items-center gap-5">
            <h2 className="font-mono text-2xl font-medium md:text-[28px]">{children}</h2>
            <div aria-hidden="true" className="h-px flex-1 bg-border" />
        </div>
    );
}
