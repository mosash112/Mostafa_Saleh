import SendEmailForm from "@/components/forms/sendEmailForm";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGithub, faLinkedinIn } from "@fortawesome/free-brands-svg-icons";
import { Mail, Phone } from "lucide-react";

const details = [
  {
    icon: Mail,
    label: "email",
    value: "mostafasaleh11200@gmail.com",
    href: "mailto:mostafasaleh11200@gmail.com",
  },
  {
    icon: Phone,
    label: "phone",
    value: "+20 100 051 8165",
    href: "tel:+201000518165",
  },
];

export function ContactSection() {
  return (
    <section id="contact" className="relative w-full max-w-5xl mx-auto">
      <div className="text-center lg:text-left mb-10">
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary mb-2">
          {"// contact"}
        </p>
        <h2 className="text-3xl md:text-5xl font-outfit font-extrabold tracking-tight leading-tight">
          {"Let's build something "}
          <span className="text-primary">extraordinary</span>
          {" together."}
        </h2>
        <p className="text-lg text-foreground/70 mt-4 max-w-2xl mx-auto lg:mx-0">
          {"I'm always open to discussing new projects, ideas or opportunities to be part of your vision."}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">
        <div className="lg:col-span-3 order-2 lg:order-1">
          <div className="hud glass-card rounded-2xl p-6 md:p-8">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary mb-1">
              {"// send a message"}
            </p>
            <h3 className="text-2xl font-outfit font-bold mb-6">Get in touch</h3>
            <SendEmailForm />
          </div>
        </div>

        <div className="lg:col-span-2 order-1 lg:order-2 flex flex-col gap-4">
          {details.map((d) => {
            const Icon = d.icon;
            return (
              <a
                key={d.label}
                href={d.href}
                className="hud glass-card rounded-2xl p-4 flex items-center gap-4 transition-transform hover:-translate-y-0.5 hover:border-primary"
              >
                <span className="w-12 h-12 shrink-0 rounded-xl bg-primary/10 text-primary border border-primary/30 flex items-center justify-center">
                  <Icon className="w-6 h-6" />
                </span>
                <span className="min-w-0">
                  <span className="block font-mono text-[11px] uppercase tracking-[0.2em] text-foreground/50">
                    {d.label}
                  </span>
                  <span className="block text-sm sm:text-base md:text-lg font-medium break-all">
                    {d.value}
                  </span>
                </span>
              </a>
            );
          })}

          <div className="flex items-center gap-3 pt-2 justify-center lg:justify-start">
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-foreground/50">
              find me
            </span>
            <a
              href="https://github.com/mosash112"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="w-11 h-11 rounded-full border-2 border-border/60 flex items-center justify-center hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all"
            >
              <FontAwesomeIcon icon={faGithub} className="w-5 h-5" />
            </a>
            <a
              href="https://www.linkedin.com/in/mostafa-saleh-dev"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="w-11 h-11 rounded-full border-2 border-border/60 flex items-center justify-center hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all"
            >
              <FontAwesomeIcon icon={faLinkedinIn} className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
