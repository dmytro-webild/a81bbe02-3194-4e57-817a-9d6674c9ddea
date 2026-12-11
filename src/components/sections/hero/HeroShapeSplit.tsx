import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { Sparkles } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import MakroTitle from "@/components/kit/MakroTitle";
import { MotionMedia } from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Button = { text: string; href: string };

type HeroShapeSplitProps = {
  tag?: string;
  title?: string;
  description?: string;
  primaryButton?: Button;
  secondaryButton?: Button;
  scrollLabel?: string;
  introDelay?: number;
  imageSrc?: string;
  imageAlt?: string;
  ariaLabel?: string;
  className?: string;
};

const spring = { type: "spring", bounce: 0.2, duration: 1 } as const;
const calm = { duration: 1.4, ease: [0.22, 1, 0.36, 1] } as const;
const BOARD_AT = 0.8;

export default function HeroShapeSplit({
  tag = "00 / Studio Cockpit",
  title = "DEIN TAG, VORBEREITET.",
  description = "Das intelligente Studio-Cockpit für Tattoo-Artists. Anfragen verwalten, Termine planen, Anzahlungen sichern und Kunden begeistern – alles an einem Ort.",
  primaryButton = { text: "Cockpit testen", href: "#pricing" },
  secondaryButton = { text: "Funktionen entdecken", href: "#features" },
  scrollLabel = "Scrollen zum Entdecken",
  introDelay = 0,
  imageSrc = "https://img.b2bpic.net/free-photo/empty-professional-office-with-high-tech-technology-dual-monitors-used-developing-business_482257-132975.jpg",
  imageAlt = "Empty professional office with high tech technology and dual monitors used in developing business",
  ariaLabel,
  className,
}: HeroShapeSplitProps) {
  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.6 });
  const imageY = useTransform(progress, [0, 1], ["0%", reduce ? "0%" : "5%"]);

  const appear = (y: number, delay: number) =>
    reduce ? {} : { initial: { opacity: 0, y }, animate: { opacity: 1, y: 0 }, transition: { ...spring, delay: delay + introDelay } };

  return (
    <section
      ref={sectionRef}
      data-scene
      aria-label={ariaLabel ?? "Hero"}
      className={cn("relative isolate overflow-hidden bg-background pb-[var(--section-space)] pt-[clamp(6.5rem,9vw,8.5rem)] text-foreground", className)}
    >
      <div className="relative mx-auto flex w-[var(--container)] flex-col items-center text-center">
        {tag && (
          <motion.div {...appear(24, 0)} className="flex max-w-full items-center gap-[0.5rem] rounded-full bg-card px-[0.875rem] py-[0.375rem] text-card-foreground shadow-xs">
            <Sparkles aria-hidden="true" className="size-4 shrink-0 opacity-75" strokeWidth={1.5} />
            <p className="truncate text-[length:var(--text-label)] leading-[1.5]">{tag}</p>
          </motion.div>
        )}

        <MakroTitle
          tag="h1"
          text={title}
          immediate
          byLine
          delay={introDelay + 0.12}
          className="mt-[clamp(1.25rem,2.4vw,2rem)] max-w-[14em] text-[length:var(--text-display)] leading-[1.25] tracking-[var(--heading-tracking)]"
        />

        {description && (
          <motion.p {...appear(48, 0.45)} className="mt-[clamp(1rem,2vw,1.5rem)] max-w-[32rem] text-balance text-[length:var(--text-body-lg)] leading-[1.5] text-muted-foreground">
            {description}
          </motion.p>
        )}

        {(primaryButton || secondaryButton) && (
          <motion.div {...appear(48, 0.6)} className="mt-[clamp(1.75rem,3.4vw,3rem)] flex flex-wrap items-center justify-center gap-x-[1rem] gap-y-[1.25rem]">
            {primaryButton && (
              <a href={primaryButton.href} className="btn-primary btn-lg">
                {primaryButton.text}
              </a>
            )}
            {secondaryButton && (
              <a href={secondaryButton.href} className="btn-secondary btn-lg bg-card">
                {secondaryButton.text}
              </a>
            )}
          </motion.div>
        )}
      </div>

      <div className="relative mx-auto mt-[clamp(3rem,6vw,5.5rem)] w-[var(--container)]">
        <motion.div
          data-hero-board
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.01, delay: introDelay + BOARD_AT }}
          className="rounded-[var(--radius-card)] bg-card p-[clamp(0.375rem,1vw,0.75rem)] shadow-md"
        >
          <motion.div
            initial={reduce ? false : { opacity: 0, clipPath: "inset(6% 6% 6% 6% round 16px)" }}
            animate={{ opacity: 1, clipPath: "inset(0% 0% 0% 0% round 16px)" }}
            transition={{ ...calm, delay: introDelay + BOARD_AT }}
            className="aspect-[4/3] overflow-hidden rounded-[var(--radius-image)] sm:aspect-[16/10] lg:aspect-[16/9]"
          >
            <MotionMedia
              src={imageSrc}
              alt={imageAlt}
              loading="eager"
              decoding="async"
              fetchPriority="high"
              style={{ y: imageY, scale: 1.12 }}
              className="size-full object-cover"
            />
          </motion.div>
        </motion.div>

        {/* Floating KPI card 1 */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 32, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ ...spring, delay: introDelay + BOARD_AT + 0.4 }}
          className="absolute left-[-1.5%] top-[10%] hidden z-10 w-[clamp(9.5rem,18vw,14rem)] sm:flex flex-col gap-1.5 rounded-[var(--radius-image)] bg-card/90 p-[clamp(0.75rem,1.2vw,1.125rem)] text-card-foreground shadow-xl ring-1 ring-card/60 backdrop-blur-xl"
        >
          <p className="text-[length:var(--text-small)] text-muted-foreground">Tagesübersicht</p>
          <div className="flex items-center gap-2">
            <span className="font-[family-name:var(--font-heading)] text-xl font-medium">100%</span>
            <span className="rounded-full bg-accent px-2 py-0.5 text-xs text-accent-foreground font-medium">Bereit</span>
          </div>
        </motion.div>

        {/* Floating KPI card 2 */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 32, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ ...spring, delay: introDelay + BOARD_AT + 0.52 }}
          className="absolute right-[-1.5%] top-[34%] hidden z-10 w-[clamp(9.5rem,18vw,14rem)] sm:flex flex-col gap-1.5 rounded-[var(--radius-image)] bg-card/90 p-[clamp(0.75rem,1.2vw,1.125rem)] text-card-foreground shadow-xl ring-1 ring-card/60 backdrop-blur-xl"
        >
          <p className="text-[length:var(--text-small)] text-muted-foreground">Anzahlungen</p>
          <div className="flex items-center gap-2">
            <span className="font-[family-name:var(--font-heading)] text-xl font-medium">Automatisiert</span>
          </div>
        </motion.div>
      </div>

      {scrollLabel && (
        <motion.div
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ ...spring, delay: introDelay + 1 }}
          className="mt-12 flex items-center justify-center gap-2 text-xs uppercase tracking-wider text-muted-foreground"
        >
          <svg aria-hidden="true" viewBox="0 0 12 12" fill="none" className="size-3 animate-bounce">
            <path d="M6 1.5v9M2.5 7L6 10.5 9.5 7" stroke="currentColor" strokeWidth="1" />
          </svg>
          <span>{scrollLabel}</span>
        </motion.div>
      )}
    </section>
  );
}
