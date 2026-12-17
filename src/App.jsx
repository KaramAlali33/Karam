import React, { useState, useEffect } from 'react';
import { motion as Motion, MotionConfig } from 'framer-motion';
import {
  Github,
  Linkedin,
  Mail,
  Phone,
  MapPin,
  ArrowUpRight,
  Code2,
  Layout,
  Server,
  Smartphone,
  Database,
  Wrench,
  Award,
  GraduationCap,
  Briefcase,
} from 'lucide-react';
import './App.css';
import Navbar from './components/Navbar';
import SectionHeader from './components/SectionHeader';
import ScrollSection from './components/ScrollSection';
import ProjectsSection from './components/ProjectsSection';
import {
  profile,
  navLinks,
  skillCategories,
  experiences,
  projects,
  education,
  certifications,
} from './data/portfolioData';

const skillIcons = {
  languages: Code2,
  frontend: Layout,
  backend: Server,
  mobile: Smartphone,
  databases: Database,
  tools: Wrench,
};

const fadeInUp = {
  hidden: { opacity: 0, y: 18 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] },
  }),
};

const Portfolio = () => {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const sectionIds = ['home', 'about', 'skills', 'experience', 'projects', 'education', 'contact'];

    const handleScroll = () => {
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24) {
        setActiveSection('contact');
        return;
      }

      const scrollPosition = window.scrollY + 140;
      for (let i = sectionIds.length - 1; i >= 0; i -= 1) {
        const el = document.getElementById(sectionIds[i]);
        if (el && el.offsetTop <= scrollPosition) {
          setActiveSection(sectionIds[i]);
          break;
        }
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#E8DCCB] text-[#252525] antialiased overflow-x-clip">
        <Navbar activeSection={activeSection} />

        {/* ═══════ HERO SECTION ═══════ */}
        <section id="home" className="pt-24 pb-14 sm:pt-28 sm:pb-16 md:pt-36 md:pb-24 px-5 sm:px-6 bg-[#E8DCCB] overflow-x-clip">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              <Motion.div
                initial="hidden"
                animate="visible"
                variants={fadeInUp}
                custom={0}
                className="lg:col-span-7 text-center lg:text-left order-2 lg:order-1 min-w-0"
              >
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F5F1EB] border border-[#DED5CA] text-xs font-medium text-[#77716B] mb-4 md:mb-6">
                  <MapPin className="w-3.5 h-3.5 text-[#252525]" />
                  <span>{profile.location} · Open to opportunities</span>
                </div>

                <h1 className="font-display text-[2rem] sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight text-[#252525] leading-[1.12] mb-3 md:mb-4">
                  Hi, I&apos;m {profile.name}.
                </h1>

                <p className="font-display text-base sm:text-xl font-semibold text-[#77716B] mb-4 md:mb-5">
                  {profile.title}
                </p>

                <p className="text-sm sm:text-lg text-[#77716B] leading-relaxed max-w-xl mx-auto lg:mx-0 mb-6 md:mb-8">
                  {profile.heroSummary}
                </p>

                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 sm:gap-4 mb-7 md:mb-9">
                  <a
                    href="#projects"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold bg-[#252525] text-[#F5F1EB] hover:bg-[#3a3734] transition-all duration-200 hover:-translate-y-0.5"
                  >
                    <span>View Projects</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold bg-[#F5F1EB] border border-[#DED5CA] text-[#252525] hover:border-[#BFA990] hover:bg-white transition-all duration-200 hover:-translate-y-0.5"
                  >
                    <span>Contact Me</span>
                  </a>
                </div>

                {/* Minimal social links */}
                <div className="flex items-center justify-center lg:justify-start gap-5 text-sm text-[#77716B]">
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 hover:text-[#252525] transition-colors"
                  >
                    <Github className="w-4 h-4" />
                    <span>GitHub</span>
                  </a>
                  <span className="text-[#DED5CA]">|</span>
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 hover:text-[#252525] transition-colors"
                  >
                    <Linkedin className="w-4 h-4" />
                    <span>LinkedIn</span>
                  </a>
                  <span className="text-[#DED5CA]">|</span>
                  <a
                    href={profile.emailHref}
                    className="inline-flex items-center gap-1.5 hover:text-[#252525] transition-colors"
                  >
                    <Mail className="w-4 h-4" />
                    <span>Email</span>
                  </a>
                </div>
              </Motion.div>

              {/* Profile Portrait — Editorial Arch with Offset Frame */}
              <Motion.div
                initial="hidden"
                animate="visible"
                variants={fadeInUp}
                custom={0.12}
                className="lg:col-span-5 flex justify-center lg:justify-end order-1 lg:order-2"
              >
                <div className="relative w-56 sm:w-72 lg:w-[300px] mr-3 sm:mr-0">
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 translate-x-2.5 translate-y-2.5 sm:translate-x-3 sm:translate-y-3 rounded-t-[10rem] rounded-b-2xl border border-[#BFA990] bg-[#DED5CA]/70"
                  />
                  <div className="relative h-72 sm:h-[360px] lg:h-[385px] rounded-t-[10rem] rounded-b-2xl overflow-hidden border border-[#DED5CA] bg-[#F5F1EB] p-2 shadow-[0_14px_38px_rgba(37,37,37,0.08)]">
                    <div className="w-full h-full rounded-t-[9.5rem] rounded-b-xl overflow-hidden bg-[#E8DCCB]">
                      <img
                        src={profile.photo}
                        alt={profile.fullName}
                        loading="eager"
                        className="w-full h-full object-cover object-[center_18%] scale-[1.08] contrast-[1.03] saturate-[0.95]"
                      />
                    </div>
                  </div>
                </div>
              </Motion.div>
            </div>
          </div>
        </section>

        {/* ═══════ ABOUT SECTION ═══════ */}
        <section id="about" className="py-14 md:py-20 px-5 sm:px-6 bg-[#F5F1EB] border-y border-[#DED5CA] overflow-x-clip">
          <ScrollSection className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-12 gap-6 lg:gap-12 items-start">
              <Motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.25 }}
                variants={fadeInUp}
                className="lg:col-span-4"
              >
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-xs font-medium tracking-[0.18em] uppercase text-[#77716B]">
                    01 / About
                  </span>
                  <span className="h-px w-10 bg-[#DED5CA]" />
                </div>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#252525]">
                  About Me
                </h2>
              </Motion.div>

              <Motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.25 }}
                variants={fadeInUp}
                custom={0.08}
                className="lg:col-span-8 space-y-4 text-base sm:text-lg text-[#77716B] leading-relaxed max-w-2xl"
              >
                {profile.aboutParagraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </Motion.div>
            </div>
          </ScrollSection>
        </section>

        {/* ═══════ SKILLS SECTION ═══════ */}
        <section id="skills" className="py-14 md:py-24 px-5 sm:px-6 bg-[#E8DCCB] overflow-x-clip">
          <ScrollSection className="max-w-6xl mx-auto">
            <SectionHeader
              index="02"
              eyebrow="Capabilities"
              title="Technical Skills"
              subtitle="Core languages, frameworks, databases, and engineering tools across full-stack, mobile, and AI workflows."
            />

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {skillCategories.map((category, idx) => {
                const Icon = skillIcons[category.id] || Code2;
                return (
                  <Motion.div
                    key={category.id}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.15 }}
                    variants={fadeInUp}
                    custom={idx * 0.04}
                    className="bg-white border border-[#DED5CA] rounded-2xl p-6 hover:border-[#BFA990] transition-colors duration-200"
                  >
                    <div className="flex items-center gap-3 mb-5">
                      <div className="w-10 h-10 rounded-xl bg-[#F5F1EB] border border-[#DED5CA] flex items-center justify-center text-[#252525]">
                        <Icon className="w-5 h-5" />
                      </div>
                      <h3 className="font-display text-base font-bold text-[#252525]">
                        {category.title}
                      </h3>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {category.items.map((skill) => (
                        <span
                          key={skill}
                          className="px-3 py-1.5 rounded-lg text-xs font-medium bg-[#F5F1EB] border border-[#DED5CA] text-[#252525]"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </Motion.div>
                );
              })}
            </div>
          </ScrollSection>
        </section>

        {/* ═══════ EXPERIENCE SECTION (DARK CONTRAST) ═══════ */}
        <section id="experience" className="py-14 md:py-24 px-5 sm:px-6 bg-[#252525] text-[#F5F1EB] overflow-x-clip">
          <ScrollSection className="max-w-6xl mx-auto">
            <SectionHeader
              index="03"
              eyebrow="Career & Training"
              title="Experience"
              subtitle="Hands-on industry training and consulting internship building enterprise and full-stack software."
              dark
            />

            <div className="relative space-y-8 before:hidden md:before:block before:absolute before:left-[19px] before:top-3 before:bottom-3 before:w-px before:bg-[#BFA990]/30">
              {experiences.map((exp, idx) => (
                <Motion.article
                  key={`${exp.company}-${exp.role}`}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.15 }}
                  variants={fadeInUp}
                  custom={idx * 0.08}
                  className="relative md:pl-14"
                >
                  {/* Timeline node */}
                  <div className="hidden md:flex absolute left-0 top-6 w-10 h-10 rounded-full bg-[#252525] border border-[#BFA990]/50 items-center justify-center text-[#BFA990]">
                    <Briefcase className="w-4 h-4" />
                  </div>

                  <div className="rounded-2xl border border-[#DED5CA]/15 bg-[#2d2c2a] p-6 sm:p-8 hover:border-[#BFA990]/50 transition-colors">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4">
                      <div>
                        <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#BFA990] mb-1">
                          {exp.type} · {exp.location}
                        </span>
                        <h3 className="font-display text-xl sm:text-2xl font-bold text-[#F5F1EB]">
                          {exp.role}
                        </h3>
                        <p className="text-sm font-medium text-[#DED5CA]/80 mt-0.5">
                          {exp.company}
                        </p>
                      </div>

                      <span className="self-start sm:self-center px-3.5 py-1.5 rounded-lg text-xs font-medium bg-[#252525] border border-[#DED5CA]/15 text-[#BFA990] shrink-0">
                        {exp.period}
                      </span>
                    </div>

                    <ul className="space-y-2.5 mb-5">
                      {exp.responsibilities.map((item, rIdx) => (
                        <li
                          key={rIdx}
                          className="flex items-start gap-3 text-sm sm:text-[15px] text-[#DED5CA]/85 leading-relaxed"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-[#BFA990] mt-2 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-2">
                      {exp.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-1 rounded-md text-xs font-medium bg-[#252525] border border-[#DED5CA]/15 text-[#F5F1EB]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </Motion.article>
              ))}
            </div>
          </ScrollSection>
        </section>

        {/* ═══════ PROJECTS SECTION ═══════ */}
        <ProjectsSection projects={projects} />

        {/* ═══════ EDUCATION & CERTIFICATIONS SECTION ═══════ */}
        <section id="education" className="py-14 md:py-24 px-5 sm:px-6 bg-[#E8DCCB] overflow-x-clip">
          <ScrollSection className="max-w-6xl mx-auto">
            <SectionHeader
              index="05"
              eyebrow="Academic Foundation"
              title="Education & Certifications"
            />

            {/* University Card */}
            <Motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={fadeInUp}
              className="bg-white border border-[#DED5CA] rounded-2xl p-7 sm:p-9 mb-8"
            >
              <div className="flex flex-col md:flex-row items-start gap-6">
                <div className="w-20 h-20 rounded-xl bg-[#F5F1EB] border border-[#DED5CA] p-2.5 flex items-center justify-center shrink-0 overflow-hidden">
                  <img
                    src={education.logo}
                    alt="Jordan University of Science and Technology Logo"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-contain"
                  />
                </div>

                <div className="flex-1 w-full">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-3">
                    <div>
                      <h3 className="font-display text-2xl font-bold text-[#252525]">
                        {education.degree}
                      </h3>
                      <p className="text-base font-medium text-[#77716B] mt-1">
                        {education.university} · {education.location}
                      </p>
                    </div>
                    <span className="self-start px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-[#F5F1EB] border border-[#DED5CA] text-[#252525] shrink-0">
                      {education.period}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-3 my-5">
                    <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#252525] text-[#F5F1EB] text-xs font-semibold">
                      <GraduationCap className="w-4 h-4 text-[#BFA990]" />
                      <span>GPA: {education.gpa}</span>
                    </div>
                    <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#F5F1EB] border border-[#DED5CA] text-[#252525] text-xs font-semibold">
                      <Award className="w-4 h-4 text-[#77716B]" />
                      <span>{education.rank}</span>
                    </div>
                  </div>

                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#77716B] mb-2.5">
                      Relevant Coursework
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {education.coursework.map((course) => (
                        <span
                          key={course}
                          className="px-3 py-1 rounded-md text-xs font-medium bg-[#F5F1EB] border border-[#DED5CA] text-[#252525]"
                        >
                          {course}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </Motion.div>

            {/* Certifications */}
            <div className="grid sm:grid-cols-2 gap-4">
              {certifications.map((cert, idx) => (
                <Motion.div
                  key={cert.title}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.2 }}
                  variants={fadeInUp}
                  custom={idx * 0.05}
                  className="bg-[#F5F1EB] border border-[#DED5CA] rounded-xl p-5 flex items-start justify-between gap-4 hover:bg-white hover:border-[#BFA990] transition-colors"
                >
                  <div>
                    <h4 className="font-display text-sm sm:text-base font-bold text-[#252525] leading-snug">
                      {cert.title}
                    </h4>
                    <p className="text-xs text-[#77716B] mt-1">{cert.issuer}</p>
                  </div>
                  <span className="px-2.5 py-1 rounded-md text-xs font-semibold bg-white border border-[#DED5CA] text-[#252525] shrink-0">
                    {cert.year}
                  </span>
                </Motion.div>
              ))}
            </div>
          </ScrollSection>
        </section>

        {/* ═══════ CONTACT & FOOTER ═══════ */}
        <footer id="contact" className="bg-[#252525] text-[#DED5CA] pt-12 pb-8 px-5 sm:px-6 border-t border-[#DED5CA]/10 overflow-x-clip">
          <div className="max-w-6xl mx-auto">
            <div className="grid sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-10 border-b border-[#DED5CA]/12">
              {/* Brand & Summary */}
              <div className="lg:col-span-5 space-y-3">
                <a href="#home" className="inline-flex items-center gap-1 group">
                  <img
                    src={profile.logo}
                    alt={`${profile.brand} logo`}
                    className="h-7 w-auto object-contain"
                  />
                  <span className="font-display text-base font-bold text-[#F5F1EB]">
                    {profile.brand}
                  </span>
                </a>
                <p className="text-sm text-[#DED5CA]/80 max-w-sm leading-relaxed">
                  {profile.title}
                </p>
                <p className="inline-flex items-center gap-1.5 text-xs text-[#BFA990]">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{profile.location}</span>
                </p>
              </div>

              {/* Navigation */}
              <div className="lg:col-span-3">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#BFA990] mb-4">
                  Navigation
                </p>
                <ul className="grid grid-cols-2 gap-y-2.5 gap-x-4 text-sm">
                  {navLinks.map((link) => (
                    <li key={link.id}>
                      <a
                        href={`#${link.id}`}
                        className="text-[#DED5CA]/80 hover:text-[#F5F1EB] transition-colors"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Direct Contact */}
              <div className="lg:col-span-4">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#BFA990] mb-4">
                  Contact
                </p>
                <div className="space-y-2.5 text-sm">
                  <a
                    href={profile.phoneHref}
                    className="flex items-center gap-2.5 text-[#F5F1EB] hover:text-[#BFA990] transition-colors"
                  >
                    <Phone className="w-4 h-4 text-[#BFA990] shrink-0" />
                    <span dir="ltr">{profile.phone}</span>
                  </a>
                  <a
                    href={profile.emailHref}
                    className="flex items-center gap-2.5 text-[#F5F1EB] hover:text-[#BFA990] transition-colors break-all"
                  >
                    <Mail className="w-4 h-4 text-[#BFA990] shrink-0" />
                    <span>{profile.email}</span>
                  </a>
                </div>

                <div className="flex items-center gap-2.5 mt-4">
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#DED5CA]/15 bg-[#2d2c2a] text-xs font-medium text-[#F5F1EB] hover:border-[#BFA990]/60 transition-colors"
                  >
                    <Github className="w-3.5 h-3.5 text-[#BFA990]" />
                    <span>GitHub</span>
                  </a>
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#DED5CA]/15 bg-[#2d2c2a] text-xs font-medium text-[#F5F1EB] hover:border-[#BFA990]/60 transition-colors"
                  >
                    <Linkedin className="w-3.5 h-3.5 text-[#BFA990]" />
                    <span>LinkedIn</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Bottom bar */}
            <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#BFA990]">
              <span>
                © {new Date().getFullYear()} {profile.fullName}. All rights reserved.
              </span>
              <a
                href="#home"
                className="inline-flex items-center gap-1 text-[#DED5CA] hover:text-[#F5F1EB] transition-colors"
              >
                <span>Back to top</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </footer>
      </div>
    </MotionConfig>
  );
};

export default Portfolio;
