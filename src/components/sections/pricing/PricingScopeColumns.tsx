import { Check } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import MakroTitle from "@/components/kit/MakroTitle";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

const SPRING = { type: "spring", bounce: 0.2, duration: 1 } as const;
const HEADER_VIEW = { once: true, margin: "0px 0px -8% 0px" } as const;
const ITEM_VIEW = { once: true, margin: "0px 0px -10% 0px" } as const;

type Spec = { label: string; value: string };

type Plan = {
  title: string;
  description?: string;
  price: string;
  period?: string;
  specs?: Spec[];
  button?: { text: string; href: string };
};

type PricingScopeColumnsProps = {
  tag?: string;
  title?: string;
  description?: string;
  items?: Plan[];
  ariaLabel?: string;
  className?: string;
};

export default function PricingScopeColumns({
  tag = "04 / Preise",
  title = "Transparente Pläne für Artists & Studios.",
  description = "14 Tage unverbindlich kostenlos testen. Keine Kreditkarte erforderlich.",
  items = [],
  ariaLabel,
  className,
}: PricingScopeColumnsProps) {
  const reduce = useReducedMotion();
  const count = items.length;
  const cols = count === 1 ? "lg:grid-cols-1" : count === 2 ? "lg:grid-cols-2" : count === 3 ? "lg:grid-cols-3" : "lg:grid-cols-2 xl:grid-cols-4";

  return (
    <section aria-label={ariaLabel ?? title} className={cn("relative py-[var(--section-space)] text-foreground", className)}>
      <div className="mx-auto flex w-[var(--container)] flex-col items-center">
        {tag && (
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={HEADER_VIEW}
            transition={SPRING}
            className="rounded-full bg-secondary px-3.5 py-1 text-[length:var(--text-label)] leading-[1.5] text-secondary-foreground whitespace-nowrap"
          >
            {tag}
          </motion.p>
        )}
        {title && (
          <MakroTitle
            text={title}
            className="mt-5 max-w-[18em] text-center text-[length:var(--text-h1)] leading-[1.2] tracking-[var(--heading-tracking)]"
          />
        )}
        {description && (
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 72 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={HEADER_VIEW}
            transition={SPRING}
            className="mt-5 max-w-[30em] text-center text-[length:var(--text-body-lg)] leading-[1.5] text-muted-foreground text-balance"
          >
            {description}
          </motion.p>
        )}
        <div className="mt-[clamp(2.5rem,5vw,3.5rem)] w-full">
          <ul className={cn("grid grid-cols-1 gap-[var(--gap)]", cols, count === 1 && "mx-auto max-w-[36rem]")}>
            {items.map((plan, index) => (
              <motion.li
                key={`${index}-${plan.title}`}
                initial={reduce ? false : { opacity: 0, y: 48 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={ITEM_VIEW}
                transition={{ ...SPRING, delay: 0.1 + Math.min(index, 3) * 0.08 }}
                className={cn(
                  "flex min-w-0 flex-col rounded-[var(--radius-card)] bg-card text-card-foreground p-[clamp(1.5rem,2.6vw,2.25rem)] shadow-xs",
                  index === 1 && "ring-2 ring-accent"
                )}
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-[length:calc(var(--text-h3)*0.85)] leading-[1.4] tracking-[-0.02em] font-medium [overflow-wrap:anywhere]">{plan.title}</h3>
                  {index === 1 && (
                    <span className="rounded-full bg-accent px-2.5 py-0.5 text-xs font-medium text-accent-foreground">Empfohlen</span>
                  )}
                </div>
                {plan.description && (
                  <p className="mt-2 max-w-[24em] text-[length:var(--text-body)] leading-[1.5] text-muted-foreground">{plan.description}</p>
                )}
                <div className="mt-[clamp(1.5rem,3vw,2.5rem)] flex flex-col gap-1">
                  <p className="text-[length:calc(var(--text-h1)*0.86)] leading-[1.1] tracking-[-0.04em] font-medium [overflow-wrap:anywhere]">
                    {plan.price}
                  </p>
                  {plan.period && <p className="text-[length:var(--text-small)] leading-[1.5] text-muted-foreground">{plan.period}</p>}
                </div>
                {plan.button && (
                  <a
                    href={plan.button.href}
                    className={cn(index === 1 ? "btn-primary" : "btn-secondary bg-background text-foreground", "mt-[clamp(1.25rem,2.4vw,2rem)] w-full")}
                  >
                    {plan.button.text}
                  </a>
                )}
                {plan.specs && plan.specs.length > 0 && (
                  <ul className="mt-[clamp(1.25rem,2.4vw,2rem)] flex flex-col">
                    {plan.specs.map((spec, specIndex) => (
                      <li key={`${specIndex}-${spec.label}`} className="flex items-start justify-between gap-3 border-b border-border py-3 last:border-b-0">
                        <span className="text-[length:var(--text-small)] leading-[1.5] text-muted-foreground">{spec.label}</span>
                        <div className="flex items-center gap-1.5 text-right font-medium">
                          <Check aria-hidden="true" className="size-3.5 text-accent-foreground shrink-0" strokeWidth={2} />
                          <span className="text-[length:var(--text-body)] leading-[1.5] [overflow-wrap:anywhere]">{spec.value}</span>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
