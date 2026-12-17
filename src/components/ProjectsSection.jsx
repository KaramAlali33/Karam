import React, { useState, useEffect } from 'react';
import { motion as Motion, AnimatePresence } from 'framer-motion';
import {
  Github,
  ExternalLink,
  ChevronLeft,
  ChevronRight,
  X,
  Maximize2,
} from 'lucide-react';
import SectionHeader from './SectionHeader';
import ScrollSection from './ScrollSection';

const ProjectLinks = ({ github, liveUrl, name }) => (
  <div className="flex flex-wrap items-center gap-3">
    <a
      href={github}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`View ${name} source code on GitHub`}
      className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold bg-[#252525] text-[#F5F1EB] hover:bg-[#3a3734] transition-colors"
    >
      <Github className="w-3.5 h-3.5" />
      <span>GitHub</span>
    </a>
    {liveUrl && (
      <a
        href={liveUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Open ${name} live demo`}
        className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold border border-[#DED5CA] bg-[#F5F1EB] text-[#252525] hover:border-[#BFA990] transition-colors"
      >
        <ExternalLink className="w-3.5 h-3.5" />
        <span>Live Demo</span>
      </a>
    )}
  </div>
);

const FeaturedProjectCard = ({ project, onOpenLightbox }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const images = project.images || [];
  const total = images.length;
  const prev = () => setActiveIndex((i) => (i - 1 + total) % total);
  const next = () => setActiveIndex((i) => (i + 1) % total);

  const isMobile = project.showcaseType === 'mobile';

  return (
    <Motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="bg-white border border-[#DED5CA] rounded-2xl overflow-hidden shadow-[0_6px_28px_rgba(37,37,37,0.04)] hover:border-[#BFA990] transition-colors duration-300"
    >
      <div className="grid lg:grid-cols-12">
        {/* Info column */}
        <div className="lg:col-span-6 p-7 sm:p-9 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-4 mb-6">
              {project.logo && (
                <div className="w-14 h-14 rounded-xl bg-[#F5F1EB] border border-[#DED5CA] p-2 flex items-center justify-center shrink-0 overflow-hidden">
                  <img
                    src={project.logo}
                    alt={`${project.name} logo`}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-contain"
                  />
                </div>
              )}
              <div className="min-w-0">
                <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#77716B]">
                  {project.category}
                </span>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#252525]">
                  {project.name}
                </h3>
                <p className="text-xs font-medium text-[#77716B] mt-0.5">{project.subtitle}</p>
              </div>
            </div>

            <p className="text-sm sm:text-base text-[#77716B] leading-relaxed mb-5">
              {project.description}
            </p>

            <ul className="space-y-2 mb-6">
              {project.highlights.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm text-[#252525]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#BFA990] mt-2 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-2 mb-7">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="px-2.5 py-1 rounded-md text-xs font-medium bg-[#F5F1EB] border border-[#DED5CA] text-[#252525]"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          <ProjectLinks github={project.github} liveUrl={project.liveUrl} name={project.name} />
        </div>

        {/* Visual showcase column */}
        <div className="lg:col-span-6 bg-[#F5F1EB] border-t lg:border-t-0 lg:border-l border-[#DED5CA] p-6 sm:p-8 flex flex-col items-center justify-center">
          {isMobile ? (
            <div className="relative flex flex-col items-center w-full">
              <div className="relative w-[205px] sm:w-[225px] h-[410px] sm:h-[445px] flex items-center justify-center group">
                <img
                  src={images[activeIndex]}
                  alt={`${project.name} screen ${activeIndex + 1}`}
                  loading="lazy"
                  decoding="async"
                  onClick={() =>
                    onOpenLightbox({
                      src: images[activeIndex],
                      alt: `${project.name} screen ${activeIndex + 1}`,
                    })
                  }
                  className="w-full h-full object-contain cursor-zoom-in drop-shadow-[0_14px_28px_rgba(37,37,37,0.16)]"
                />
                <button
                  type="button"
                  onClick={() =>
                    onOpenLightbox({
                      src: images[activeIndex],
                      alt: `${project.name} screen ${activeIndex + 1}`,
                    })
                  }
                  aria-label={`Expand ${project.name} screenshot`}
                  className="absolute bottom-2 right-2 p-2 rounded-lg bg-[#252525]/85 text-[#F5F1EB] opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity"
                >
                  <Maximize2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ) : (
            <div className="w-full max-w-lg">
              <div className="rounded-xl border border-[#DED5CA] bg-white overflow-hidden shadow-md group relative">
                <div className="h-8 px-3.5 bg-[#E8DCCB]/70 border-b border-[#DED5CA] flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#BFA990]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#DED5CA]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#DED5CA]" />
                  </div>
                  <span className="text-[11px] font-medium text-[#77716B]">
                    {project.name} · Preview {activeIndex + 1}/{total}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      onOpenLightbox({
                        src: images[activeIndex],
                        alt: `${project.name} screenshot ${activeIndex + 1}`,
                      })
                    }
                    aria-label={`Expand ${project.name} screenshot`}
                    className="text-[#77716B] hover:text-[#252525] transition-colors"
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                  </button>
                </div>
                <div className="aspect-[16/10] bg-[#252525] flex items-center justify-center overflow-hidden">
                  <img
                    src={images[activeIndex]}
                    alt={`${project.name} screenshot ${activeIndex + 1}`}
                    loading="lazy"
                    decoding="async"
                    onClick={() =>
                      onOpenLightbox({
                        src: images[activeIndex],
                        alt: `${project.name} screenshot ${activeIndex + 1}`,
                      })
                    }
                    className="w-full h-full object-contain cursor-zoom-in"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Gallery controls */}
          <div className="flex items-center gap-4 mt-5">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous screenshot"
              className="p-2 rounded-lg border border-[#DED5CA] bg-white text-[#252525] hover:border-[#BFA990] transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-1.5">
              {images.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`View screenshot ${idx + 1}`}
                  className={`h-2 rounded-full transition-all duration-200 ${
                    activeIndex === idx ? 'w-5 bg-[#252525]' : 'w-2 bg-[#DED5CA] hover:bg-[#BFA990]'
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={next}
              aria-label="Next screenshot"
              className="p-2 rounded-lg border border-[#DED5CA] bg-white text-[#252525] hover:border-[#BFA990] transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </Motion.article>
  );
};

const ProjectsSection = ({ projects }) => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [lightbox, setLightbox] = useState(null);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setLightbox(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const categories = ['All', 'Mobile & AI', 'Full-Stack ERP', 'Backend & Database', 'Mobile', 'AI & ML', 'Desktop'];

  const filtered =
    selectedCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  const featured = filtered.filter((p) => p.featured);
  const regular = filtered.filter((p) => !p.featured);

  return (
    <section id="projects" className="py-14 md:py-24 px-5 sm:px-6 bg-[#F5F1EB] border-y border-[#DED5CA] overflow-x-clip">
      <ScrollSection className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
          <SectionHeader
            index="04"
            eyebrow="Selected Work"
            title="Featured Projects"
            subtitle="A selection of full-stack platforms, mobile applications, backend APIs, and machine learning solutions."
          />

          <div className="flex flex-wrap gap-2 md:mb-14">
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                    active
                      ? 'bg-[#252525] border-[#252525] text-[#F5F1EB]'
                      : 'bg-white border-[#DED5CA] text-[#77716B] hover:text-[#252525] hover:border-[#BFA990]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Featured flagship cards */}
        {featured.length > 0 && (
          <div className="space-y-8 mb-10">
            {featured.map((project) => (
              <FeaturedProjectCard
                key={project.id}
                project={project}
                onOpenLightbox={setLightbox}
              />
            ))}
          </div>
        )}

        {/* Standard project grid */}
        {regular.length > 0 && (
          <div className="grid md:grid-cols-2 gap-6">
            {regular.map((project, idx) => (
              <Motion.article
                key={project.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="group bg-white border border-[#DED5CA] rounded-2xl overflow-hidden flex flex-col justify-between hover:-translate-y-1 hover:border-[#BFA990] hover:shadow-[0_12px_30px_rgba(37,37,37,0.06)] transition-all duration-300"
              >
                <div>
                  {/* Thumbnail */}
                  <div className="relative h-48 bg-[#E8DCCB]/40 border-b border-[#DED5CA] overflow-hidden">
                    <img
                      src={project.image}
                      alt={`${project.name} screenshot`}
                      loading="lazy"
                      decoding="async"
                      onClick={() =>
                        setLightbox({
                          src: project.image,
                          alt: `${project.name} screenshot`,
                        })
                      }
                      className="w-full h-full object-cover cursor-zoom-in group-hover:scale-[1.03] transition-transform duration-500"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setLightbox({
                          src: project.image,
                          alt: `${project.name} screenshot`,
                        })
                      }
                      aria-label={`View ${project.name} screenshot full size`}
                      className="absolute bottom-3 right-3 p-2 rounded-lg bg-[#252525]/80 text-[#F5F1EB] opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity"
                    >
                      <Maximize2 className="w-3.5 h-3.5" />
                    </button>
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md text-[11px] font-semibold bg-white/95 border border-[#DED5CA] text-[#252525]">
                      {project.category}
                    </span>
                  </div>

                  {/* Body */}
                  <div className="p-6">
                    <h3 className="font-display text-xl font-bold text-[#252525]">
                      {project.name}
                    </h3>
                    <p className="text-xs font-medium text-[#77716B] mt-0.5 mb-3">
                      {project.subtitle}
                    </p>
                    <p className="text-sm text-[#77716B] leading-relaxed mb-4">
                      {project.description}
                    </p>
                  </div>
                </div>

                {/* Tech & Links footer */}
                <div className="px-6 pb-6 pt-2 border-t border-[#F5F1EB]">
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="px-2.5 py-1 rounded-md text-[11px] font-medium bg-[#F5F1EB] border border-[#DED5CA] text-[#252525]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <ProjectLinks
                    github={project.github}
                    liveUrl={project.liveUrl}
                    name={project.name}
                  />
                </div>
              </Motion.article>
            ))}
          </div>
        )}
      </ScrollSection>

      {/* Lightbox modal */}
      <AnimatePresence>
        {lightbox && (
          <Motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            className="fixed inset-0 z-[70] bg-[#252525]/85 backdrop-blur-sm p-4 sm:p-8 flex items-center justify-center"
            role="dialog"
            aria-modal="true"
            aria-label={lightbox.alt}
          >
            <div
              className="relative max-w-4xl w-full max-h-[90vh] flex flex-col items-center"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setLightbox(null)}
                aria-label="Close screenshot preview"
                className="self-end mb-3 p-2 rounded-lg bg-[#F5F1EB] text-[#252525] hover:bg-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
              <img
                src={lightbox.src}
                alt={lightbox.alt}
                className="max-h-[80vh] w-auto rounded-xl border border-[#DED5CA] bg-white shadow-2xl object-contain"
              />
            </div>
          </Motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default ProjectsSection;
