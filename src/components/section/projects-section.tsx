import BlurFade from "@/components/magicui/blur-fade";
import { ProjectCard } from "@/components/project-card";
import { SectionHeader } from "@/components/section/section-header";
import { DATA } from "@/data/resume";

export default function ProjectsSection({ delay }: { delay: number }) {
  return (
    <div className="flex min-h-0 flex-col gap-10">
      <BlurFade delay={delay}>
        <SectionHeader label="Selected Work" title="Projects">
          I started with control on microcontrollers and moved on to robot learning. Here are the projects along the
          way.
        </SectionHeader>
      </BlurFade>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {DATA.projects.map((project, index) => (
          <BlurFade key={project.title} delay={delay + 0.04 + index * 0.05} className="h-full">
            <ProjectCard project={project} />
          </BlurFade>
        ))}
      </div>
    </div>
  );
}
