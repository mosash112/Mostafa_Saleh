import Image from "next/image";

const facts = [
  { k: "Experience", v: "2+ years" },
  { k: "Stacks", v: "JS/TS + .NET" },
  { k: "Interests", v: "AI · Robotics" },
];

export function AboutSection() {
  return (
    <section id="about" className="w-full max-w-5xl mx-auto">
      <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary mb-2">
        {"// profile"}
      </p>
      <h2 className="text-3xl md:text-4xl font-outfit font-extrabold tracking-tight mb-8">
        About me
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-5 gap-8 items-center">
        <div className="md:col-span-2 flex justify-center">
          <div className="hud rounded-3xl p-1.5 border border-border/60 bg-card/40 max-w-[320px]">
            <Image
              src="/imgs/home-3.png"
              alt="Mostafa Saleh"
              width={320}
              height={320}
              className="rounded-[1.25rem] object-cover w-full h-auto"
            />
          </div>
        </div>

        <div className="md:col-span-3 space-y-5">
          <p className="text-foreground/85 text-lg leading-relaxed">
            I&apos;m a full-stack developer at nWeave, where I build enterprise
            .NET workflows and web applications. On my own time I ship projects
            end to end, from the database to deployment, because I like owning
            the whole system.
          </p>
          <p className="text-foreground/85 text-lg leading-relaxed">
            Outside of code I&apos;m into AI, robotics and game development,
            which is why this site looks a bit like a control panel.
          </p>

          <div className="hud glass-card rounded-2xl p-5 font-mono text-[13px] leading-relaxed break-words">
            <p><span className="text-primary">const</span> mostafa = {"{"}</p>
            <p className="pl-4">role: <span className="text-foreground/70">&quot;Full-Stack Developer&quot;</span>,</p>
            <p className="pl-4">stacks: [<span className="text-foreground/70">&quot;React · Next.js · NestJS&quot;</span>, <span className="text-foreground/70">&quot;.NET 9 · Blazor · EF Core&quot;</span>],</p>
            <p className="pl-4">ships: <span className="text-foreground/70">&quot;database → API → UI → deploy&quot;</span>,</p>
            <p className="pl-4">interests: [<span className="text-foreground/70">&quot;AI&quot;</span>, <span className="text-foreground/70">&quot;Robotics&quot;</span>, <span className="text-foreground/70">&quot;Game dev&quot;</span>],</p>
            <p>{"};"}</p>
          </div>

          <dl className="grid grid-cols-3 gap-3">
            {facts.map((f) => (
              <div key={f.k} className="rounded-xl border border-border/60 bg-card/40 p-3 text-center">
                <dt className="font-mono text-[10px] uppercase tracking-widest text-foreground/50">{f.k}</dt>
                <dd className="font-outfit font-bold mt-1 text-sm md:text-base">{f.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
