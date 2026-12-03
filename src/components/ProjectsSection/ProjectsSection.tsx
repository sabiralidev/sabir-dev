import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ExternalLink, Github, ArrowUpRight } from 'lucide-react';
import { MagneticLink, SectionHeading, TiltCard } from '../Common/UI';
import { PROJECTS } from '../../../data';
import { useReducedMotion } from '../../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

export const ProjectsSection: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const projectListRef = useRef<HTMLDivElement>(null);

  const projectImages = [
    '/ecom.webp',
    '/AIworldTech.webp',
  ];

  useEffect(() => {
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      if (headingRef.current) {
        gsap.fromTo(
          headingRef.current,
          {
            z: -160,
            rotateX: 12,
            rotateY: -5,
            scale: 0.96,
            autoAlpha: 1,
            transformPerspective: 1300,
          },
          {
            z: 0,
            rotateX: 0,
            rotateY: 0,
            scale: 1,
            autoAlpha: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: headingRef.current,
              start: 'top 88%',
              end: 'top 38%',
              scrub: 0.7,
            },
          }
        );
      }

      const items = projectListRef.current?.children;
      if (items) {
        Array.from(items).forEach((item, index) => {
          const projectDepth = item.querySelector('.project-depth');
          if (!projectDepth) return;
          const rotation = window.matchMedia('(min-width: 1024px)').matches ? 18 : 8;
          gsap.fromTo(
            projectDepth,
            {
              xPercent: index % 2 === 0 ? -6 : 6,
              z: -320,
              autoAlpha: 1,
              rotateX: 9,
              rotateY: index % 2 === 0 ? rotation : -rotation,
              scale: 0.82,
              transformPerspective: 1400,
              transformOrigin: 'center center',
            },
            {
              xPercent: 0,
              z: 0,
              autoAlpha: 1,
              rotateX: 0,
              rotateY: 0,
              scale: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: item,
                start: 'top 88%',
                end: 'top 38%',
                scrub: 0.65,
              },
            }
          );
        });
      }

    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#050505] px-5 py-24 sm:px-8 sm:py-28 lg:px-16 lg:py-36 xl:px-20"
    >
      <div className="relative z-10 mx-auto max-w-screen-xl">
        <div ref={headingRef} className="mb-12 flex w-full flex-col items-center gap-8 text-center lg:mb-16">
          <SectionHeading
            number="04"
            category="Selected Projects"
            title={<>Selected <span className="font-light text-zinc-500">work.</span></>}
            subtitle="Deep architectural analysis of production systems, solving concurrency, transaction resilience, and data consistency."
            className="mb-0 text-center lg:mb-0 [&>div:first-child]:justify-center [&_h2]:mx-auto [&_h2]:max-w-none [&_p]:mx-auto [&_p]:max-w-none"
          />

        </div>

        <div ref={projectListRef} className="mt-10 space-y-16 [perspective:1200px] lg:mt-12 lg:space-y-24">
          {PROJECTS.map((project, idx) => (
            <TiltCard
              key={project.id}
              className="group !overflow-visible !rounded-none !border-x-0 !border-y-white/[0.1] !bg-transparent !py-6 !shadow-none sm:!py-8"
              glow={false}
            >
              <div className="project-depth grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
                <div className={`lg:col-span-6 ${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <div className="project-preview relative aspect-[16/10] overflow-hidden border border-white/10 bg-[#101010] transition-colors duration-500 group-hover:border-white/25">
                    <div className="project-image-depth absolute inset-0">
                      <img
                        src={projectImages[idx] || projectImages[0]}
                        alt={idx === 0
                          ? 'Enterprise E-Commerce Hub MERN application interface'
                          : 'AI World Tech Platform investment dashboard interface'}
                        className="h-full w-full object-contain"
                        loading="lazy"
                        decoding="async"
                        width={idx === 0 ? 1500 : 1892}
                        height={idx === 0 ? 733 : 867}
                      />
                    </div>

                    <div className="absolute bottom-6 right-6 flex items-center gap-3">
                      {project.links?.github && (
                        <MagneticLink
                          href={project.links.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`GitHub repo for ${project.title}`}
                          className="flex h-11 w-11 items-center justify-center border border-white/25 bg-black/80 text-white transition-colors duration-300 hover:border-white hover:bg-white hover:text-black"
                        >
                          <Github size={18} />
                        </MagneticLink>
                      )}
                      {project.links?.live && (
                        <MagneticLink
                          href={project.links.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Live site for ${project.title}`}
                          className="inline-flex min-h-11 items-center gap-2 bg-[#e5e5e5] px-4 py-3 text-[10px] font-bold uppercase tracking-[0.12em] text-black transition-colors duration-300 hover:bg-white"
                        >
                          <span>Live Site</span>
                          <ExternalLink size={14} />
                        </MagneticLink>
                      )}
                    </div>
                  </div>
                </div>

                <div className={`space-y-6 lg:col-span-6 lg:space-y-7 ${idx % 2 === 1 ? 'lg:order-1' : ''}`}>
                  <div className="flex items-center gap-2">
                    <span className="mono text-[10px] font-medium text-[#d71920]">
                      CASE_0{idx + 1}
                    </span>
                    <span className="mono text-[9px] uppercase tracking-[0.16em] text-zinc-400">
                      Full-Stack Architecture
                    </span>
                  </div>

                  <h3 className="text-2xl font-medium leading-tight tracking-[-0.05em] text-[#e5e5e5] sm:text-3xl lg:text-4xl">
                    {project.title}
                  </h3>
                  <Link
                    to={`/projects/${project.id === 'proj1' ? 'enterprise-e-commerce-hub' : 'ai-world-tech-platform'}`}
                    className="inline-flex items-center gap-2 border-b border-white/20 pb-2 text-[10px] font-bold uppercase tracking-[0.14em] text-zinc-300 transition-colors hover:border-white hover:text-white"
                  >
                    Read project case study
                    <ArrowUpRight size={14} />
                  </Link>

                  <div className="grid grid-cols-1 gap-5 border-t border-white/[0.08] pt-5 sm:grid-cols-2 sm:gap-6">
                    <div className="space-y-2">
                      <span className="mono block text-[9px] font-medium uppercase tracking-[0.15em] text-zinc-500">
                        Problem Scenario
                      </span>
                      <p className="mt-2 text-sm font-light leading-relaxed text-zinc-400">
                        {project.problem}
                      </p>
                    </div>

                    <div className="space-y-2">
                      <span className="mono block text-[9px] font-medium uppercase tracking-[0.15em] text-zinc-500">
                        Engineering Solution
                      </span>
                      <p className="mt-2 text-sm font-light leading-relaxed text-zinc-400">
                        {project.solution}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-2 border-l border-white/15 pl-4">
                    <span className="mono block text-[9px] uppercase tracking-[0.14em] text-zinc-500">
                      Architecture & challenges
                    </span>
                    <p className="text-xs font-light leading-relaxed text-zinc-300 sm:text-sm">
                      Architecture: {project.architecture} Challenges: {project.challenges}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-x-4 gap-y-2 pt-1">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="mono border-b border-white/10 pb-1 text-[10px] text-zinc-400"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </TiltCard>
          ))}
        </div>
        <div className="mt-10 flex justify-center lg:mt-12">
          <a
            href="https://github.com/sabiralidev"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2 border-b border-white/20 pb-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-zinc-300 transition-colors hover:border-[#d71920] hover:text-white"
          >
            <Github size={16} />
            <span>View More Projects on GitHub</span>
            <ArrowUpRight size={14} />
          </a>
        </div>
      </div>
    </section>
  );
};
