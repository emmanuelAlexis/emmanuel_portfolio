import { GraduationCap, UsersRound } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

type CreditGroup = {
    kind: "direction" | "supervision";
    title: string;
    people: { honorific: string; name: string; initials: string; role?: string }[];
};

export default function ProjectCredits({ projectTitle, groups }: { projectTitle: string; groups: CreditGroup[] }) {
    const { t } = useLanguage();

    return (
        <section aria-labelledby="project-team" className="overflow-hidden rounded-3xl border border-border bg-card shadow-sm">
            <div className="border-b border-border bg-primary/5 px-6 py-7 md:px-8">
                <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-primary">{projectTitle}</p>
                <h2 id="project-team" className="text-2xl font-bold tracking-tight text-foreground">{t.projectDetails.team}</h2>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground">{t.projectDetails.teamDescription}</p>
            </div>
            <div className="grid md:grid-cols-2">
                {groups.map((group) => {
                    const Icon = group.kind === "direction" ? GraduationCap : UsersRound;

                    return (
                        <section key={group.kind} className="p-6 first:border-b first:border-border md:p-8 md:first:border-r md:first:border-b-0">
                            <h3 className="mb-6 flex items-center gap-3 text-base font-semibold text-foreground">
                                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-primary/15 bg-primary/10 text-primary">
                                    <Icon size={21} aria-hidden="true" />
                                </span>
                                {group.title}
                            </h3>
                            <ul className="space-y-5">
                                {group.people.map((person) => (
                                    <li key={person.name} className="flex items-start gap-3">
                                        <span aria-hidden="true" className="flex size-10 shrink-0 items-center justify-center rounded-full border border-border bg-muted/60 font-mono text-xs font-semibold text-muted-foreground">
                                            {person.initials}
                                        </span>
                                        <div className="min-w-0 pt-0.5">
                                            <span className="mb-1 block text-xs font-medium text-primary">{person.honorific}</span>
                                            <p className="break-words text-sm font-semibold leading-relaxed text-foreground">{person.name}</p>
                                            {person.role && <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{person.role}</p>}
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </section>
                    );
                })}
            </div>
        </section>
    );
}
