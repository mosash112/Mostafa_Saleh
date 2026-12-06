"use client";

import * as React from "react";
import { Database, Monitor, Rocket, Server } from "lucide-react";

const steps = [
  {
    id: "client",
    label: "Client",
    tech: "React · Next.js · TypeScript",
    icon: Monitor,
    title: "The browser",
    text: "Responsive interfaces in React and Next.js, with Redux Toolkit and React Query for state and data fetching. Blazor on the .NET side.",
    request: "GET /api/exams/42",
    chips: ["React", "Next.js", "TypeScript", "Tailwind", "Blazor"],
  },
  {
    id: "api",
    label: "API",
    tech: "NestJS · Express · .NET 9",
    icon: Server,
    title: "The API",
    text: "REST APIs with validation, authentication and role checks. SignalR for real-time features in enterprise workflows.",
    request: "200 OK  (validated, authorized)",
    chips: ["NestJS", "Express", "ASP.NET Core", "SignalR", "JWT"],
  },
  {
    id: "db",
    label: "Database",
    tech: "PostgreSQL · Prisma · EF Core",
    icon: Database,
    title: "The database",
    text: "Relational schemas and migrations with Prisma and Entity Framework Core, on PostgreSQL and SQL Server. MongoDB when the data fits.",
    request: "SELECT * FROM questions",
    chips: ["PostgreSQL", "Prisma", "EF Core", "SQL Server", "MongoDB"],
  },
  {
    id: "deploy",
    label: "Deploy",
    tech: "Vercel · Render · Docker",
    icon: Rocket,
    title: "The deployment",
    text: "Frontends on Vercel and Netlify, Dockerized backends on Render, and Hostinger for hosted sites. From commit to live.",
    request: "build → ship → live",
    chips: ["Vercel", "Render", "Netlify", "Docker", "Git"],
  },
];

export function SystemFlow() {
  const [auto, setAuto] = React.useState(0);
  const [pinned, setPinned] = React.useState<number | null>(null);
  const [reduced, setReduced] = React.useState(false);

  React.useEffect(() => {
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  React.useEffect(() => {
    if (pinned !== null || reduced) return;
    const t = setInterval(() => setAuto((i) => (i + 1) % steps.length), 2400);
    return () => clearInterval(t);
  }, [pinned, reduced]);

  const current = pinned ?? auto;
  const step = steps[current];

  return (
    <div className="w-full max-w-5xl mx-auto">
      <div className="text-center mb-8">
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary mb-2 flex items-center justify-center gap-2">
          <span className="status-led" aria-hidden /> system overview
        </p>
        <h2 className="text-3xl md:text-4xl font-outfit font-extrabold tracking-tight">
          One engineer, the whole stack
        </h2>
        <p className="text-foreground/70 mt-2">
          From the browser to the database to production. Click a stage to see what I build there.
        </p>
      </div>

      <div className="flex flex-col lg:flex-row items-stretch lg:items-center">
        {steps.map((s, i) => {
          const Icon = s.icon;
          const isActive = i === current;
          return (
            <React.Fragment key={s.id}>
              <button
                type="button"
                aria-pressed={pinned === i}
                onClick={() => setPinned(pinned === i ? null : i)}
                className={`hud glass-card rounded-2xl p-4 text-left transition-all duration-300 lg:w-52 shrink-0 ${
                  isActive
                    ? "border-primary shadow-primary/20 -translate-y-1"
                    : "opacity-80 hover:opacity-100"
                }`}
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${
                      isActive
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted text-foreground/70"
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </span>
                  <span className="font-outfit font-bold text-lg">{s.label}</span>
                </div>
                <p className="font-mono text-[11px] text-foreground/60 mt-3 leading-snug">
                  {s.tech}
                </p>
              </button>
              {i < steps.length - 1 && (
                <div
                  aria-hidden
                  className="relative mx-auto my-0 h-8 w-0.5 lg:h-0.5 lg:w-auto lg:flex-1 lg:mx-0 bg-border overflow-hidden"
                >
                  <div
                    className="absolute inset-0 bg-primary/60 transition-opacity duration-500"
                    style={{ opacity: i < current ? 1 : 0 }}
                  />
                  {i === current && !reduced && <span className="flow-dot" />}
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>

      <div
        className="hud glass-card rounded-2xl mt-8 p-5 md:p-6 font-mono text-sm"
        aria-live="polite"
      >
        <div className="flex items-center gap-2 mb-4 text-foreground/50 text-xs">
          <span className="w-2.5 h-2.5 rounded-full bg-red-400/80" />
          <span className="w-2.5 h-2.5 rounded-full bg-yellow-400/80" />
          <span className="w-2.5 h-2.5 rounded-full bg-green-400/80" />
          <span className="ml-2">
            request-flow {pinned !== null ? "(pinned)" : "(simulated)"}
          </span>
        </div>
        <p className="text-primary caret">$ {step.request}</p>
        <h3 className="font-sans font-bold text-xl mt-3">{step.title}</h3>
        <p className="text-foreground/80 mt-1 leading-relaxed font-sans">{step.text}</p>
        <div className="flex flex-wrap gap-2 mt-4">
          {step.chips.map((c) => (
            <span
              key={c}
              className="px-3 py-1 text-[10px] uppercase tracking-wider font-bold rounded-full bg-primary/10 text-primary border border-primary/30"
            >
              {c}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
