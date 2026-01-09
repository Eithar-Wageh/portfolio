"use client";
import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { urlFor } from "@/sanity/lib/image";
import { Button } from "@/components/ui/button";

export default function ExpandableProjectsCards({ projects }: { projects: any[] }) {
  const [active, setActive] = useState<any | null>(null);
  const ref = useRef<HTMLDivElement>(null);
  const id = useId();

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setActive(null);
      }
    }

    if (active) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [active]);

  // Close on outside click
  useEffect(() => {
    if (!active || !ref.current) return;

    function handleClickOutside(event: MouseEvent) {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        setActive(null);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [active]);

  return (
    <>
      <section id="projects" className="py-20 px-6 bg-muted/30">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
              Featured Projects
            </h2>
            <p className="text-xl text-muted-foreground">
              Click on a project or "View Details" to explore
            </p>
          </div>

          <ul className="max-w-5xl mx-auto w-full grid grid-cols-1 gap-8">
            {projects.map((project) => (
              <motion.div
                layoutId={`card-${project.title}-${id}`}
                key={project.title}
                onClick={() => setActive(project)}
                className="p-6 md:p-8 flex flex-col md:flex-row justify-between items-center hover:bg-muted/50 dark:hover:bg-neutral-800 rounded-2xl cursor-pointer transition-colors duration-300 border border-border/60"
              >
                <div className="flex gap-6 flex-col md:flex-row items-center">
                  {project.coverImage && (
                    <motion.div layoutId={`image-${project.title}-${id}`}>
                      <Image
                        src={urlFor(project.coverImage).width(450).height(210).url()}
                        alt={project.title}
                        width={450}
                        height={210}
                        className="h-full w-full md:h-[70%] md:w-[70%] rounded-lg object-cover object-top shadow-md"
                      />
                    </motion.div>
                  )}

                  <div className="text-center md:text-left">
                    <motion.span className="text-xs uppercase tracking-wider text-muted-foreground">
                      {project.category || "Web"}
                    </motion.span>
                    <motion.h3
                      layoutId={`title-${project.title}-${id}`}
                      className="text-2xl md:text-3xl font-bold text-foreground mt-2 mr-4"
                    >
                      {project.title}
                    </motion.h3>
                  </div>
                </div>

                <motion.div layoutId={`button-${project.title}-${id}`}>
                  <Button
                    size="lg"
                    className="mt-6 md:mt-0 px-8 py-6 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold rounded-xl shadow-md hover:shadow-xl hover:scale-110 transition-all duration-300"
                  >
                    View Details →
                  </Button>
                </motion.div>
              </motion.div>
            ))}
          </ul>
        </div>
      </section>

      <AnimatePresence mode="wait">
        {active && (
          <>
            {/* Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 z-50"
              onClick={() => setActive(null)}
            />

            {/* Modal Container */}
            <div className="fixed inset-0 flex items-center justify-center z-50 p-6 overflow-y-auto">
              <motion.button
                onClick={() => setActive(null)}
                className="absolute top-6 right-6 lg:hidden bg-background/90 hover:bg-background rounded-full p-3 shadow-2xl backdrop-blur-md border border-border transition-all"
              >
                <CloseIcon />
              </motion.button>

              {/* Modal Card */}
              <motion.div
                layoutId={`card-${active.title}-${id}`}
                ref={ref}
                key={active.title} // مهم جدًا لحل مشكلة إعادة الفتح
                className="w-full max-w-[800px] max-h-[90vh] flex flex-col bg-card dark:bg-neutral-900 sm:rounded-3xl overflow-hidden shadow-2xl my-8"
              >
                {/* Cover Image */}
                {active.coverImage && (
                  <motion.div layoutId={`image-${active.title}-${id}`}>
                    <Image
                      src={urlFor(active.coverImage).width(800).height(400).url()}
                      alt={active.title}
                      width={800}
                      height={400}
                      className="w-full h-auto object-cover object-top"
                    />
                  </motion.div>
                )}

                {/* Scrollable Content */}
                <div className="p-8 md:p-12 flex flex-col gap-8 overflow-y-auto">
                  <div className="flex flex-col md:flex-row justify-between items-start gap-8">
                    <div>
                      <span className="inline-block px-5 py-2 text-sm font-medium bg-primary/10 text-primary rounded-full mb-4">
                        {active.category || "Web"}
                      </span>
                      <motion.h3
                        layoutId={`title-${active.title}-${id}`}
                        className="text-4xl md:text-5xl font-bold text-foreground"
                      >
                        {active.title}
                      </motion.h3>
                      {active.tagline && (
                        <p className="text-lg md:text-xl text-muted-foreground mt-4 leading-relaxed">
                          {active.tagline}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Technologies */}
                  {active.technologies && active.technologies.length > 0 && (
                    <div>
                      <h4 className="text-xl font-semibold mb-4 text-foreground">
                        Technologies Used
                      </h4>
                      <div className="flex flex-wrap gap-3">
                        {active.technologies.map((tech: any) => (
                          <span
                            key={tech.name}
                            className="px-5 py-3 bg-primary/10 rounded-full text-sm font-medium text-primary border border-primary/20"
                            style={
                              tech.color
                                ? {
                                    backgroundColor: `${tech.color}5`,
                                    color: tech.color,
                                    borderColor: `${tech.color}40`,
                                  }
                                : {}
                            }
                          >
                            {tech.name}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Action Buttons */}
                  <div className="flex flex-col sm:flex-row gap-6 mt-auto">
                    {active.liveDemo && (
                      <Link
                        href={active.liveDemo}
                        target="_blank"
                        className="flex-1 px-8 py-5 bg-primary text-primary-foreground text-lg font-semibold rounded-xl hover:bg-primary/90 transition-all shadow-lg hover:shadow-xl hover:scale-105 text-center"
                      >
                        Live Demo
                      </Link>
                    )}
                    {active.githubUrl && (
                      <Link
                        href={active.githubUrl}
                        target="_blank"
                        className="flex-1 px-8 py-5 border-2 border-foreground text-foreground text-lg font-semibold rounded-xl hover:bg-foreground hover:text-background transition-all shadow-lg hover:shadow-xl hover:scale-105 text-center"
                      >
                        GitHub Repository
                      </Link>
                    )}
                  </div>
                </div>
              </motion.div>
            </div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

const CloseIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="h-6 w-6"
  >
    <path d="M18 6l-12 12" />
    <path d="M6 6l12 12" />
  </svg>
);