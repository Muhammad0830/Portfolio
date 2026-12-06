"use client";

import { Project } from "@/types/types";
import { ArrowUpRight, Github } from "lucide-react";

const ProjectCard = ({ project }: { project: Project }) => {
  return (
    <article className="group flex min-h-[260px] flex-col rounded-[22px] border border-border bg-card p-5 transition duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/5">
      <div className="mb-5 flex items-start justify-end">
        <span className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground">
          {project.createdAt}
        </span>
      </div>

      <h3 className="text-xl font-semibold tracking-tight">{project.title}</h3>
      <p className="mt-3 flex-1 text-sm leading-6 text-muted-foreground">
        {project.description}
      </p>

      <div className="mt-5 flex flex-wrap gap-2">
        {project.categories.slice(0, 4).map((category) => (
          <span
            key={category}
            className="rounded-md bg-primary/[0.07] px-2.5 py-1 text-xs font-medium text-primary"
          >
            {category}
          </span>
        ))}
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-border pt-4">
        <a
          href={project.codeLink}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground"
        >
          <Github className="h-4 w-4" /> GitHub
        </a>
        {project.link !== "#" && (
          <a
            href={project.link}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 text-sm font-semibold text-primary"
          >
            View project <ArrowUpRight className="h-4 w-4" />
          </a>
        )}
      </div>
    </article>
  );
};

export default ProjectCard;
