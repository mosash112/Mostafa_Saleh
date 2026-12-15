"use client";

import * as React from "react";
import { Project, ProjectType } from "@/components/Project";

const FEATURED_COUNT = 3;

type Props = {
  fullStack: ProjectType[];
  flutter: ProjectType[];
};

export function ProjectsSection({ fullStack, flutter }: Props) {
  const tabs = [
    { id: "full-stack", label: "Full Stack", items: fullStack },
    { id: "flutter", label: "Flutter", items: flutter },
  ];
  const [active, setActive] = React.useState("full-stack");
  const current = tabs.find((t) => t.id === active) ?? tabs[0];
  const [showAll, setShowAll] = React.useState(false);
  const total = fullStack.length + flutter.length;
  // Featured: full-stack projects that have a live demo (the rest sit in "Show all").
  const featured = fullStack.filter((p) => p.link).slice(0, FEATURED_COUNT);
  const collapsed = !showAll && total > FEATURED_COUNT;
  const visible = collapsed ? featured : current.items;

  // Old links such as /work/flutter redirect to /#flutter: open that tab.
  React.useEffect(() => {
    const syncFromHash = () => {
      const id = window.location.hash.replace("#", "");
      if (id === "flutter" || id === "full-stack") {
        setActive(id);
        setShowAll(true);
        requestAnimationFrame(() =>
          document.getElementById("projects")?.scrollIntoView()
        );
      }
    };
    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, []);

  return (
    <section id="projects" className="w-full max-w-5xl mx-auto">
      <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary mb-2">
        {"// work"}
      </p>
      <h2 className="text-3xl md:text-4xl font-outfit font-extrabold tracking-tight">
        Projects
      </h2>
      <p className="text-lg text-foreground/70 mt-2 mb-6 max-w-2xl">
        {collapsed
          ? "A selection of my recent work, from full-stack web applications to mobile apps."
          : current.id === "full-stack"
          ? "Professional full-stack applications built using React (Next.js, Vite), Node.js (NestJS), and .NET."
          : "Mobile applications built using the Flutter framework."}
      </p>

      {!collapsed && (
      <div
        role="tablist"
        aria-label="Project categories"
        className="inline-flex gap-2 p-1 rounded-full border border-border/60 bg-card/50 mb-8"
      >
        {tabs.map((t) => {
          const selected = t.id === active;
          return (
            <button
              key={t.id}
              role="tab"
              type="button"
              id={`tab-${t.id}`}
              aria-selected={selected}
              aria-controls={`panel-${t.id}`}
              onClick={() => setActive(t.id)}
              className={`px-5 py-2 rounded-full text-sm font-bold transition-colors ${
                selected
                  ? "bg-primary text-primary-foreground"
                  : "text-foreground/70 hover:text-foreground"
              }`}
            >
              {t.label}
              <span className="ml-2 font-mono text-xs opacity-70">
                {String(t.items.length).padStart(2, "0")}
              </span>
            </button>
          );
        })}
      </div>
      )}

      <div role="tabpanel" id={`panel-${current.id}`} aria-labelledby={`tab-${current.id}`}>
        {visible.length === 0 ? (
          <p className="text-foreground/70">No projects to display.</p>
        ) : (
          visible.map((project, index) => (
            <Project
              key={`${collapsed ? "featured" : current.id}-${project.name}`}
              index={index}
              {...project}
            />
          ))
        )}
      </div>

      {total > FEATURED_COUNT && (
        <div className="flex justify-center">
          <button
            type="button"
            onClick={() => {
              if (!collapsed) {
                document.getElementById("projects")?.scrollIntoView();
              }
              setShowAll(!showAll);
            }}
            aria-expanded={showAll}
            className="inline-flex items-center gap-2 h-11 px-6 rounded-full border-2 border-border/60 text-sm font-bold hover:border-primary hover:text-primary transition-colors"
          >
            {collapsed ? `Show all projects (${total})` : "Show fewer"}
          </button>
        </div>
      )}
    </section>
  );
}
