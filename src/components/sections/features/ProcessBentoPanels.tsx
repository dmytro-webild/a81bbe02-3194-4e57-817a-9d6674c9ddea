import { motion, useReducedMotion } from "motion/react";
import { Sparkles } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import MakroTitle from "@/components/kit/MakroTitle";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Step = {
  title: string;
  description: string;
  imageSrc?: string;
  imageAlt?: string;
};

type ProcessBentoPanelsProps = {
  tag?: string;
  title?: string;
  description?: string;
  items: Step[];
  ariaLabel?: string;
  className?: string;
};

const reveal = { type: "spring", bounce: 0.2, duration: 1 } as const;
const VIEW = { once: true, margin: "0px 0px -8% 0px" } as const;

export default function ProcessBentoPanels({
  tag = "02 / Ablauf",
  title = "In 4 Schritten einsatzbereit.",
  description = "Vom ersten Buchungslink bis zum perfekten Studio-Tagesablauf.",
  items,
  ariaLabel,
  className,
}: ProcessBentoPanelsProps) {
  const reduceMotion = useReducedMotion();
  const steps = items || [];

  if (steps.length === 0) return null;

  return (
    <section data-scene aria-label={ariaLabel ?? title} className={cn("relative bg-background py-[var(--section-space)] text-foreground", className)}>
      <div className="mx-auto mb-[clamp(2.5rem,5vw,4rem)] flex w-[var(--container)] flex-col items-center text-center">
        {tag && (
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEW}
            transition={reveal}
            className="mb-[20px] flex max-w-full items-center gap-[8px] rounded-full bg-card py-[4px] pl-[4px] pr-[14px] text-card-foreground shadow-xs"
          >
            <div className="flex size-[26px] shrink-0 items-center justify-center rounded-full bg-background">
              <Sparkles aria-hidden="true" className="size-[14px] text-foreground opacity-80" strokeWidth={1.5} />
            </div>
            <p className="truncate text-[length:var(--text-label)] leading-[1.5]">{tag}</p>
          </motion.div>
        )}
        {title && <MakroTitle text={title} className="max-w-[18ch] text-[length:var(--text-h1)] leading-[1.2]" />}
        {description && (
          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 72 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEW}
            transition={{ ...reveal, delay: 0.15 }}
            className="mt-[16px] max-w-[36rem] text-[length:var(--text-body-lg)] leading-[1.5] text-balance text-muted-foreground"
          >
            {description}
          </motion.p>
        )}
      </div>

      <div className={cn("mx-auto grid w-[var(--container)] grid-cols-1 gap-[var(--gap)]", steps.length === 4 ? "sm:grid-cols-2 lg:grid-cols-4" : "sm:grid-cols-2 lg:grid-cols-3")}>
        {steps.map((item, index) => (
          <motion.article
            key={index}
            initial={reduceMotion ? false : { opacity: 0, y: 48 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEW}
            transition={{ ...reveal, delay: index * 0.1 }}
            className="flex flex-col justify-between rounded-[var(--radius-card)] bg-card p-[clamp(1.25rem,2vw,1.75rem)] text-card-foreground shadow-xs min-h-[14rem]"
          >
            <div className="flex flex-col gap-4">
              <span className="flex size-[36px] items-center justify-center rounded-full bg-accent font-medium text-[length:var(--text-body)] leading-none text-accent-foreground">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="text-[length:var(--text-h3)] leading-[1.3] tracking-[-0.02em] text-balance [overflow-wrap:anywhere]">{item.title}</h3>
            </div>
            <p className="mt-4 text-[length:var(--text-body)] leading-[1.55] text-muted-foreground">{item.description}</p>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
