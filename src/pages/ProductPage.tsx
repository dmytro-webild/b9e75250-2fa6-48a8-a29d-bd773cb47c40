import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Check, Download, FileText, HelpCircle, Mail, MessageSquare, ShieldCheck, Sparkles } from "lucide-react";
import MakroTitle from "@/components/kit/MakroTitle";
import Media from "@/components/kit/Media";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export interface ProductData {
  id: string;
  title: string;
  tagline: string;
  price: string;
  originalPrice?: string;
  buyUrl: string;
  coverImage: string;
  sampleImages: {
    title: string;
    description: string;
    src: string;
  }[];
  features: {
    icon: string;
    title: string;
    count: string;
    description: string;
  }[];
  targetAudience: string;
  supportEmail: string;
}

const defaultProduct: ProductData = {
  id: "2027-job-ready-kit",
  title: "The 2027 Job-Ready Kit",
  tagline: "From your first application to your first interview.",
  price: "₹199",
  buyUrl: "https://superprofile.bio/vp/2027-job-ready-kit",
  coverImage: "https://storage.googleapis.com/webild/users/user_3NHnVMRfWX3sTsU11Kv85EnW99f/uploaded-1796981014430-jzbnkhoc.png",
  sampleImages: [
    {
      title: "Kit Cover",
      description: "Overview of all 3 core deliverables included in the bundle.",
      src: "https://storage.googleapis.com/webild/users/user_3NHnVMRfWX3sTsU11Kv85EnW99f/uploaded-1796981014430-jzbnkhoc.png",
    },
    {
      title: "100 Interview Q&As",
      description: "Sample answers you can adapt for technical, HR, and behavioral interviews.",
      src: "https://storage.googleapis.com/webild/users/user_3NHnVMRfWX3sTsU11Kv85EnW99f/uploaded-1796981014429-y7coh56z.png",
    },
    {
      title: "18 Message Templates",
      description: "Ready-to-use scripts for job applications, referrals, and follow-ups.",
      src: "https://storage.googleapis.com/webild/users/user_3NHnVMRfWX3sTsU11Kv85EnW99f/uploaded-1796981014427-xg5kqnoq.png",
    },
  ],
  features: [
    {
      icon: "file",
      title: "5 editable Word resume templates",
      count: "5 Templates",
      description: "Standardized resume layouts ready to customize for your target roles in Word and PDF formats.",
    },
    {
      icon: "help",
      title: "100 Interview Q&As",
      count: "100 Questions",
      description: "Comprehensive sample answers tailored for early-career interviews and screening rounds.",
    },
    {
      icon: "message",
      title: "18 Message Templates",
      count: "18 Scripts",
      description: "Ready-to-use copy for job applications, cold emails, referral requests, and interview follow-ups.",
    },
  ],
  targetAudience: "Students, freshers, and early-career job-seekers in India looking to stand out.",
  supportEmail: "guganexin@gmail.com",
};

interface ProductPageProps {
  product?: ProductData;
}

const spring = { type: "spring", bounce: 0.2, duration: 1 } as const;

export default function ProductPage({ product = defaultProduct }: ProductPageProps) {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const reduce = useReducedMotion();

  return (
    <div className="relative isolate min-h-svh bg-background pb-[var(--section-space)] pt-[clamp(6.5rem,9vw,8.5rem)] text-foreground">
      {/* Product Hero Section */}
      <section className="mx-auto w-[var(--container)]">
        <div className="grid grid-cols-1 items-start gap-[clamp(2rem,4vw,3.5rem)] lg:grid-cols-12">
          {/* Left: Interactive Media Viewer & Thumbnails */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            <div className="relative overflow-hidden rounded-[var(--radius-card)] border border-border/60 bg-card p-[clamp(0.75rem,1.5vw,1rem)] shadow-xl">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[var(--radius-image)] bg-muted/30">
                <Media
                  src={product.sampleImages[activeImageIndex].src}
                  alt={product.sampleImages[activeImageIndex].title}
                  className="h-full w-full object-contain transition-all duration-300"
                />
              </div>

              <div className="mt-3 flex items-center justify-between px-2 py-1 text-[length:var(--text-small)] text-muted-foreground font-mono">
                <span className="font-semibold text-foreground">
                  {product.sampleImages[activeImageIndex].title}
                </span>
                <span>
                  {activeImageIndex + 1} of {product.sampleImages.length} previews
                </span>
              </div>
            </div>

            {/* Thumbnail Selectors */}
            <div className="grid grid-cols-3 gap-3">
              {product.sampleImages.map((img, idx) => (
                <button
                  key={img.title}
                  type="button"
                  onClick={() => setActiveImageIndex(idx)}
                  className={cn(
                    "group relative flex flex-col gap-2 rounded-[var(--radius-card)] border p-2 text-left transition-all duration-300",
                    activeImageIndex === idx
                      ? "border-accent bg-accent/15 ring-1 ring-accent"
                      : "border-border/60 bg-card hover:border-border"
                  )}
                >
                  <div className="aspect-[4/3] w-full overflow-hidden rounded-[var(--radius-image)] bg-muted/30">
                    <Media
                      src={img.src}
                      alt={img.title}
                      className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <span className="line-clamp-1 text-xs font-mono text-card-foreground">
                    {img.title}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Right: Product Details & Purchase Card */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={spring}
            className="lg:col-span-5 flex flex-col gap-6 rounded-[var(--radius-card)] border border-border/60 bg-card p-[clamp(1.5rem,3vw,2.5rem)] text-card-foreground shadow-xl"
          >
            <div className="flex flex-col gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <a
                  href="/#catalog"
                  className="rounded-full bg-secondary px-3.5 py-1 text-xs font-mono tracking-wider text-secondary-foreground transition-opacity hover:opacity-80"
                >
                  GUGANEX Catalog
                </a>
                <span className="rounded-full bg-accent/20 px-3 py-1 font-mono text-xs font-semibold text-accent-foreground flex items-center gap-1.5">
                  <Sparkles className="size-3.5 text-accent" /> Instant Download
                </span>
              </div>

              <MakroTitle
                tag="h1"
                text={product.title}
                immediate
                className="mt-1 text-[length:var(--text-h2)] leading-[var(--heading-leading)] tracking-[var(--heading-tracking)]"
              />

              <p className="text-[length:var(--text-body-lg)] text-muted-foreground leading-relaxed">
                {product.tagline}
              </p>
            </div>

            {/* Price block */}
            <div className="flex items-baseline gap-3 border-y border-border/60 py-4">
              <span className="font-[family-name:var(--font-heading)] text-4xl font-semibold tracking-[var(--heading-tracking)] text-foreground">
                {product.price}
              </span>
              <span className="ml-auto rounded-full bg-background px-3 py-1 text-xs font-mono text-muted-foreground border border-border">
                One-time price
              </span>
            </div>

            {/* Included highlights list */}
            <div className="flex flex-col gap-3">
              <h2 className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
                What you will get:
              </h2>
              <ul className="flex flex-col gap-2.5 text-[length:var(--text-body)] text-card-foreground">
                <li className="flex items-start gap-2.5">
                  <Check className="size-4 shrink-0 text-accent mt-0.5" />
                  <span><strong>5 editable Word resume templates</strong> (Standardized & ready to customize)</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="size-4 shrink-0 text-accent mt-0.5" />
                  <span><strong>100 Interview Q&As</strong> (Sample answers you can adapt)</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="size-4 shrink-0 text-accent mt-0.5" />
                  <span><strong>18 Message Templates</strong> (Applications, referrals & follow-ups)</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="size-4 shrink-0 text-accent mt-0.5" />
                  <span>Includes an interview rehearsal worksheet. Download one ZIP with Word, PDF, and text files.</span>
                </li>
              </ul>
            </div>

            {/* Purchase CTA Button */}
            <div className="flex flex-col gap-3 pt-2">
              <a
                href={product.buyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary btn-lg w-full text-center"
              >
                <span>Get the Kit · {product.price}</span>
              </a>

              <p className="text-center text-xs text-muted-foreground flex items-center justify-center gap-1.5 font-mono">
                <ShieldCheck className="size-4 text-accent" />
                Secure checkout via SuperProfile. Instant access link after payment.
              </p>
            </div>

            {/* Support info */}
            <div className="rounded-[var(--radius-image)] bg-background/60 border border-border/40 p-3 text-xs text-muted-foreground flex items-center gap-2.5">
              <Mail className="size-4 text-accent shrink-0" />
              <span>
                Support email:{" "}
                <a href={`mailto:${product.supportEmail}`} className="text-foreground underline hover:text-accent font-mono">
                  {product.supportEmail}
                </a>
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Detailed What's Inside Section */}
      <section id="whats-inside" className="mx-auto mt-[var(--section-space)] w-[var(--container)]">
        <div className="mx-auto max-w-[44rem] text-center flex flex-col items-center gap-4">
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={spring}
            className="rounded-full bg-secondary px-4 py-1 text-[length:var(--text-label)] text-secondary-foreground tracking-[var(--label-tracking)]"
          >
            Complete Package Breakdown
          </motion.p>
          <MakroTitle
            text="Everything inside the kit"
            className="text-[length:var(--text-h1)] leading-[var(--heading-leading)] tracking-[var(--heading-tracking)]"
          />
          <p className="text-muted-foreground text-[length:var(--text-body-lg)] max-w-[32rem]">
            Built specifically for students, freshers, and early-career job-seekers in India.
          </p>
        </div>

        <div className="mt-[clamp(2.5rem,5vw,3.5rem)] grid grid-cols-1 md:grid-cols-3 gap-[var(--gap)]">
          {product.features.map((feat, i) => (
            <motion.div
              key={feat.title}
              initial={reduce ? false : { opacity: 0, y: 48 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -8% 0px" }}
              transition={{ ...spring, delay: i * 0.1 }}
              className="flex flex-col gap-4 rounded-[var(--radius-card)] bg-card p-[clamp(1.5rem,2.5vw,2rem)] border border-border/60 text-card-foreground shadow-sm hover:border-border transition-all"
            >
              <div className="flex items-center justify-between">
                <div className="flex size-12 items-center justify-center rounded-[var(--radius-image)] bg-accent/20 text-accent">
                  {feat.icon === "file" && <FileText className="size-6" />}
                  {feat.icon === "help" && <HelpCircle className="size-6" />}
                  {feat.icon === "message" && <MessageSquare className="size-6" />}
                </div>
                <span className="rounded-full bg-background border border-border/60 px-3 py-1 font-mono text-xs text-muted-foreground">
                  {feat.count}
                </span>
              </div>

              <div>
                <h3 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] font-semibold leading-[1.3] text-card-foreground">
                  {feat.title}
                </h3>
                <p className="mt-2 text-[length:var(--text-body)] text-muted-foreground leading-relaxed">
                  {feat.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Buyer Guarantee & Instant Access Dark Section */}
      <section className="mx-auto mt-[var(--section-space)] w-[var(--container)]">
        <div data-button="lime" className="relative isolate overflow-hidden rounded-[var(--radius-card)] bg-deep p-[clamp(2.5rem,5vw,4.5rem)] text-center text-deep-foreground shadow-2xl">
          <Media
            src={product.coverImage}
            alt=""
            aria-hidden="true"
            data-wash=""
            className="pointer-events-none absolute inset-0 -z-2 size-full scale-[1.4] object-cover blur-[56px] saturate-[0.6]"
          />
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-1 bg-linear-to-b from-black/60 via-black/40 to-black/65" />

          <div className="mx-auto max-w-[38rem] flex flex-col items-center gap-5">
            <div className="flex size-14 items-center justify-center rounded-full bg-accent/20 text-accent">
              <Download className="size-7" />
            </div>

            <MakroTitle
              text="Ready to stand out in your job applications?"
              className="text-[length:var(--text-h1)] text-white leading-[1.2]"
            />

            <p className="text-white/80 text-[length:var(--text-body-lg)] leading-relaxed">
              Get instant download access to 5 editable Word resume templates, 100 interview Q&As, and 18 message templates for only ₹199. Includes an interview rehearsal worksheet. Download one ZIP with Word, PDF, and text files.
            </p>

            <a
              href={product.buyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary btn-lime btn-lg mt-2 sm:min-w-[14rem]"
            >
              <span>Get the Kit · {product.price}</span>
            </a>

            <p className="text-xs font-mono text-white/60 mt-2">
              Questions? Reach out to support at{" "}
              <a href={`mailto:${product.supportEmail}`} className="underline text-white hover:text-accent">
                {product.supportEmail}
              </a>
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
