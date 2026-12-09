"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { FiChevronLeft, FiChevronRight, FiMaximize2, FiX } from "react-icons/fi";
import { useLanguage } from "@/context/LanguageContext";

type ProjectImage = { id: number; src: string; caption?: string };

export default function ProjectGallery({ title, images }: { title: string; images: ProjectImage[] }) {
    const { t } = useLanguage();
    const [selectedIndex, setSelectedIndex] = useState(0);
    const preview = useRef<HTMLDialogElement>(null);
    const selected = images[selectedIndex];
    const caption = (image: ProjectImage, index: number) => image.caption || `${title} — ${t.projectDetails.screenshot} ${index + 1}`;

    return (
        <section aria-label={t.projectDetails.gallery} className="space-y-4">
            <div className="group relative aspect-[8/5] overflow-hidden rounded-3xl border border-border bg-muted/40 shadow-lg shadow-black/5">
                <Image
                    src={selected.src}
                    alt={caption(selected, selectedIndex)}
                    fill
                    priority={selectedIndex === 0}
                    sizes="(max-width: 1024px) 100vw, 66vw"
                    className="object-contain"
                />
                {images.length > 1 && (
                    <div className="pointer-events-none absolute inset-0 flex items-center justify-between px-3">
                        <button type="button" onClick={() => setSelectedIndex((selectedIndex + images.length - 1) % images.length)} aria-label={t.projectDetails.previousImage} className="pointer-events-auto flex size-11 items-center justify-center rounded-full border border-white/30 bg-black/50 text-white backdrop-blur-sm transition-colors hover:bg-black/75 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
                            <FiChevronLeft size={22} aria-hidden="true" />
                        </button>
                        <button type="button" onClick={() => setSelectedIndex((selectedIndex + 1) % images.length)} aria-label={t.projectDetails.nextImage} className="pointer-events-auto flex size-11 items-center justify-center rounded-full border border-white/30 bg-black/50 text-white backdrop-blur-sm transition-colors hover:bg-black/75 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
                            <FiChevronRight size={22} aria-hidden="true" />
                        </button>
                    </div>
                )}
            </div>

            <div className="flex items-start justify-between gap-4 px-1">
                <p aria-live="polite" className="text-sm leading-relaxed text-muted-foreground">{caption(selected, selectedIndex)}</p>
                <div className="flex shrink-0 flex-col items-end gap-1">
                    <span className="font-mono text-xs text-primary">{String(selectedIndex + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")}</span>
                    <button type="button" onClick={() => preview.current?.showModal()} className="inline-flex min-h-9 items-center gap-1.5 text-xs font-medium text-primary underline-offset-4 hover:underline">
                        {t.projectDetails.enlargeImage}<FiMaximize2 aria-hidden="true" />
                    </button>
                </div>
            </div>

            {images.length > 1 && (
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                    {images.map((image, index) => (
                        <button
                            type="button"
                            key={image.id}
                            onClick={() => setSelectedIndex(index)}
                            aria-label={`${t.projectDetails.showImage} : ${caption(image, index)}`}
                            aria-pressed={index === selectedIndex}
                            className={`relative aspect-[8/5] overflow-hidden rounded-xl border-2 bg-card transition-all focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary ${index === selectedIndex ? "border-primary shadow-md" : "border-border opacity-60 hover:opacity-100"}`}
                        >
                            <Image src={image.src} alt="" fill sizes="(max-width: 640px) 45vw, 15vw" className="object-contain" />
                        </button>
                    ))}
                </div>
            )}

            <dialog ref={preview} aria-labelledby="screenshot-preview-title" onClick={(event) => { if (event.target === event.currentTarget) event.currentTarget.close(); }} className="m-auto max-h-[95dvh] w-[95vw] max-w-7xl rounded-2xl border border-border bg-card p-4 text-foreground shadow-2xl backdrop:bg-black/80 backdrop:backdrop-blur-sm">
                <div className="mb-3 flex items-center justify-between gap-4">
                    <h2 id="screenshot-preview-title" className="text-sm font-medium">{caption(selected, selectedIndex)}</h2>
                    <button type="button" onClick={() => preview.current?.close()} aria-label={t.projectDetails.closePreview} className="flex size-11 shrink-0 items-center justify-center rounded-full border border-border hover:bg-muted">
                        <FiX size={20} aria-hidden="true" />
                    </button>
                </div>
                <div className="relative h-[75dvh]">
                    <Image src={selected.src} alt={caption(selected, selectedIndex)} fill sizes="95vw" className="object-contain" />
                </div>
            </dialog>
        </section>
    );
}
