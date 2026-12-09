"use client";
import { getFeaturedProjects } from "@/lib/data";
import { motion } from "framer-motion";
import { useState, useMemo } from "react";
import { useLanguage } from "@/context/LanguageContext";
import ProjectCard from "./ProjectCard";

export { default as ProjectCard } from "./ProjectCard";

type Project = ReturnType<typeof getFeaturedProjects>[0];

export default function FeaturedProjects() {
  const { t, language } = useLanguage();
  const allProjects = getFeaturedProjects(language);
  const [filter, setFilter] = useState<"all" | "recent" | "mobile" | "nextjs" | "springboot" | "nestjs">("all");
  // const [filter, setFilter] = useState<"all" | "recent" | "mobile" | "ai" | "nextjs" | "springboot" | "nestjs">("all");

  // Fonction pour vérifier si un projet correspond à une technologie
  const hasTechnology = (project: Project, techName: string): boolean => {
    return project.technologies.some(tech =>
      tech.name?.toLowerCase().includes(techName.toLowerCase())
    );
  };

  // Filtrer les projets
  const filteredProjects = useMemo(() => {
    let filtered = [...allProjects];

    if (filter === "recent") {
      // Trier par date (les plus récents en premier)
      filtered = filtered.sort((a, b) => {
        const dateA = new Date(a.date || "2020-01").getTime();
        const dateB = new Date(b.date || "2020-01").getTime();
        return dateB - dateA;
      });
      // Prendre les 3 plus récents
      filtered = filtered.slice(0, 3);
    } else if (filter === "mobile") {
      // Filtrer les projets avec Flutter ou technologies mobiles
      filtered = filtered.filter(project =>
        hasTechnology(project, "Flutter") ||
        hasTechnology(project, "React Native") ||
        hasTechnology(project, "Mobile")
      );
      // } else if (filter === "ai") {
      //   // Filtrer les projets avec IA/ML
      //   filtered = filtered.filter(project =>
      //     hasTechnology(project, "TensorFlow") ||
      //     hasTechnology(project, "Python") ||
      //     hasTechnology(project, "OpenCV") ||
      //     project.title.toLowerCase().includes("classificateur") ||
      //     project.title.toLowerCase().includes("classifier") ||
      //     project.title.toLowerCase().includes("assist")
      //   );
    } else if (filter === "nextjs") {
      filtered = filtered.filter(project =>
        hasTechnology(project, "Next.js") ||
        hasTechnology(project, "NextJS")
      );
    } else if (filter === "springboot") {
      filtered = filtered.filter(project =>
        hasTechnology(project, "Spring Boot") ||
        hasTechnology(project, "SpringBoot")
      );
    } else if (filter === "nestjs") {
      filtered = filtered.filter(project =>
        hasTechnology(project, "NestJS") ||
        hasTechnology(project, "Nest.js")
      );
    }

    return filtered;
  }, [allProjects, filter]);

  return (
    <section className="section-atmosphere section-atmosphere-projects py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 grid gap-6 text-left lg:grid-cols-[0.85fr_1.15fr] lg:items-end"
        >
          <h2 className="text-4xl font-bold tracking-tight text-foreground md:text-6xl">
            {t.projects.title}
          </h2>
          <p className="max-w-xl text-lg leading-relaxed text-muted-foreground lg:justify-self-end">
            {t.projects.subtitle}
          </p>
        </motion.div>

        {/* Filtres */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-12"
        >
          <div className="flex w-fit max-w-full flex-wrap gap-2 rounded-2xl border border-foreground/10 bg-background/35 p-2 backdrop-blur-md">
            <button
              onClick={() => setFilter("all")}
              className={`shrink-0 whitespace-nowrap px-4 py-2 rounded-lg font-medium transition-all md:px-6 ${filter === "all"
                ? "bg-primary text-white shadow-lg"
                : "bg-transparent text-muted-foreground hover:bg-foreground/5 hover:text-foreground"
                }`}
            >
              {t.projects.filters.all}
            </button>
            <button
              onClick={() => setFilter("recent")}
              className={`shrink-0 whitespace-nowrap px-4 py-2 rounded-lg font-medium transition-all md:px-6 ${filter === "recent"
                ? "bg-primary text-white shadow-lg"
                : "bg-transparent text-muted-foreground hover:bg-foreground/5 hover:text-foreground"
                }`}
            >
              {t.projects.filters.recent}
            </button>
            <button
              onClick={() => setFilter("mobile")}
              className={`shrink-0 whitespace-nowrap px-4 py-2 rounded-lg font-medium transition-all md:px-6 ${filter === "mobile"
                ? "bg-primary text-white shadow-lg"
                : "bg-transparent text-muted-foreground hover:bg-foreground/5 hover:text-foreground"
                }`}
            >
              {t.projects.filters.mobile}
            </button>
            {/* <button
              onClick={() => setFilter("ai")}
              className={`shrink-0 whitespace-nowrap px-4 py-2 rounded-lg font-medium transition-all md:px-6 ${filter === "ai"
                ? "bg-primary text-white shadow-lg"
                : "bg-transparent text-muted-foreground hover:bg-foreground/5 hover:text-foreground"
                }`}
            >
              {t.projects.filters.ai}
            </button> */}
            <button
              onClick={() => setFilter("nextjs")}
              className={`shrink-0 whitespace-nowrap px-4 py-2 rounded-lg font-medium transition-all md:px-6 ${filter === "nextjs"
                ? "bg-primary text-white shadow-lg"
                : "bg-transparent text-muted-foreground hover:bg-foreground/5 hover:text-foreground"
                }`}
            >
              {t.projects.filters.nextjs}
            </button>
            <button
              onClick={() => setFilter("springboot")}
              className={`shrink-0 whitespace-nowrap px-4 py-2 rounded-lg font-medium transition-all md:px-6 ${filter === "springboot"
                ? "bg-primary text-white shadow-lg"
                : "bg-transparent text-muted-foreground hover:bg-foreground/5 hover:text-foreground"
                }`}
            >
              {t.projects.filters.springboot}
            </button>
            <button
              onClick={() => setFilter("nestjs")}
              className={`shrink-0 whitespace-nowrap px-4 py-2 rounded-lg font-medium transition-all md:px-6 ${filter === "nestjs"
                ? "bg-primary text-white shadow-lg"
                : "bg-transparent text-muted-foreground hover:bg-foreground/5 hover:text-foreground"
                }`}
            >
              {t.projects.filters.nestjs}
            </button>
          </div>
        </motion.div>

        {/* Liste des projets */}
        {filteredProjects.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => (
              <ProjectCard index={index} key={project.id} project={project} />
            ))}
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <p className="text-gray-600 dark:text-gray-400 text-lg">
              {t.projects.noProjects}
            </p>
          </motion.div>
        )}
      </div>
    </section>
  );
}
