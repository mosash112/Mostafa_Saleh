import TitleRotator from "@/components/MyTitles";
import { Button } from "@/components/ui/button";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faGithub,
  faLinkedinIn,
} from "@fortawesome/free-brands-svg-icons";
import Link from "next/link";
import fs from "fs";
import path from "path";
import { Reveal } from "@/components/Reveal";
import { SystemFlow } from "@/components/SystemFlow";
import { AboutSection } from "@/components/AboutSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { ContactSection } from "@/components/ContactSection";
import type { ProjectType } from "@/components/Project";

function getProjects(): ProjectType[] {
  const filePath = path.join(process.cwd(), "public", "projects.json");
  const projects: ProjectType[] = JSON.parse(fs.readFileSync(filePath, "utf-8"));
  return projects.filter((p) => p.visibility === true);
}

export default function Home() {
  const projects = getProjects();
  return (
    <div className="w-full flex flex-col gap-24 pb-24 overflow-hidden">
      <section id="home" className="relative px-6 lg:px-12 pt-10 lg:pt-16">
        <div className="grid-bg absolute inset-0 pointer-events-none" aria-hidden />
        <div className="relative max-w-5xl mx-auto flex flex-col items-center lg:items-start text-center lg:text-left">
          <p className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-foreground/70 border border-border/60 bg-card/50 rounded-full px-3 py-1 mb-6 animate-fade-down">
            <span className="status-led" aria-hidden /> available for new roles
          </p>
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-4 animate-fade-down font-outfit tracking-tight leading-tight">
          {"Hi, I'm Mostafa Saleh"}
        </h1>
        <div className="text-2xl opacity-90 mb-2">
          <TitleRotator />
        </div>
        <p className="text-base md:text-lg mt-4 mb-8 font-medium animate-fade-up !leading-[1.8] text-foreground/80">
          Full-stack developer with 2+ years building web applications on two
          stacks: JavaScript/TypeScript (React, Next.js, NestJS) and .NET 9
          (Blazor, Entity Framework Core, SignalR). Experience with enterprise
          financial workflows, scalable REST APIs and real-time features. I also
          build personal projects end to end, from database to deployment.
        </p>
        <p className="mb-4 font-bold animate-fade-up text-primary uppercase tracking-widest text-sm">Want to hire me?</p>
        <div className="flex flex-col sm:flex-row gap-4 animate-fade-up">
          <a
            href="/Mostafa_Saleh_CV.pdf"
            download="Mostafa_Saleh_CV.pdf"
            className="w-full sm:w-auto"
          >
            <Button
              className="w-full px-8 h-12 text-lg font-bold bg-primary text-primary-foreground hover:scale-105 transition-transform"
            >
              Get my CV
            </Button>
          </a>
          <a href="#contact" className="w-full sm:w-auto">
            <Button
              variant={"outline"}
              className="w-full px-8 h-12 text-lg font-bold border-2 border-foreground hover:bg-foreground hover:text-background transition-all"
            >
              {"Let's Talk"}
            </Button>
          </a>
        </div>
        <div className="flex gap-4 mt-8 animate-fade-up">
          <Link href="https://github.com/mosash112">
            <Button
              variant={"outline"}
              className="w-12 h-12 p-0 border-2 border-border/50 rounded-full hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all"
            >
              <FontAwesomeIcon icon={faGithub} className="w-6 h-6" />
            </Button>
          </Link>
          <Link href="https://www.linkedin.com/in/mostafa-saleh-dev">
            <Button
              variant={"outline"}
              className="w-12 h-12 p-0 border-2 border-border/50 rounded-full hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all"
            >
              <FontAwesomeIcon icon={faLinkedinIn} className="w-6 h-6" />
            </Button>
          </Link>
        </div>
        </div>
      </section>
      <section className="px-6 lg:px-12">
        <Reveal>
          <SystemFlow />
        </Reveal>
      </section>
      <section className="px-6 lg:px-12">
        <Reveal>
          <ProjectsSection
            fullStack={projects.filter((p) => p.category === "full-stack")}
            flutter={projects.filter((p) => p.category === "flutter")}
          />
        </Reveal>
      </section>
      <section className="px-6 lg:px-12">
        <Reveal>
          <AboutSection />
        </Reveal>
      </section>
      <section className="px-6 lg:px-12">
        <Reveal>
          <ContactSection />
        </Reveal>
      </section>
      <footer className="px-6 lg:px-12">
        <div className="max-w-5xl mx-auto border-t border-border/60 pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 font-mono text-xs text-foreground/50">
          <span>{`© ${new Date().getFullYear()} Mostafa Saleh`}</span>
          <span>Built with Next.js, TypeScript and Tailwind</span>
        </div>
      </footer>
    </div>
  );
}
