// portfolio/components/sections/ProjectsSection.tsx

// ده Server Component (مفيش "use client")
import { defineQuery } from "next-sanity";
import { sanityFetch } from "@/sanity/lib/live";
import ExpandableProjectsCards from "./ExpandableProjectsCards";

const PROJECTS_QUERY = defineQuery(`
  *[_type == "project"] | order(order asc) {
    title,
    slug,
    tagline,
    coverImage,
    technologies[]->{
      name,
      color
    },
    category,
    liveDemo,
    githubUrl
  }
`);

export default async function ProjectsSection() {
  const { data: projects } = await sanityFetch({ query: PROJECTS_QUERY });

  if (!projects || projects.length === 0) {
    return (
      <section id="projects" className="py-20 px-6">
        <div className="text-center">No projects found</div>
      </section>
    );
  }

  return <ExpandableProjectsCards projects={projects} />;
}