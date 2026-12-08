import { ProjectCard } from '@/components/ui/ProjectCard';
import { Reveal } from '@/components/ui/Reveal';
import { Accent, SectionHeading } from '@/components/ui/SectionHeading';
import { projects } from '@/data/projects';

export function Projects() {
  return (
    <section id="work" aria-labelledby="work-title" className="bg-charcoal py-28 text-ivory lg:py-44">
      <div className="container-page">
        <SectionHeading
          tone="dark"
          index="02"
          eyebrow="Selected work"
          id="work-title"
          title={
            <>
              Products I’ve built <Accent>and shipped.</Accent>
            </>
          }
          description="Shopify apps, multi-tenant SaaS platforms and commerce tooling — built across the full stack."
        />

        <ul>
          {projects.map((project, i) => (
            <Reveal as="li" key={project.slug} className="border-t border-ivory/15 py-14 lg:py-24">
              <ProjectCard project={project} index={i} total={projects.length} />
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
