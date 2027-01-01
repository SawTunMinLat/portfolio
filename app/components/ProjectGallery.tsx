"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import type { GalleryImage, ProjectItem } from "@/data/portfolio";

type ProjectGalleryProps = {
  projects: ProjectItem[];
};

function getProjectImages(project: ProjectItem): GalleryImage[] {
  if (project.gallery && project.gallery.length > 0) {
    return project.gallery;
  }
  if (project.image) {
    return [
      {
        src: project.image,
        alt: project.imageAlt || project.title,
        caption: project.title,
      },
    ];
  }
  return [];
}

export default function ProjectGallery({ projects }: ProjectGalleryProps) {
  const [selectedYear, setSelectedYear] = useState<string>("All");
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [activeIndex, setActiveIndex] = useState<number>(0);

  const years = useMemo(() => {
    const unique = Array.from(new Set(projects.map((p) => p.year))).sort(
      (a, b) => Number(b) - Number(a)
    );
    return ["All", ...unique];
  }, [projects]);

  const filtered = useMemo(() => {
    const list =
      selectedYear === "All"
        ? projects
        : projects.filter((p) => p.year === selectedYear);
    return [...list].sort((a, b) => Number(b.year) - Number(a.year));
  }, [projects, selectedYear]);

  const activeImages = useMemo(
    () => (activeProject ? getProjectImages(activeProject) : []),
    [activeProject]
  );

  const openProject = (project: ProjectItem, startIndex = 0) => {
    setActiveProject(project);
    setActiveIndex(startIndex);
  };

  const closeLightbox = useCallback(() => {
    setActiveProject(null);
    setActiveIndex(0);
  }, []);

  const showPrev = useCallback(() => {
    if (activeImages.length <= 1) return;
    setActiveIndex((i) => (i - 1 + activeImages.length) % activeImages.length);
  }, [activeImages.length]);

  const showNext = useCallback(() => {
    if (activeImages.length <= 1) return;
    setActiveIndex((i) => (i + 1) % activeImages.length);
  }, [activeImages.length]);

  useEffect(() => {
    if (!activeProject) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [activeProject, closeLightbox, showPrev, showNext]);

  const currentSlide = activeImages[activeIndex];

  return (
    <div>
      {/* Year filter pills */}
      <div className="flex flex-wrap items-center gap-2 mb-8">
        {years.map((year) => {
          const isActive = selectedYear === year;
          return (
            <button
              key={year}
              type="button"
              onClick={() => setSelectedYear(year)}
              className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium border transition cursor-pointer ${
                isActive
                  ? "bg-[#0f2b66] border-[#0f2b66] text-white"
                  : "bg-white border-slate-200 text-slate-600 hover:border-[#0f2b66] hover:text-[#0f2b66]"
              }`}
            >
              {year === "All" ? "All Years" : year}
            </button>
          );
        })}
      </div>

      {/* Project cards */}
      <div className="grid sm:grid-cols-2 gap-6">
        {filtered.map((project) => {
          const images = getProjectImages(project);
          const hasPhotos = images.length > 0;
          const isFeatured = project.year === "2026";
          const displayPeriod = project.periodLabel || project.year;
          const visibleImages = isFeatured ? images.slice(0, 4) : images;

          return (
            <article
              key={project.id}
              className={`bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col ${
                isFeatured
                  ? "sm:col-span-2 sm:grid sm:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]"
                  : ""
              }`}
            >
              {hasPhotos ? (
                <button
                  type="button"
                  onClick={() => openProject(project, 0)}
                  className={`group relative block w-full bg-slate-100 overflow-hidden cursor-zoom-in ${
                    isFeatured
                      ? "aspect-[4/3] sm:aspect-auto sm:min-h-[25rem]"
                      : "aspect-[4/3]"
                  }`}
                  aria-label={`View gallery for ${project.title}`}
                >
                  <img
                    src={images[0].src}
                    alt={images[0].alt || project.title}
                    className={`w-full h-full object-cover transition duration-300 group-hover:scale-[1.02] ${
                      isFeatured ? "sm:absolute sm:inset-0" : ""
                    }`}
                  />
                  <span className="absolute top-4 left-4 bg-[#0b1f4d]/90 text-white text-xs font-semibold px-3 py-1.5 rounded-md">
                    {displayPeriod}
                  </span>
                  {isFeatured && (
                    <span className="absolute bottom-4 left-4 bg-white/95 text-[#0f2b66] text-xs font-semibold px-3 py-1.5 rounded-md backdrop-blur-sm">
                      Featured project
                    </span>
                  )}
                </button>
              ) : (
                <div className="px-5 pt-5 pb-3 bg-slate-50 border-b border-slate-100 flex items-center justify-between gap-2">
                  <span className="inline-block bg-[#0f2b66] text-white text-xs font-semibold px-2.5 py-1 rounded-md">
                    {displayPeriod}
                  </span>
                  {project.reference && (
                    <span className="text-[11px] font-mono text-slate-500">
                      {project.reference}
                    </span>
                  )}
                </div>
              )}

              <div
                className={`p-5 flex-1 flex flex-col ${
                  isFeatured ? "sm:p-7 lg:p-8" : ""
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-xs font-medium mb-3">
                  <span className="text-orange-600 uppercase tracking-wide">
                    {project.category}
                  </span>
                  <span className="text-slate-400 text-right">
                    {project.role}
                  </span>
                </div>
                <h3
                  className={`font-bold text-[#0f2b66] mb-2 ${
                    isFeatured ? "text-xl sm:text-2xl" : "text-lg"
                  }`}
                >
                  {project.title}
                </h3>
                {project.client && (
                  <p className="text-xs font-medium text-slate-500 mb-3">
                    {project.client}
                  </p>
                )}
                <p
                  className={`text-sm text-slate-600 leading-relaxed mb-5 ${
                    isFeatured ? "sm:text-base" : ""
                  }`}
                >
                  {project.summary}
                </p>

                {visibleImages.length > 1 && (
                  <div
                    className={`grid ${
                      isFeatured ? "grid-cols-4" : "grid-cols-3"
                    } gap-2 mb-4`}
                  >
                    {visibleImages.map((img, idx) => (
                      <button
                        key={img.src}
                        type="button"
                        onClick={() => openProject(project, idx)}
                        className="relative aspect-[4/3] rounded-md overflow-hidden border border-slate-200 hover:border-[#0f2b66] transition cursor-pointer bg-slate-100"
                        aria-label={`Open photo ${idx + 1} of ${project.title}`}
                      >
                        <img
                          src={img.src}
                          alt={img.alt}
                          className="w-full h-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                )}

                {isFeatured && images.length > visibleImages.length && (
                  <button
                    type="button"
                    onClick={() => openProject(project, visibleImages.length)}
                    className="self-start text-xs font-semibold text-[#0f2b66] hover:text-orange-600 transition mb-5"
                  >
                    View all {images.length} project photos
                  </button>
                )}

                <div className="mt-auto flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[11px] font-medium text-slate-600 bg-slate-100 border border-slate-200 px-2 py-0.5 rounded-md"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Lightbox modal */}
      {activeProject && currentSlide && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-sm p-4 sm:p-8 flex items-center justify-center"
          role="dialog"
          aria-modal="true"
          aria-label={activeProject.title}
          onClick={closeLightbox}
        >
          <div
            className="max-w-4xl w-full bg-white rounded-xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative bg-slate-950 flex items-center justify-center">
              <img
                src={currentSlide.src}
                alt={currentSlide.alt || activeProject.title}
                className="w-full max-h-[68vh] object-contain"
              />

              {activeImages.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={showPrev}
                    aria-label="Previous photo"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-slate-900/75 hover:bg-slate-900 text-white font-bold text-lg flex items-center justify-center transition cursor-pointer"
                  >
                    ‹
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Next photo"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-slate-900/75 hover:bg-slate-900 text-white font-bold text-lg flex items-center justify-center transition cursor-pointer"
                  >
                    ›
                  </button>
                  <span className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-slate-900/75 text-white text-xs font-medium px-2.5 py-1 rounded-full">
                    {activeIndex + 1} / {activeImages.length}
                  </span>
                </>
              )}
            </div>

            <div className="p-4 sm:p-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold text-orange-600 uppercase tracking-wide">
                    {activeProject.periodLabel || activeProject.year} •{" "}
                    {activeProject.category}
                  </p>
                  <h4 className="font-bold text-[#0f2b66] mt-0.5">
                    {activeProject.title}
                  </h4>
                  <p className="text-sm text-slate-600 mt-1">
                    {currentSlide.caption || activeProject.summary}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={closeLightbox}
                  className="shrink-0 text-sm font-medium text-slate-600 hover:text-[#0f2b66] border border-slate-300 rounded-lg px-3 py-1.5 cursor-pointer"
                >
                  Close
                </button>
              </div>

              {activeImages.length > 1 && (
                <div className="mt-4 flex gap-2 overflow-x-auto pb-1">
                  {activeImages.map((img, idx) => (
                    <button
                      key={img.src}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      className={`shrink-0 w-16 h-12 rounded-md overflow-hidden border-2 transition cursor-pointer ${
                        idx === activeIndex
                          ? "border-[#f97316]"
                          : "border-transparent opacity-65 hover:opacity-100"
                      }`}
                      aria-label={`Select photo ${idx + 1}`}
                    >
                      <img
                        src={img.src}
                        alt={img.alt}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
