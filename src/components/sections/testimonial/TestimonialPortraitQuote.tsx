import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import type { EmblaCarouselType } from "embla-carousel";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import MakroTitle from "@/components/kit/MakroTitle";
import Media from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

const SPRING = { type: "spring", bounce: 0.2, duration: 1 } as const;
const HEADER_VIEW = { once: true, margin: "0px 0px -8% 0px" } as const;

const SURFACES = [
  "bg-accent text-accent-foreground",
  "kit-accent-tint bg-[color-mix(in_oklch,var(--accent)_30%,var(--secondary))] text-foreground",
  "bg-secondary text-secondary-foreground",
];

type Testimonial = {
  quote: string;
  name: string;
  role?: string;
  imageSrc: string;
  imageAlt?: string;
};

type TestimonialPortraitQuoteProps = {
  label?: string;
  tag?: string;
  title?: string;
  description?: string;
  items: Testimonial[];
  ariaLabel?: string;
  className?: string;
};

export default function TestimonialPortraitQuote({
  label = "05 / Referenzen",
  tag,
  title = "Von Tattoo-Artists vertraut.",
  description,
  items = [],
  ariaLabel,
  className,
}: TestimonialPortraitQuoteProps) {
  const badge = tag ?? label;
  const reduce = useReducedMotion();
  const [emblaRef, emblaApi] = useEmblaCarousel({ align: "start", containScroll: "trimSnaps", duration: 32 });
  const [edges, setEdges] = useState({ prev: false, next: false });
  const [progress, setProgress] = useState(0);

  const onSelect = useCallback((api: EmblaCarouselType) => {
    setEdges({ prev: api.canScrollPrev(), next: api.canScrollNext() });
  }, []);

  const onScroll = useCallback((api: EmblaCarouselType) => {
    setProgress(Math.max(0, Math.min(1, api.scrollProgress())));
  }, []);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect(emblaApi);
    onScroll(emblaApi);
    emblaApi.on("select", onSelect).on("reInit", onSelect).on("scroll", onScroll).on("reInit", onScroll);
    return () => {
      emblaApi.off("select", onSelect).off("reInit", onSelect).off("scroll", onScroll).off("reInit", onScroll);
    };
  }, [emblaApi, onSelect, onScroll]);

  const scrollable = edges.prev || edges.next;

  return (
    <section aria-label={ariaLabel ?? title} className={cn("relative bg-background py-[calc(var(--section-space)/2)]", className)}>
      <div className="relative isolate mx-[var(--panel-inset)] overflow-hidden rounded-[var(--radius-card)] bg-deep py-[var(--section-space)] text-white shadow-xl">
        <div className="mx-auto flex w-[var(--container)] flex-col items-center">
          <div className="mb-[clamp(2.5rem,5vw,4rem)] flex flex-col items-center text-center">
            {badge && (
              <motion.p
                initial={reduce ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={HEADER_VIEW}
                transition={SPRING}
                className="mb-[20px] whitespace-nowrap rounded-full bg-white/10 px-[14px] py-[6px] text-[length:var(--text-label)] leading-[1.5] text-white"
              >
                {badge}
              </motion.p>
            )}
            {title && <MakroTitle text={title} className="max-w-[18ch] text-[length:var(--text-h1)] leading-[1.2]" />}
            {description && (
              <motion.p
                initial={reduce ? false : { opacity: 0, y: 72 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={HEADER_VIEW}
                transition={{ ...SPRING, delay: 0.15 }}
                className="mt-[16px] max-w-[36rem] text-[length:var(--text-body-lg)] leading-[1.5] text-balance text-white/70"
              >
                {description}
              </motion.p>
            )}
          </div>
          <motion.div
            initial={reduce ? false : { opacity: 0, x: 96 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={SPRING}
            className="w-full"
          >
            <div ref={emblaRef} className={cn("overflow-hidden", scrollable && "cursor-grab active:cursor-grabbing")}>
              <ul className="-ml-[var(--gap)] flex">
                {items.map((item, index) => (
                  <li
                    key={`${index}-${item.name}`}
                    className={cn("flex min-w-0 shrink-0 grow-0 basis-[92%] pl-[var(--gap)]", items.length > 1 ? "lg:basis-[80%]" : "lg:basis-full")}
                  >
                    <figure className={cn("grid w-full grid-cols-1 gap-[clamp(1.5rem,3vw,2rem)] rounded-[var(--radius-card)] p-[clamp(1.25rem,2.6vw,2.5rem)] lg:grid-cols-[minmax(0,1fr)_minmax(0,18rem)] lg:gap-[clamp(2rem,4vw,4rem)] shadow-md", SURFACES[index % SURFACES.length])}>
                      <div className="flex min-w-0 flex-col justify-between">
                        <blockquote className="my-auto">
                          <p className="text-[length:var(--text-h3)] leading-[1.3] tracking-[-0.03em] text-pretty [overflow-wrap:anywhere]">“{item.quote}”</p>
                        </blockquote>
                        <div className="mt-8 border-t border-current/15 pt-4 font-mono text-[length:var(--text-small)] uppercase opacity-75">
                          TULISH Verified Review
                        </div>
                      </div>
                      <div className="flex min-w-0 flex-col gap-4">
                        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[var(--radius-image)] lg:aspect-auto lg:min-h-[16rem] lg:flex-1">
                          <Media
                            src={item.imageSrc}
                            alt={item.imageAlt ?? item.name}
                            loading="lazy"
                            decoding="async"
                            className="absolute inset-0 size-full object-cover"
                          />
                        </div>
                        <figcaption className="flex flex-col gap-1">
                          <p className="text-[length:var(--text-body-lg)] leading-[1.4] font-medium [overflow-wrap:anywhere]">{item.name}</p>
                          {item.role && <p className="text-[length:var(--text-small)] leading-[1.5] opacity-75 [overflow-wrap:anywhere]">{item.role}</p>}
                        </figcaption>
                      </div>
                    </figure>
                  </li>
                ))}
              </ul>
            </div>
            {scrollable && (
              <div className="mt-6 flex items-center justify-between gap-6">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Vorheriges Feedback"
                    disabled={!edges.prev}
                    onClick={() => emblaApi?.scrollPrev()}
                    className="grid size-12 cursor-pointer place-items-center rounded-[calc(var(--radius-button)*0.75)] bg-deep-foreground/10 transition-[background-color,opacity] duration-300 hover:bg-deep-foreground/20 disabled:cursor-default disabled:opacity-30"
                  >
                    <ArrowLeft aria-hidden="true" className="size-5" strokeWidth={1.5} />
                  </button>
                  <button
                    type="button"
                    aria-label="Nächstes Feedback"
                    disabled={!edges.next}
                    onClick={() => emblaApi?.scrollNext()}
                    className="grid size-12 cursor-pointer place-items-center rounded-[calc(var(--radius-button)*0.75)] bg-deep-foreground/10 transition-[background-color,opacity] duration-300 hover:bg-deep-foreground/20 disabled:cursor-default disabled:opacity-30"
                  >
                    <ArrowRight aria-hidden="true" className="size-5" strokeWidth={1.5} />
                  </button>
                </div>
                <div aria-hidden="true" className="h-1 w-[clamp(3rem,8vw,6rem)] overflow-hidden rounded-full bg-white/15">
                  <div className="h-full origin-left rounded-full bg-accent transition-transform duration-300" style={{ transform: `scaleX(${Math.max(0.15, progress)})` }} />
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
