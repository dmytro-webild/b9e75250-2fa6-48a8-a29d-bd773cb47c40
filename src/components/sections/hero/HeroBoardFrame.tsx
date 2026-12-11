import { useRef } from "react";
import { motion, useReducedMotion } from "motion/react";
import { List } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import MakroTitle from "@/components/kit/MakroTitle";
import LanyardBadge from "@/components/animation/LanyardBadge";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Button = { text: string; href: string };

type Kpi = { label: string; value: string; delta?: string; trend?: number[] };

type HeroBoardFrameProps = {
  tag?: string;
  title: string;
  description?: string;
  primaryButton?: Button;
  secondaryButton?: Button;
  imageSrc: string;
  imageAlt?: string;
  kpis?: Kpi[];
  introDelay?: number;
  ariaLabel?: string;
  className?: string;
};

const spring = { type: "spring", bounce: 0.2, duration: 1 } as const;

const Spark = ({ points }: { points: number[] }) => {
  const min = Math.min(...points);
  const span = Math.max(...points) - min || 1;
  const d = points.map((p, i) => `${i ? "L" : "M"}${((i / (points.length - 1)) * 100).toFixed(1)} ${(28 - ((p - min) / span) * 24).toFixed(1)}`).join(" ");
  return (
    <svg viewBox="0 0 100 30" preserveAspectRatio="none" aria-hidden="true" className="h-[1.5rem] w-full overflow-visible">
      <path d={`${d} L100 30 L0 30 Z`} className="fill-accent/30" />
      <path d={d} fill="none" strokeWidth={1.5} vectorEffect="non-scaling-stroke" className="stroke-foreground" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
};

const HeroBoardFrame = ({
  tag,
  title,
  description,
  primaryButton,
  secondaryButton,
  imageSrc,
  imageAlt = "",
  kpis = [],
  introDelay = 0,
  ariaLabel,
  className,
}: HeroBoardFrameProps) => {
  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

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
          <motion.div {...appear(24, 0)} className="flex max-w-full items-center gap-[0.5rem] rounded-full bg-card px-[0.875rem] py-[0.375rem] text-card-foreground shadow-sm">
            <List aria-hidden="true" className="size-4 shrink-0 opacity-75" strokeWidth={1.5} />
            <p className="truncate text-[length:var(--text-label)] leading-[1.5] font-mono tracking-wide">{tag}</p>
          </motion.div>
        )}

        <MakroTitle
          tag="h1"
          text={title}
          immediate
          byLine
          delay={introDelay + 0.12}
          className="mt-[clamp(1.25rem,2.4vw,2rem)] max-w-[14em] text-[length:var(--text-display)] leading-[1.2] tracking-[var(--heading-tracking)]"
        />

        {description && (
          <motion.p {...appear(48, 0.45)} className="mt-[clamp(1rem,2vw,1.5rem)] max-w-[32rem] text-balance text-[length:var(--text-body-lg)] leading-[1.5] text-muted-foreground">
            {description}
          </motion.p>
        )}

        {(primaryButton || secondaryButton) && (
          <motion.div {...appear(48, 0.6)} className="mt-[clamp(1.75rem,3vw,2.5rem)] flex flex-wrap items-center justify-center gap-x-[1rem] gap-y-[1.25rem]">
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

      {/* Lanyard Badge Stage in its own dedicated place in the page flow */}
      <motion.div
        {...appear(32, 0.75)}
        className="relative mx-auto mt-[clamp(2.5rem,5vw,4rem)] w-[var(--container)] flex flex-col items-center"
      >
        <LanyardBadge
          imageSrc={imageSrc}
          imageAlt={imageAlt}
          tag={tag}
          title={title}
          description={description}
          strapText={tag ?? title}
          className="my-2"
        />

        <p className="mt-2 text-[length:var(--text-small)] font-mono uppercase tracking-wider text-muted-foreground/80 flex items-center gap-2 select-none pointer-events-none">
          <span className="inline-block size-1.5 rounded-full bg-accent animate-pulse" />
          Interactive: Grab &amp; toss the badge
        </p>

        {kpis.length > 0 && (
          <div className="mt-[clamp(2.5rem,4vw,3.5rem)] grid w-full grid-cols-1 sm:grid-cols-3 gap-[clamp(1rem,1.8vw,1.5rem)] max-w-[56rem]">
            {kpis.slice(0, 3).map((kpi, i) => (
              <motion.div
                key={`${i}-${kpi.label}`}
                initial={reduce ? false : { opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ ...spring, delay: introDelay + 0.9 + i * 0.1 }}
                className="flex flex-col gap-[clamp(0.375rem,0.8vw,0.625rem)] rounded-[var(--radius-card)] bg-card p-[clamp(1rem,1.5vw,1.25rem)] text-card-foreground shadow-[0_1.5rem_3rem_-1.25rem_color-mix(in_srgb,var(--deep)_40%,transparent)] ring-1 ring-border/60"
              >
                <p className="text-[length:var(--text-small)] leading-[1.3] text-muted-foreground">{kpi.label}</p>
                <div className="flex flex-wrap items-center gap-x-[0.5rem] gap-y-[0.25rem]">
                  <p className="font-[family-name:var(--font-heading)] text-[length:clamp(1.25rem,2.2vw,1.75rem)] font-semibold leading-[1.1] tracking-[var(--heading-tracking)]">
                    {kpi.value}
                  </p>
                  {kpi.delta && (
                    <p className="shrink-0 rounded-full bg-accent px-[0.5rem] py-[0.0625rem] font-mono text-[length:0.75rem] leading-[1.5] text-accent-foreground">
                      {kpi.delta}
                    </p>
                  )}
                </div>
                {kpi.trend && kpi.trend.length > 1 && <Spark points={kpi.trend} />}
              </motion.div>
            ))}
          </div>
        )}
      </motion.div>
    </section>
  );
};

export default HeroBoardFrame;
