"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import { FiArrowUpRight, FiGithub, FiInfo, FiLock, FiUnlock } from "react-icons/fi";
import { FaChess } from "react-icons/fa";
import { SiNextdotjs } from "react-icons/si";
import { useLanguage } from "@/context/LanguageContext";
import type { getAllProjects } from "@/lib/data";

type Project = ReturnType<typeof getAllProjects>[number];

const backgrounds: Record<number, string> = {
  1: "from-sky-50 via-card to-teal-50 dark:from-sky-950 dark:via-slate-900 dark:to-teal-950",
  2: "from-indigo-50 via-card to-purple-50 dark:from-indigo-950 dark:via-slate-950 dark:to-purple-950",
  3: "from-slate-100 via-card to-slate-50 dark:from-slate-800 dark:via-slate-950 dark:to-slate-900",
  4: "from-violet-50 via-card to-indigo-50 dark:from-violet-950 dark:via-indigo-950 dark:to-slate-950",
  5: "from-lime-50 via-card to-emerald-50 dark:from-lime-950 dark:via-emerald-950 dark:to-slate-950",
  6: "from-violet-50 via-card to-fuchsia-50 dark:from-violet-950 dark:via-purple-950 dark:to-fuchsia-950",
  7: "from-emerald-50 via-card to-slate-50 dark:from-emerald-950 dark:via-slate-950 dark:to-slate-900",
};

export default function ProjectCard({ project, index }: { project: Project; index: number }) {
  const { t } = useLanguage();
  const [isActive, setIsActive] = useState(false);
  const accessLabel = t.projects.access[project.access as keyof typeof t.projects.access];
  const revealDescription = isActive
    ? "mt-3 max-h-24 opacity-100"
    : "mt-0 max-h-0 opacity-0 group-hover:mt-3 group-hover:max-h-24 group-hover:opacity-100 group-focus-within:mt-3 group-focus-within:max-h-24 group-focus-within:opacity-100";
  const revealActions = isActive
    ? "mt-4 max-h-12 translate-y-0 opacity-100"
    : "mt-0 max-h-0 translate-y-4 opacity-0 group-hover:mt-4 group-hover:max-h-12 group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:mt-4 group-focus-within:max-h-12 group-focus-within:translate-y-0 group-focus-within:opacity-100";

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: Math.min(index * 0.08, 0.4) }}
      whileHover={{ y: -10 }}
      onClick={(event) => {
        if (!(event.target as HTMLElement).closest("a, button")) setIsActive(!isActive);
      }}
      className={`project-card group relative h-80 cursor-pointer overflow-hidden rounded-3xl border border-border bg-gradient-to-br shadow-xl shadow-primary/5 dark:shadow-black/10 transition-shadow duration-500 hover:shadow-2xl hover:shadow-primary/10 ${backgrounds[project.id]} ${isActive ? "is-active" : ""}`}
    >
      <div aria-hidden="true" className="absolute -right-10 -top-16 size-64 rounded-full bg-white/50 dark:bg-white/5 blur-3xl" />

      <div className={`absolute inset-x-8 top-8 flex h-40 items-center justify-center transition-all duration-700 ${isActive ? "-translate-y-3 scale-105 opacity-30" : "opacity-100 group-hover:-translate-y-3 group-hover:scale-105 group-hover:opacity-30 group-focus-within:opacity-30"}`}>
        {project.logoUrl ? (
          <div className={`relative h-40 w-48 ${project.id === 1 || project.id === 7 ? "rounded-2xl bg-white p-3 shadow-lg" : ""}`}>
            <Image src={project.logoUrl} alt={project.title} fill sizes="192px" className={`object-contain ${project.id === 1 || project.id === 7 ? "p-3" : ""} ${project.id === 4 ? "scale-150" : ""} ${project.id === 2 ? "brightness-0 dark:brightness-100" : ""}`} />
          </div>
        ) : project.id === 3 ? (
          <SiNextdotjs role="img" aria-label="Next.js" className="size-28 text-foreground" />
        ) : project.id === 5 ? (
          <span role="img" aria-label="Bibliothèque Numérique" className="flex size-24 items-center justify-center rounded-3xl bg-[#65a30d] text-4xl font-bold text-white shadow-xl shadow-lime-900/30">BN</span>
        ) : (
          <FaChess role="img" aria-label="ChessAssist" className="size-28 text-amber-600 dark:text-amber-400 drop-shadow-2xl" />
        )}
      </div>

      <div className={`pointer-events-none absolute inset-0 bg-gradient-to-t from-card/95 via-card/20 to-transparent dark:from-black/95 dark:via-black/20 transition-opacity duration-500 ${isActive ? "opacity-100" : "opacity-80 group-hover:opacity-100 group-focus-within:opacity-100"}`} />

      <button type="button" aria-label={`${t.projects.aboutProject} : ${project.title}`} aria-expanded={isActive} onClick={(event) => { setIsActive(!isActive); if (event.detail > 0) event.currentTarget.blur(); }} className="absolute left-4 top-4 z-20 flex size-10 items-center justify-center rounded-full border border-border bg-card/70 text-foreground backdrop-blur-md md:hidden">
        <FiInfo size={18} aria-hidden="true" />
      </button>
      <span className="absolute right-4 top-4 z-20 inline-flex items-center gap-1.5 rounded-full border border-border bg-card/70 px-3 py-1.5 text-xs font-medium text-foreground backdrop-blur-md">
        {project.access === "public" ? <FiUnlock aria-hidden="true" /> : <FiLock aria-hidden="true" />}{accessLabel}
      </span>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 p-6">
        <h3 className="text-xl font-bold tracking-tight text-foreground dark:drop-shadow-md">{project.title}</h3>
        <div className={`overflow-hidden transition-all duration-500 ${revealDescription}`}>
          <p className="line-clamp-3 text-sm leading-relaxed text-muted-foreground">{project.description}</p>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          {project.technologies.slice(0, 3).map((tech) => (
            <span key={tech.id} title={tech.name} className="flex items-center justify-center rounded-lg border border-border bg-foreground/5 dark:bg-white/10 p-1.5 text-base text-foreground backdrop-blur-md">
              {tech.icon}
            </span>
          ))}
          {project.technologies.length > 3 && <span className="self-center text-xs text-muted-foreground">+{project.technologies.length - 3}</span>}
        </div>
        <div className={`flex gap-3 overflow-hidden transition-all duration-500 ${revealActions}`}>
          {project.access === "public" && project.githubLinks.length > 0 && (
            <a href={project.githubLinks[0].url} target="_blank" rel="noopener noreferrer" aria-label={`${t.projects.code} : ${project.title}`} className="pointer-events-auto inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-border bg-card/70 px-4 text-sm font-medium text-foreground backdrop-blur-md hover:bg-muted/80">
              <FiGithub aria-hidden="true" />{t.projects.code}
            </a>
          )}
          <Link href={project.projectUrl} aria-label={`${t.projects.details} : ${project.title}`} className="pointer-events-auto inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-primary px-4 text-sm font-medium text-white shadow-lg shadow-black/15 hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary dark:focus-visible:outline-white">
            {t.projects.details}<FiArrowUpRight aria-hidden="true" />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
