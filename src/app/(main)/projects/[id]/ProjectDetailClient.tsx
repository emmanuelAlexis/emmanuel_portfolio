"use client";

import { getProjectById } from "@/lib/data";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { FiGithub, FiExternalLink, FiArrowLeft, FiLock, FiUnlock, FiEyeOff } from "react-icons/fi";
import { use } from "react";
import { useLanguage } from "@/context/LanguageContext";
import ProjectCredits from "@/components/ProjectCredits";
import ProjectGallery from "@/components/ProjectGallery";

// Fonction pour obtenir la description et la catégorie d'une technologie
function getTechInfo(techName: string, lang: 'fr' | 'en'): { description: string; category: string } {
    const techInfo: Record<string, { fr: { desc: string; cat: string }; en: { desc: string; cat: string } }> = {
        "Spring Boot": {
            fr: { desc: "Framework Java pour le développement d'applications backend robustes", cat: "Backend" },
            en: { desc: "Java framework for building robust backend applications", cat: "Backend" }
        },
        "Next.js": {
            fr: { desc: "Framework React pour applications web performantes et SEO-friendly", cat: "Frontend" },
            en: { desc: "React framework for performant and SEO-friendly web applications", cat: "Frontend" }
        },
        "PostgreSQL": {
            fr: { desc: "Base de données relationnelle avancée et open-source", cat: "Base de données" },
            en: { desc: "Advanced open-source relational database", cat: "Database" }
        },
        "TailwindCSS": {
            fr: { desc: "Framework CSS utilitaire pour un design rapide et moderne", cat: "Frontend" },
            en: { desc: "Utility-first CSS framework for rapid modern design", cat: "Frontend" }
        },
        "C#": {
            fr: { desc: "Langage de programmation orienté objet pour applications .NET", cat: "Langage" },
            en: { desc: "Object-oriented programming language for .NET applications", cat: "Language" }
        },
        ".NET": {
            fr: { desc: "Plateforme de développement Microsoft pour applications cross-platform", cat: "Backend" },
            en: { desc: "Microsoft development platform for cross-platform applications", cat: "Backend" }
        },
        "SQLite": {
            fr: { desc: "Base de données légère embarquée pour applications locales", cat: "Base de données" },
            en: { desc: "Lightweight embedded database for local applications", cat: "Database" }
        },
        "NestJS": {
            fr: { desc: "Framework Node.js progressif pour applications backend scalables", cat: "Backend" },
            en: { desc: "Progressive Node.js framework for scalable backend applications", cat: "Backend" }
        },
        "Prisma": {
            fr: { desc: "ORM moderne pour TypeScript avec gestion de base de données", cat: "ORM" },
            en: { desc: "Modern ORM for TypeScript with database management", cat: "ORM" }
        },
        "TypeScript": {
            fr: { desc: "Langage JavaScript typé", cat: "Langage" },
            en: { desc: "Typed JavaScript language", cat: "Language" }
        },
        "Keycloak": {
            fr: { desc: "Authentification et gestion des accès par rôle", cat: "Authentification" },
            en: { desc: "Authentication and role-based access", cat: "Authentication" }
        },
        "Redis / BullMQ": {
            fr: { desc: "Cache et traitement des tâches en arrière-plan", cat: "Infrastructure" },
            en: { desc: "Caching and background job processing", cat: "Infrastructure" }
        },
        "Socket.IO": {
            fr: { desc: "Bibliothèque pour communication en temps réel bidirectionnelle", cat: "Backend" },
            en: { desc: "Library for bidirectional real-time communication", cat: "Backend" }
        },
        "Laravel": {
            fr: { desc: "Framework PHP élégant pour développement web rapide", cat: "Backend" },
            en: { desc: "Elegant PHP framework for rapid web development", cat: "Backend" }
        },
        "MySQL": {
            fr: { desc: "Système de gestion de base de données relationnelle populaire", cat: "Base de données" },
            en: { desc: "Popular relational database management system", cat: "Database" }
        },
        "Python": {
            fr: { desc: "Langage de programmation polyvalent pour IA et développement", cat: "Langage" },
            en: { desc: "Versatile programming language for AI and development", cat: "Language" }
        },
        "TensorFlow": {
            fr: { desc: "Framework d'apprentissage automatique et deep learning", cat: "IA/ML" },
            en: { desc: "Machine learning and deep learning framework", cat: "AI/ML" }
        },
        "PyQt5": {
            fr: { desc: "Framework Python pour interfaces graphiques desktop", cat: "Frontend" },
            en: { desc: "Python framework for desktop graphical interfaces", cat: "Frontend" }
        },
        "OpenCV": {
            fr: { desc: "Bibliothèque pour traitement d'images et vision par ordinateur", cat: "IA/ML" },
            en: { desc: "Library for image processing and computer vision", cat: "AI/ML" }
        },
        "JavaScript": {
            fr: { desc: "Langage de programmation pour développement web interactif", cat: "Langage" },
            en: { desc: "Programming language for interactive web development", cat: "Language" }
        },
    };

    const info = techInfo[techName];
    if (!info) return { description: "", category: "" };

    const data = info[lang];
    return { description: data.desc, category: data.cat };
}

// Fonction pour organiser les technologies par catégorie
function organizeTechnologiesByCategory(
    technologies: Array<{ id: number; icon: React.ReactNode; name?: string }>,
    lang: 'fr' | 'en'
) {
    const categories: Record<string, Array<{ id: number; icon: React.ReactNode; name?: string }>> = {};

    technologies.forEach((tech: { id: number; icon: React.ReactNode; name?: string }) => {
        const info = getTechInfo(tech.name || "", lang);
        const category = info.category || (lang === 'fr' ? "Autre" : "Other");

        if (!categories[category]) {
            categories[category] = [];
        }
        categories[category].push(tech);
    });

    return categories;
}

export default function ProjectDetailsPage({ params }: { params: Promise<{ id: string }> }) {
    const { t, language } = useLanguage();
    const { id } = use(params);
    const projectId = parseInt(id);
    const project = getProjectById(projectId, language);

    if (!project) {
        return notFound();
    }

    const images: { id: number; src: string; caption?: string }[] = project.images || [{ id: 0, src: project.imageUrl }];
    const hasLinks = project.access !== "private" && Boolean(project.liveUrl || project.githubLinks.length > 0);
    const hasSidebar = hasLinks || project.technologies.length > 0;

    const accessConfig = {
        public: {
            icon: <FiUnlock className="w-4 h-4" aria-hidden="true" />,
            label: t.projects.access.public,
            color: "bg-primary/10 text-primary border-primary/20"
        },
        protected: {
            icon: <FiLock className="w-4 h-4" aria-hidden="true" />,
            label: t.projects.access.protected,
            color: "bg-primary/20 text-primary border-primary/30"
        },
        private: {
            icon: <FiEyeOff className="w-4 h-4" aria-hidden="true" />,
            label: t.projects.access.private,
            color: "bg-primary/30 text-primary border-primary/40"
        }
    };

    const accessInfo = accessConfig[project.access as keyof typeof accessConfig] || accessConfig.private;

    return (
        <div className="min-h-screen pt-28 pb-10 px-4 sm:px-6 lg:px-8 bg-background relative overflow-hidden">
            {/* Background Elements */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
                <div className="absolute top-[-10%] right-[-5%] w-[30%] h-[30%] bg-primary/5 rounded-full blur-3xl" />
                <div className="absolute bottom-[10%] left-[-5%] w-[25%] h-[25%] bg-primary/5 rounded-full blur-3xl" />
            </div>

            <div className="max-w-7xl mx-auto relative z-10">
                <nav className="mb-8 flex items-center justify-between">
                    <Link
                        href="/#projects"
                        className="group inline-flex items-center gap-2 px-4 py-2 rounded-full bg-card border border-gray-200 dark:border-gray-700 text-sm font-medium text-muted-foreground hover:text-primary hover:border-primary/30 transition-all duration-300 shadow-sm hover:shadow-md"
                    >
                        <FiArrowLeft className="group-hover:-translate-x-1 transition-transform" aria-hidden="true" />
                        {t.projectDetails.back}
                    </Link>
                </nav>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="space-y-8"
                >
                    {/* Header Section with Title and Date/Category if available */}
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                        <div>
                            <div className="flex flex-wrap items-center gap-4 mb-2">
                                <motion.h1
                                    className="text-3xl md:text-5xl font-bold text-foreground"
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.2 }}
                                >
                                    {project.title}
                                </motion.h1>
                                {project.access && <span className={`px-3 py-1 rounded-full text-sm font-medium border flex items-center gap-2 ${accessInfo.color}`}>
                                    {accessInfo.icon}
                                    {accessInfo.label}
                                </span>}
                            </div>
                            <div className="flex flex-wrap gap-2">
                                {project.technologies.slice(0, 3).map((tech) => (
                                    <span key={tech.id} className="px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-medium border border-primary/10">
                                        {tech.name}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Main Content Grid */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                        {/* Left Column: Image & Description (8 cols) */}
                        <div className={`${hasSidebar ? "lg:col-span-8" : "lg:col-span-12"} space-y-8`}>
                            {project.previewMode === "logo" && project.logoUrl ? (
                                <section aria-label={t.projectDetails.gallery} className="relative flex aspect-[8/5] items-center justify-center overflow-hidden rounded-3xl border border-border bg-card shadow-lg shadow-black/5">
                                    <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 via-transparent to-primary/5" />
                                    <div className="relative h-3/4 max-h-80 w-3/4 max-w-80 rounded-2xl bg-white shadow-sm">
                                        <Image src={project.logoUrl} alt={`Logo ${project.title}`} fill priority sizes="(max-width: 640px) 65vw, 320px" className="object-contain p-5" />
                                    </div>
                                </section>
                            ) : <ProjectGallery title={project.title} images={images} />}

                            {/* Description */}
                            <div className="bg-card rounded-3xl p-6 md:p-8 shadow-sm border border-border">
                                <h2 className="text-2xl font-bold text-foreground mb-6 flex items-center gap-3">
                                    <span aria-hidden="true" className="p-2 bg-primary/10 rounded-lg text-primary">
                                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                        </svg>
                                    </span>
                                    {t.projectDetails.about}
                                </h2>
                                <div className="prose dark:prose-invert max-w-none text-muted-foreground leading-relaxed space-y-4">
                                    <p className="text-lg font-medium text-foreground">
                                        {project.description}
                                    </p>
                                    {project.detailedDescription && (
                                        <p className="text-base opacity-90">
                                            {project.detailedDescription}
                                        </p>
                                    )}
                                </div>
                            </div>

                            {project.features && (
                                <section className="rounded-3xl border border-border bg-card p-6 shadow-sm md:p-8">
                                    <h2 className="mb-6 text-2xl font-bold text-foreground">{t.projectDetails.features}</h2>
                                    <div className="grid gap-6 sm:grid-cols-2">
                                        {project.features.map((feature, index) => (
                                            <div key={feature.title} className="border-l-2 border-primary/30 pl-4">
                                                <span aria-hidden="true" className="font-mono text-xs text-primary">0{index + 1}</span>
                                                <h3 className="mt-2 font-semibold text-foreground">{feature.title}</h3>
                                                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{feature.description}</p>
                                            </div>
                                        ))}
                                    </div>
                                </section>
                            )}

                            {project.credits && <ProjectCredits projectTitle={project.title} groups={project.credits} />}
                        </div>

                        {/* Right Column: Links & Tech (4 cols) */}
                        {hasSidebar && <div className="lg:col-span-4 space-y-6">
                            {/* Links Card */}
                            {hasLinks && <div className="bg-card rounded-3xl p-6 shadow-lg shadow-primary/5 border border-border sticky top-24">
                                <h3 className="text-lg font-bold text-foreground mb-4 flex items-center gap-2">
                                    <FiExternalLink className="w-5 h-5 text-primary" aria-hidden="true" />
                                    {t.projectDetails.links}
                                </h3>
                                <div className="space-y-3">
                                    {project.liveUrl && project.liveUrl !== "#" && (
                                        <a
                                            href={project.liveUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex items-center justify-center gap-2 w-full px-6 py-3.5 bg-primary text-white rounded-xl hover:bg-primary/90 transition-all duration-300 shadow-lg shadow-primary/25 hover:shadow-primary/40 hover:-translate-y-0.5 font-medium"
                                        >
                                            <FiExternalLink className="w-5 h-5" aria-hidden="true" /> {t.common.viewProject}
                                        </a>
                                    )}

                                    {project.githubLinks && project.githubLinks.length > 0 && project.githubLinks.map((link, idx) => (
                                        <a
                                            key={idx}
                                            href={link.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex items-center justify-center gap-2 w-full px-6 py-3.5 bg-gray-50 dark:bg-gray-700/50 text-gray-700 dark:text-gray-200 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 transition-all duration-300 border border-gray-200 dark:border-gray-600 font-medium hover:border-gray-300"
                                        >
                                            <FiGithub className="w-5 h-5" aria-hidden="true" />
                                            <span>{link.label || t.common.sourceCode}</span>
                                        </a>
                                    ))}

                                    {(!project.liveUrl || project.liveUrl === "#") && (!project.githubLinks || project.githubLinks.length === 0) && (
                                        <div className="text-center text-gray-500 dark:text-gray-400 py-4 italic">
                                            {accessInfo.label === "Private" ? "Code privé" : "Aucun lien disponible"}
                                        </div>
                                    )}
                                </div>
                            </div>}

                            {/* Technologies */}
                            {project.technologies.length > 0 && <div className="bg-card rounded-3xl p-6 shadow-sm border border-border">
                                <h3 className="text-lg font-bold text-foreground mb-6 flex items-center gap-2">
                                    <span aria-hidden="true" className="p-2 bg-primary/10 rounded-lg text-primary">
                                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                                        </svg>
                                    </span>
                                    {t.projectDetails.technologies}
                                </h3>
                                <div className="space-y-6">
                                    {Object.entries(organizeTechnologiesByCategory(project.technologies, language)).map(([category, techs]) => (
                                        <div key={category}>
                                            <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3 px-1">
                                                {category}
                                            </h4>
                                            <div className="flex flex-wrap gap-2">
                                                {techs.map((tech) => (
                                                    <div
                                                        key={tech.id}
                                                        className="group relative flex items-center gap-2 px-3 py-2 bg-gray-50 dark:bg-gray-700/30 rounded-xl border border-border/50 hover:border-primary/30 hover:bg-white dark:hover:bg-gray-700 transition-all duration-300 cursor-default"
                                                    >
                                                        <span className="text-lg text-muted-foreground group-hover:scale-110 transition-transform">
                                                            {tech.icon}
                                                        </span>
                                                        <span className="text-sm font-medium text-gray-700 dark:text-gray-200">
                                                            {tech.name}
                                                        </span>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>}
                        </div>}
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
