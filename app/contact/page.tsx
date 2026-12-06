import SendEmailForm from "@/components/forms/sendEmailForm";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGithub, faLinkedinIn } from "@fortawesome/free-brands-svg-icons";
import { Mail, Phone, MapPin } from "lucide-react";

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
  {
    icon: MapPin,
    label: "location",
    value: "Alexandria, Egypt",
    href: undefined,
  },
];

export default function Contact() {
  return (
    <div className="relative w-full px-6 lg:px-12 py-10 lg:py-16 animate-fade-up">
      <div className="grid-bg absolute inset-0 pointer-events-none" aria-hidden />

      <div className="relative max-w-5xl mx-auto">
        <div className="text-center lg:text-left mb-10">
          <h1 className="text-4xl md:text-5xl font-outfit font-extrabold tracking-tight leading-tight">
            {"Let's build something "}
            <span className="text-primary">extraordinary</span>
            {" together."}
          </h1>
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
              <h2 className="text-2xl font-outfit font-bold mb-6">Get in touch</h2>
              <SendEmailForm />
            </div>
          </div>

          <div className="lg:col-span-2 order-1 lg:order-2 flex flex-col gap-4">
            {details.map((d) => {
              const Icon = d.icon;
              const body = (
                <>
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
                </>
              );
              const cls =
                "hud glass-card rounded-2xl p-4 flex items-center gap-4 transition-transform";
              return d.href ? (
                <a
                  key={d.label}
                  href={d.href}
                  className={`${cls} hover:-translate-y-0.5 hover:border-primary`}
                >
                  {body}
                </a>
              ) : (
                <div key={d.label} className={cls}>
                  {body}
                </div>
              );
            })}

            <div className="flex items-center gap-3 pt-2 justify-center lg:justify-start">
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-foreground/50">
                find me
              </span>
              <a
                href="https://github.com/mosash112"
                aria-label="GitHub"
                className="w-11 h-11 rounded-full border-2 border-border/60 flex items-center justify-center hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all"
              >
                <FontAwesomeIcon icon={faGithub} className="w-5 h-5" />
              </a>
              <a
                href="https://www.linkedin.com/in/mostafa-saleh-dev"
                aria-label="LinkedIn"
                className="w-11 h-11 rounded-full border-2 border-border/60 flex items-center justify-center hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all"
              >
                <FontAwesomeIcon icon={faLinkedinIn} className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
