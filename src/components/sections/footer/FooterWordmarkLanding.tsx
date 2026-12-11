import { useLayoutEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUp } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import Media from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Link = { text: string; href: string };

type FooterWordmarkLandingProps = {
  brand?: string;
  logoSrc?: string;
  mark?: string;
  links?: Link[];
  tagline?: string;
  copyright?: string;
  columns?: { title: string; links: Link[] }[];
  ariaLabel?: string;
  className?: string;
};

const spring = { type: "spring", bounce: 0.2, duration: 1 } as const;

export default function FooterWordmarkLanding({
  brand = "TULISH",
  logoSrc,
  mark,
  links = [],
  tagline = "Das intelligente Studio-Cockpit für Tattoo-Artists & Studio-Manager.",
  copyright = "© TULISH 2026",
  ariaLabel,
  className,
}: FooterWordmarkLandingProps) {
  const reduce = useReducedMotion();
  const boxRef = useRef<HTMLDivElement>(null);
  const measureRef = useRef<HTMLParagraphElement>(null);
  const [scale, setScale] = useState(1);
  const wordmark = mark ?? brand;

  useLayoutEffect(() => {
    const box = boxRef.current;
    const text = measureRef.current;
    if (!box || !text) return;
    const fit = () => {
      const width = text.scrollWidth;
      if (width > 0) setScale(box.clientWidth / width);
    };
    fit();
    document.fonts?.ready.then(fit);
    const observer = new ResizeObserver(fit);
    observer.observe(box);
    return () => observer.disconnect();
  }, [wordmark]);

  const rise = (delay: number) =>
    reduce ? {} : { initial: { opacity: 0, y: 24 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { ...spring, delay } };

  return (
    <footer aria-label={ariaLabel ?? `${brand} footer`} className={cn("relative bg-background pt-[calc(var(--section-space)/2)] text-foreground", className)}>
      <div className="relative isolate mx-[var(--panel-inset)] mb-[var(--panel-inset)] overflow-hidden rounded-[var(--radius-card)] bg-card pt-[clamp(2.5rem,5vw,4.5rem)] text-card-foreground shadow-md">
        <div className="mx-auto grid w-[var(--container)] grid-cols-1 gap-x-[var(--gap)] gap-y-[clamp(2rem,4vw,3.5rem)] lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
          <motion.div {...rise(0)} className="flex flex-col gap-4">
            <a href="#" aria-label={brand} className="flex w-fit min-w-0 items-center gap-2">
              {logoSrc ? (
                <Media src={logoSrc} alt={brand} loading="lazy" decoding="async" className="h-[clamp(2rem,3vw,2.5rem)] w-auto max-w-[60vw] object-contain" />
              ) : (
                <p className="font-[family-name:var(--font-heading)] text-[length:var(--text-h2)] leading-[1.2] tracking-[var(--heading-tracking)] font-medium">{brand}</p>
              )}
            </a>
            {tagline && <p className="max-w-[22rem] text-[length:var(--text-body)] leading-[1.5] text-muted-foreground">{tagline}</p>}
          </motion.div>

          <nav aria-label="Footer Navigation" className="flex flex-wrap items-start justify-start lg:justify-end gap-[clamp(1.5rem,3vw,2.5rem)]">
            {links.map((link, j) => (
              <motion.a
                key={`${j}-${link.text}`}
                {...rise(0.1 + j * 0.05)}
                href={link.href}
                className="text-[length:var(--text-body-lg)] leading-[1.5] font-medium opacity-80 transition-opacity duration-300 hover:opacity-100 hover:text-accent-foreground"
              >
                {link.text}
              </motion.a>
            ))}
          </nav>
        </div>

        <div className="mx-auto mt-[clamp(2.5rem,5vw,4rem)] flex w-[var(--container)] flex-wrap items-center justify-between gap-x-[var(--gap)] gap-y-[0.75rem] border-t border-border pt-[1.25rem]">
          {copyright && <p className="text-[length:var(--text-small)] leading-[1.5] text-muted-foreground">{copyright}</p>}
          <a href="#" className="group flex items-center gap-[0.625rem] text-[length:var(--text-small)] leading-[1.5] text-muted-foreground hover:text-foreground transition-colors">
            <span>Nach oben</span>
            <div className="flex size-[2rem] items-center justify-center rounded-[0.625rem] bg-background transition-colors duration-300 group-hover:bg-accent group-hover:text-accent-foreground">
              <ArrowUp className="size-4 shrink-0" strokeWidth={1.75} />
            </div>
          </a>
        </div>

        <div ref={boxRef} aria-hidden="true" className="relative mx-auto mt-[clamp(1.5rem,4vw,3rem)] w-[var(--container)] min-w-0">
          <p ref={measureRef} className="invisible absolute left-0 top-0 w-max whitespace-pre font-[family-name:var(--font-heading)] text-[length:var(--text-display)] font-semibold leading-none tracking-[-0.07em]">
            {wordmark}
          </p>
          <div style={{ fontSize: `calc(var(--text-display) * ${scale})` }} className="h-[0.78em] overflow-hidden">
            <motion.p
              initial={reduce ? false : { y: "0.3em" }}
              whileInView={{ y: "0em" }}
              viewport={{ once: true, amount: 0.2 }}
              transition={spring}
              className="whitespace-pre bg-linear-to-b from-foreground to-foreground/35 bg-clip-text font-[family-name:var(--font-heading)] font-semibold leading-none tracking-[-0.07em] text-transparent"
            >
              {wordmark}
            </motion.p>
          </div>
        </div>
      </div>
    </footer>
  );
}
