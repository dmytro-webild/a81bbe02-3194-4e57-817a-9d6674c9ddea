import { type CSSProperties } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Sparkles } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import MakroCounter from "@/components/kit/MakroCounter";
import MakroTitle from "@/components/kit/MakroTitle";
import Media from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Metric = {
  value: number | string;
  suffix?: string;
  label: string;
};

type MetricsPhotoGrowProps = {
  tag?: string;
  title?: string;
  description?: string;
  imageSrc?: string;
  imageAlt?: string;
  items: Metric[];
  ariaLabel?: string;
  className?: string;
};

const SPRING = { type: "spring", bounce: 0.2, duration: 1 } as const;

export default function MetricsPhotoGrow({ tag, title, description, imageSrc, imageAlt, items, ariaLabel, className }: MetricsPhotoGrowProps) {
  const reduce = useReducedMotion();
  const count = items.length;
  const columns = count <= 4 ? count : 3;

  return (
    <section aria-label={ariaLabel ?? title ?? "Metrics"} className={cn("relative bg-background py-[var(--section-space)] text-foreground", className)}>
      <div className="mx-auto flex w-[var(--container)] flex-col gap-[clamp(2.5rem,5vw,4rem)]">
        {(tag || title || description) && (
          <div className="flex flex-col items-center gap-5 text-center">
            {tag && (
              <motion.div
                initial={reduce ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={SPRING}
                className="flex items-center gap-2 rounded-full bg-secondary py-1 pl-2.5 pr-3.5 text-secondary-foreground"
              >
                <Sparkles aria-hidden="true" className="size-4 shrink-0" strokeWidth={1.75} />
                <p className="whitespace-nowrap text-[length:var(--text-label)] leading-[1.5]">{tag}</p>
              </motion.div>
            )}
            {title && (
              <MakroTitle text={title} className="max-w-[16em] text-[length:var(--text-h1)] leading-[1.2] tracking-[-0.04em]" />
            )}
            {description && (
              <motion.p
                initial={reduce ? false : { opacity: 0, y: 72 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={SPRING}
                className="max-w-[36em] text-balance text-[length:var(--text-body-lg)] leading-[1.5] text-muted-foreground"
              >
                {description}
              </motion.p>
            )}
          </div>
        )}

        {imageSrc && (
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={SPRING}
            className="overflow-hidden rounded-[var(--radius-card)] bg-card p-3 shadow-md"
          >
            <Media
              src={imageSrc}
              alt={imageAlt ?? title ?? ""}
              loading="lazy"
              decoding="async"
              className="aspect-[16/9] w-full rounded-[calc(var(--radius-card)-6px)] object-cover max-h-[28rem]"
            />
          </motion.div>
        )}

        <ul
          style={{ "--cols": columns } as CSSProperties}
          className={cn(
            "grid gap-[clamp(0.75rem,1.2vw,1rem)] lg:grid-cols-[repeat(var(--cols),minmax(0,1fr))]",
            count > 1 && "grid-cols-2",
          )}
        >
          {items.map((item, index) => {
            const displayValue = `${item.value}${item.suffix ?? ""}`;
            return (
              <motion.li
                key={index}
                initial={reduce ? false : { opacity: 0, y: 48 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ ...SPRING, delay: (index % columns) * 0.1 }}
                className={cn(
                  "relative isolate flex min-w-0 flex-col justify-between gap-[clamp(1.5rem,3vw,3rem)] overflow-hidden rounded-[var(--radius-card)] p-[clamp(1.25rem,2.5vw,2rem)] shadow-xs",
                  index % 4 === 1 ? "bg-accent text-accent-foreground" : index % 4 === 2 ? "bg-deep text-deep-foreground" : "bg-card text-card-foreground",
                  count > 1 && count % 2 === 1 && index === count - 1 && "col-span-2 lg:col-span-1",
                )}
              >
                {index % 4 === 2 && (
                  <div aria-hidden="true" className="pointer-events-none absolute -right-[30%] -top-[40%] -z-1 aspect-square w-[120%] rounded-full bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--accent)_28%,transparent),transparent)]" />
                )}
                <MakroCounter
                  value={displayValue}
                  className={cn(
                    "whitespace-nowrap text-[length:var(--text-h1)] leading-none tracking-[-0.04em] tabular-nums font-medium",
                    index % 4 === 2 && "text-accent",
                  )}
                />
                <p className={cn("text-[length:var(--text-body)] leading-[1.5] [overflow-wrap:anywhere]", index % 4 === 1 ? "text-accent-foreground/80" : index % 4 === 2 ? "text-deep-foreground/75" : "text-muted-foreground")}>
                  {item.label}
                </p>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
