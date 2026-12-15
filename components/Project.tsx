"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Dialog, DialogContent, DialogClose } from "@/components/ui/dialog";
import { X } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";
import * as React from "react";
import Autoplay from "embla-carousel-autoplay";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGithub } from "@fortawesome/free-brands-svg-icons";
import { ExternalLink } from "lucide-react";
import Image from "next/image";

export type ProjectType = {
  category: string;
  name: string;
  description: string;
  stack?: string[];
  link: string;
  github: string;
  images: string[];
  visibility: boolean;
  status?: "live" | "in-progress";
  highlights?: string[];
};

export function Project({
  index = 0,
  name,
  description,
  stack,
  link,
  github,
  images,
  status,
  highlights,
}: ProjectType & { index?: number }) {
  const plugin = React.useRef(
    Autoplay({ delay: 2000, stopOnInteraction: true })
  );
  const [api, setApi] = React.useState<CarouselApi>();
  const [current, setCurrent] = React.useState(0);
  const [count, setCount] = React.useState(0);
  const [lightboxOpen, setLightboxOpen] = React.useState(false);
  const [lightboxIndex, setLightboxIndex] = React.useState(0);

  React.useEffect(() => {
    if (!api) {
      return;
    }

    setCount(api.scrollSnapList().length);
    setCurrent(api.selectedScrollSnap() + 1);

    api.on("select", () => {
      setCurrent(api.selectedScrollSnap() + 1);
    });
  }, [api]);

  return (
    <Card
      className="project hud mb-8 glass-card rounded-2xl transition-[transform,box-shadow] duration-300 motion-safe:hover:-translate-y-1 hover:shadow-lg"
    >
      <Dialog open={lightboxOpen} onOpenChange={setLightboxOpen}>
        <DialogContent className="max-w-7xl w-full bg-trans border-none shadow-none flex justify-center items-center p-0 [&>button]:hidden">
          <div className="relative w-full">
            <DialogClose className="absolute top-2 right-2 z-50 rounded-full bg-background/90 text-foreground hover:bg-background border-2 border-border p-2 transition-all shadow-md cursor-pointer">
              <X className="w-6 h-6" />
            </DialogClose>
            <Carousel
              opts={{ startIndex: lightboxIndex, loop: true }}
              className="w-full"
            >
              <CarouselContent>
                {images?.map((img, i) => (
                  <CarouselItem key={i} className="flex justify-center items-center w-full">
                    <Image
                      src={img}
                      alt="full screen image"
                      className="rounded-lg object-contain w-full h-auto max-h-[85vh]"
                      width={1200}
                      height={800}
                      quality={100}
                    />
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious className="bg-background text-foreground border-none left-2" />
              <CarouselNext className="bg-background text-foreground border-none right-2" />
            </Carousel>
          </div>
        </DialogContent>
      </Dialog>
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between gap-3 mb-1 font-mono text-[11px] uppercase tracking-[0.2em]">
          <span className="text-primary">
            {`// project ${String(index + 1).padStart(2, "0")}`}
          </span>
          {status && (
            <span className="inline-flex items-center gap-2 text-foreground/70 border border-border/60 bg-card/50 rounded-full px-3 py-1">
              <span
                className={`w-2 h-2 rounded-full ${
                  status === "live" ? "bg-green-500" : "bg-amber-400"
                }`}
                aria-hidden
              />
              {status === "live" ? "Live" : "In progress"}
            </span>
          )}
        </div>
        <CardTitle className="text-2xl md:text-3xl font-outfit font-extrabold tracking-tight">{name}</CardTitle>
        <CardDescription className="text-foreground/80 text-base leading-relaxed">
          {description}
        </CardDescription>
        {highlights && highlights.length > 0 && (
          <ul className="mt-3 space-y-1.5 text-sm text-foreground/80">
            {highlights.map((h, i) => (
              <li key={i} className="flex gap-2">
                <span className="text-primary font-mono shrink-0" aria-hidden>
                  {">"}
                </span>
                <span>{h}</span>
              </li>
            ))}
          </ul>
        )}
        {stack && stack.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-3">
            {stack.map((tech, i) => (
              <span key={i} className="px-3 py-1 bg-primary/10 text-primary border border-primary/30 text-[10px] uppercase tracking-wider font-bold rounded-full">
                {tech}
              </span>
            ))}
          </div>
        )}
      </CardHeader>
      <CardContent className="w-full flex px-5">
        {images.length > 0 ? (
          <div className="flex-1">
            <Carousel
              setApi={setApi}
              plugins={[plugin.current]}
              className="w-full max-w-xl mx-auto"
              onMouseEnter={plugin.current.stop}
              onMouseLeave={plugin.current.reset}
              opts={{
                align: "start",
                loop: true,
              }}
            >
              <CarouselContent className="-ml-2">
                {images?.map((_, index) => (
                  <CarouselItem
                    key={index}
                    className="md:basis-1/2 sm:basis-1 pl-2 "
                  >
                    <Image
                      src={images[index]}
                      alt="project images"
                      className="rounded-xl border border-border/60 cursor-pointer hover:opacity-80 transition-opacity w-full h-[280px] object-contain bg-muted/40"
                      onClick={() => {
                        setLightboxIndex(index);
                        setLightboxOpen(true);
                      }}
                      width={800}
                      height={500}
                    />
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious className="bg-trans border-none" />
              <CarouselNext className="bg-trans border-none" />
            </Carousel>
          </div>
        ) : null}
      </CardContent>
      <CardFooter className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
        <div className="flex flex-wrap items-center gap-3">
          {link ? (
            <a href={link} target="_blank" rel="noopener noreferrer">
              <span className="inline-flex items-center gap-2 h-10 px-5 rounded-full bg-primary text-primary-foreground text-sm font-bold hover:scale-105 transition-transform">
                View Project <ExternalLink className="w-4 h-4" />
              </span>
            </a>
          ) : null}
          {github ? (
            <a href={github} target="_blank" rel="noopener noreferrer">
              <span className="inline-flex items-center gap-2 h-10 px-5 rounded-full border-2 border-border/60 text-sm font-medium hover:border-primary hover:text-primary transition-colors">
                <FontAwesomeIcon icon={faGithub} /> Github
              </span>
            </a>
          ) : null}
          {!link && !github ? (
            <span className="font-mono text-xs text-foreground/50">
              {"// demo coming soon"}
            </span>
          ) : null}
        </div>
        <div className="font-mono text-xs text-foreground/60 border border-border/60 bg-card/50 rounded-full px-3 py-1">
          {String(current).padStart(2, "0")} / {String(count).padStart(2, "0")}
        </div>
      </CardFooter>
    </Card>
  );
}
