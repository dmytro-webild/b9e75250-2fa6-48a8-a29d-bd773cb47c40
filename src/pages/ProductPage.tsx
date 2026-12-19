import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  CheckCircle2,
  Download,
  FileSpreadsheet,
  FileText,
  HelpCircle,
  Linkedin,
  Mail,
  MessageSquare,
  ShieldCheck,
  Sparkles,
  Zap,
  Folder,
  BookOpen,
  ArrowRight,
  Layers,
  Users,
  AlertCircle
} from "lucide-react";
import Media from "@/components/kit/Media";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export interface ProductAsset {
  title: string;
  category: string;
  description: string;
  src: string;
  alt: string;
}

const productAssets: ProductAsset[] = [
  {
    title: "Toolkit Overview & Cover",
    category: "Full Kit 2.0",
    description: "Complete overview of all 8 career collections, 45 digital files, and 1 ZIP package.",
    src: "https://storage.googleapis.com/webild/users/user_3NHnVMRfWX3sTsU11Kv85EnW99f/uploaded-1797681651531-uef34g6h.png",
    alt: "GUGANEX The 2027 Job-Ready Kit 2.0 cover graphic showing laptop with toolkit overview and feature list",
  },
  {
    title: "Premium Resume Collection",
    category: "Resumes (15 Formats)",
    description: "15 editable Word resume templates with role-specific sample content + 15 PDF previews.",
    src: "https://storage.googleapis.com/webild/users/user_3NHnVMRfWX3sTsU11Kv85EnW99f/uploaded-1797681651533-okuimb8k.png",
    alt: "15 editable Word resume templates with role-specific samples for IT, engineering, management, HR, marketing, finance, design and freshers",
  },
  {
    title: "Interview & Placement Prep",
    category: "200 Q&As & Workbook",
    description: "200 HR, technical, and behavioral Q&As with sample answers plus placement workbook.",
    src: "https://storage.googleapis.com/webild/users/user_3NHnVMRfWX3sTsU11Kv85EnW99f/uploaded-1797681651536-qzf4ic94.png",
    alt: "200 interview Q&As handbook, STAR method examples, placement workbook with aptitude practice, and flashcard question cards",
  },
  {
    title: "Career Guides & Outreach",
    category: "40 Messages & Cover Letters",
    description: "40 recruiter message scripts, 10 cover letter templates, and LinkedIn Profile Mastery.",
    src: "https://storage.googleapis.com/webild/users/user_3NHnVMRfWX3sTsU11Kv85EnW99f/uploaded-1797681651538-r4pg1kzv.png",
    alt: "LinkedIn profile mastery guide, 40 recruiter message templates, 10 cover letter templates, and salary negotiation guide",
  },
  {
    title: "Job Search Dashboard & Tools",
    category: "Excel & AI Prompts",
    description: "Editable Excel job tracking dashboard, 30-day action plan, 50 AI prompts, and 3 portfolios.",
    src: "https://storage.googleapis.com/webild/users/user_3NHnVMRfWX3sTsU11Kv85EnW99f/uploaded-1797681651539-quqsgvsn.png",
    alt: "Editable Excel job search tracking dashboard, 30-day action plan, 50 AI career prompts, and portfolio templates",
  },
];

const exactDeliverables = [
  {
    title: "15 Editable Word Resume Templates",
    detail: "Standardized MS Word (.docx) resume templates pre-filled with role-specific sample content for IT & Software, Engineering, Business, HR, Marketing, Finance, Design, and Freshers.",
    badge: "15 Word + 15 PDF",
    icon: FileText,
  },
  {
    title: "200 Interview Q&As & STAR Framework",
    detail: "Comprehensive interview Q&As covering HR, technical screening, and behavioral rounds with sample answers structured using the STAR framework.",
    badge: "200 Answers",
    icon: HelpCircle,
  },
  {
    title: "40 Recruiter Message Templates",
    detail: "Copyable scripts for cold LinkedIn outreach, job application emails, referral requests, follow-ups, and interview scheduling.",
    badge: "40 Scripts",
    icon: MessageSquare,
  },
  {
    title: "10 Cover Letter Templates & Communication Guide",
    detail: "Tailored cover letter formats and written communication guidelines to pair with your job applications.",
    badge: "10 Templates",
    icon: BookOpen,
  },
  {
    title: "LinkedIn Profile Mastery Guide",
    detail: "Step-by-step guide to optimize your LinkedIn profile headline, about section, skills, and recruiter visibility.",
    badge: "Profile Guide",
    icon: Linkedin,
  },
  {
    title: "100 Aptitude, Logical & Verbal Practice Questions",
    detail: "Placement practice questions complete with detailed, step-by-step explained solutions for campus drive screenings.",
    badge: "100 Solved Qs",
    icon: Zap,
  },
  {
    title: "Editable Excel Job Search Dashboard",
    detail: "Interactive Excel (.xlsx) spreadsheet to track application statuses, target companies, follow-up dates, and contact logs.",
    badge: "Excel Tracker",
    icon: FileSpreadsheet,
  },
  {
    title: "30-Day Job-Ready Action Plan",
    detail: "Day-by-day structured execution challenge to transform your profile and job application routine in one month.",
    badge: "30-Day Plan",
    icon: CheckCircle2,
  },
  {
    title: "50 Copyable AI Career Prompts",
    detail: "Ready-to-use prompts for ChatGPT and Claude to polish bullet points, draft emails, and simulate interview rounds.",
    badge: "50 AI Prompts",
    icon: Sparkles,
  },
  {
    title: "3 Editable Portfolio Templates",
    detail: "Clean portfolio layout templates to showcase your project work, code samples, and case studies to hiring managers.",
    badge: "3 Formats",
    icon: Layers,
  },
];

const spring = { type: "spring", bounce: 0.15, duration: 0.8 } as const;

export default function ProductPage() {
  const [activeAssetIndex, setActiveAssetIndex] = useState(0);
  const reduce = useReducedMotion();
  const buyUrl = "https://superprofile.bio/vp/2027-job-ready-kit";
  const price = "₹199";

  const currentAsset = productAssets[activeAssetIndex];

  return (
    <div className="relative isolate min-h-svh bg-[#FDFBF7] text-[#1A1816] font-sans pt-[clamp(4.5rem,6vw,6.5rem)] pb-24 selection:bg-[#E86A24]/20 selection:text-[#E86A24]">
      {/* Editorial Header & Hero Banner */}
      <section className="mx-auto w-[var(--container)]">
        <div className="border-b border-[#E6E1DA] pb-6 mb-8 sm:pb-8 sm:mb-10">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-3 sm:mb-4">
            <div className="flex items-center gap-2">
              <span className="inline-block size-2 rounded-full bg-[#E86A24]" />
              <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#7C756B]">
                Official Digital Edition
              </span>
            </div>
            <div className="flex items-center gap-2 font-mono text-xs text-[#7C756B]">
              <Folder className="size-3.5 text-[#E86A24]" />
              <span>45 Files · 8 Collections · 1 ZIP</span>
            </div>
          </div>

          <h1 className="font-serif text-[length:clamp(2.25rem,4.5vw,4.25rem)] font-normal leading-[1.1] tracking-tight text-[#1A1816]">
            From Campus to Career.
          </h1>
          <p className="mt-2 sm:mt-3 font-serif italic text-[length:var(--text-h3)] text-[#635C52]">
            GUGANEX — The 2027 Job-Ready Kit 2.0
          </p>

          <p className="mt-3 sm:mt-4 max-w-[48rem] text-[length:var(--text-body-lg)] leading-relaxed text-[#4A443D]">
            Build your resume, practise for interviews and organise your job search in one practical digital toolkit.
          </p>

          {/* Top Product CTA (Visible without scrolling on mobile) */}
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <a
              href={buyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center gap-2 rounded-xl bg-[#1A1816] px-6 py-3.5 font-mono text-xs sm:text-sm font-medium text-white transition-all hover:bg-[#E86A24] active:scale-[0.99] text-center"
            >
              <span>Get the Kit · {price}</span>
              <ArrowRight className="size-4 group-hover:translate-x-1 transition-transform" />
            </a>
            <span className="font-mono text-xs text-[#7C756B] flex items-center gap-1.5">
              <ShieldCheck className="size-4 text-[#E86A24]" />
              Instant Digital Download
            </span>
          </div>
        </div>

        {/* Main Editorial Grid: Gallery (Left 7 cols) & Purchase Panel (Right 5 cols) */}
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Product Gallery Viewer */}
          <div className="lg:col-span-7 flex flex-col gap-5">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#E86A24]">
                Illustrative product showcases
              </span>
              <span className="font-mono text-xs text-[#7C756B]">
                Graphic {activeAssetIndex + 1} of {productAssets.length}
              </span>
            </div>

            {/* Main Stage Image */}
            <div className="relative overflow-hidden rounded-2xl border border-[#E6E1DA] bg-white p-3 shadow-xs">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#FAF7F2]">
                <Media
                  src={currentAsset.src}
                  alt={currentAsset.alt}
                  className="h-full w-full object-contain transition-all duration-300"
                />
              </div>

              {/* Stage Caption Bar */}
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#F0ECE6] px-2 pt-3 font-mono text-xs text-[#7C756B]">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-[#1A1816]">{currentAsset.title}</span>
                  <span className="rounded-full bg-[#FAF7F2] border border-[#E6E1DA] px-2 py-0.5 text-[11px] text-[#595248]">
                    {currentAsset.category}
                  </span>
                </div>
                <span>
                  Illustrative showcase {activeAssetIndex + 1} of {productAssets.length}
                </span>
              </div>
            </div>

            {/* Asset Thumbnails List */}
            <div className="grid grid-cols-5 gap-2 sm:gap-3">
              {productAssets.map((asset, idx) => (
                <button
                  key={asset.title}
                  type="button"
                  onClick={() => setActiveAssetIndex(idx)}
                  className={cn(
                    "group relative flex flex-col gap-1.5 rounded-xl border p-1.5 text-left transition-all duration-200 cursor-pointer",
                    activeAssetIndex === idx
                      ? "border-[#E86A24] bg-[#E86A24]/10 ring-2 ring-[#E86A24]/30"
                      : "border-[#E6E1DA] bg-white hover:border-[#CFC8BE]"
                  )}
                >
                  <div className="aspect-[4/3] w-full overflow-hidden rounded-lg bg-[#FAF7F2]">
                    <Media
                      src={asset.src}
                      alt={asset.alt}
                      className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <span className="line-clamp-1 font-mono text-[10px] sm:text-xs text-[#4A443D] text-center">
                    {asset.category}
                  </span>
                </button>
              ))}
            </div>

            {/* Current Asset Detailed Caption */}
            <div className="rounded-xl border border-[#E6E1DA] bg-[#FAF7F2] p-4 text-xs text-[#595248]">
              <span className="font-semibold text-[#1A1816]">Illustrative product showcase detail: </span>
              {currentAsset.description}
            </div>
          </div>

          {/* Right Column: Editorial Purchasing Box */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={spring}
            className="lg:col-span-5 flex flex-col gap-6 rounded-2xl border border-[#E6E1DA] bg-white p-6 sm:p-8 shadow-sm"
          >
            {/* Header info */}
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2">
                <span className="rounded-full bg-[#E86A24]/10 px-3 py-1 font-mono text-xs font-semibold text-[#E86A24] flex items-center gap-1.5">
                  <Sparkles className="size-3.5 text-[#E86A24]" /> Instant Digital Download
                </span>
              </div>
              <h2 className="font-serif text-2xl font-normal text-[#1A1816]">
                GUGANEX — The 2027 Job-Ready Kit 2.0
              </h2>
              <p className="text-xs text-[#7C756B] font-mono">
                Single ZIP package containing 45 customizable career files.
              </p>
            </div>

            {/* Price section */}
            <div className="flex items-baseline justify-between border-y border-[#E6E1DA] py-5">
              <div>
                <div className="flex items-baseline gap-2">
                  <span className="font-serif text-4xl font-medium text-[#1A1816] tracking-tight">
                    {price}
                  </span>
                  <span className="text-xs text-[#7C756B] font-mono">INR</span>
                </div>
                <p className="text-xs text-[#595248] mt-1">One-time payment · Digital download</p>
              </div>
              <span className="rounded-full bg-[#FAF7F2] border border-[#E6E1DA] px-3 py-1 font-mono text-xs text-[#595248]">
                No subscription
              </span>
            </div>

            {/* Key Deliverable Summary Checklist */}
            <div className="flex flex-col gap-3">
              <h3 className="font-mono text-xs uppercase tracking-wider text-[#7C756B]">
                Included inside this release:
              </h3>
              <ul className="flex flex-col gap-2.5 text-xs sm:text-sm text-[#3B3733]">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="size-4 shrink-0 text-[#E86A24] mt-0.5" />
                  <span><strong>15 Editable Word Resume Templates</strong> + 15 PDF previews</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="size-4 shrink-0 text-[#E86A24] mt-0.5" />
                  <span><strong>200 Interview Q&As</strong> with STAR method framework</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="size-4 shrink-0 text-[#E86A24] mt-0.5" />
                  <span><strong>40 Recruiter Message Templates</strong> & outreach scripts</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="size-4 shrink-0 text-[#E86A24] mt-0.5" />
                  <span><strong>10 Cover Letters & LinkedIn Profile Mastery Guide</strong></span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="size-4 shrink-0 text-[#E86A24] mt-0.5" />
                  <span><strong>100 Aptitude & Verbal Practice Questions</strong> with solutions</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="size-4 shrink-0 text-[#E86A24] mt-0.5" />
                  <span><strong>Editable Excel Job Tracker, 30-Day Plan & 50 AI Prompts</strong></span>
                </li>
              </ul>
            </div>

            {/* Purchase CTA */}
            <div className="flex flex-col gap-3 pt-2">
              <a
                href={buyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-2 rounded-xl bg-[#1A1816] px-6 py-4 font-mono text-sm font-medium text-white transition-all hover:bg-[#E86A24] active:scale-[0.99] text-center"
              >
                <span>Get the Kit · {price}</span>
                <ArrowRight className="size-4 group-hover:translate-x-1 transition-transform" />
              </a>

              <p className="text-center text-xs text-[#7C756B] flex items-center justify-center gap-1.5 font-mono">
                <ShieldCheck className="size-4 text-[#E86A24]" />
                Direct checkout via SuperProfile. Instant download after payment.
              </p>
            </div>

            {/* Support box & Target Audience note */}
            <div className="flex flex-col gap-2.5">
              <div className="rounded-xl bg-[#FAF7F2] border border-[#E6E1DA] p-3 text-xs text-[#595248] flex items-center gap-2">
                <Users className="size-4 text-[#E86A24] shrink-0" />
                <span>
                  <strong>Designed for:</strong> Students, fresh graduates, campus placement candidates & early-career applicants.
                </span>
              </div>

              <div className="rounded-xl bg-[#FAF7F2] border border-[#E6E1DA] p-3 text-xs text-[#595248] flex items-center gap-2.5">
                <Mail className="size-4 text-[#E86A24] shrink-0" />
                <span>
                  Support email:{" "}
                  <a href="mailto:guganexin@gmail.com" className="text-[#1A1816] font-semibold underline hover:text-[#E86A24] font-mono">
                    guganexin@gmail.com
                  </a>
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Verified Contents List (Editorial Grid) */}
      <section className="mx-auto mt-20 w-[var(--container)]">
        <div className="border-t border-[#E6E1DA] pt-12 mb-10">
          <div className="flex items-center gap-2 mb-2">
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#E86A24]">
              Comprehensive Toolkit Contents
            </span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#1A1816]">
            All 10 Core Deliverables (45 Digital Files)
          </h2>
          <p className="mt-2 text-sm text-[#635C52] max-w-2xl">
            8 specialized career collections bundled into one complete ZIP package for immediate download. No subscriptions or physical shipping.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {exactDeliverables.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={reduce ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                transition={{ ...spring, delay: idx * 0.05 }}
                className="flex flex-col justify-between gap-4 rounded-xl border border-[#E6E1DA] bg-white p-6 transition-all hover:border-[#CFC8BE]"
              >
                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between">
                    <div className="flex size-10 items-center justify-center rounded-lg bg-[#FAF7F2] text-[#E86A24] border border-[#E6E1DA]">
                      <Icon className="size-5" />
                    </div>
                    <span className="font-mono text-xs font-medium rounded-full bg-[#FAF7F2] border border-[#E6E1DA] px-3 py-1 text-[#595248]">
                      {item.badge}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-serif text-lg font-medium text-[#1A1816]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-xs sm:text-sm text-[#595248] leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Package Specification Sheet */}
      <section className="mx-auto mt-20 w-[var(--container)]">
        <div className="rounded-2xl border border-[#E6E1DA] bg-white p-8 sm:p-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-5 flex flex-col gap-3">
              <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#E86A24]">
                Technical Specification
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-normal text-[#1A1816]">
                Package & Delivery Format
              </h2>
              <p className="text-xs sm:text-sm text-[#595248] leading-relaxed">
                Everything is delivered electronically in standard, universally compatible file formats immediately after purchase.
              </p>
            </div>

            <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-4 font-mono text-xs">
              <div className="rounded-xl border border-[#E6E1DA] bg-[#FAF7F2] p-4 flex flex-col gap-1">
                <span className="text-[#7C756B]">Total Collections</span>
                <span className="text-base font-semibold text-[#1A1816]">8 Collections</span>
              </div>

              <div className="rounded-xl border border-[#E6E1DA] bg-[#FAF7F2] p-4 flex flex-col gap-1">
                <span className="text-[#7C756B]">Total Digital Files</span>
                <span className="text-base font-semibold text-[#1A1816]">45 Files</span>
              </div>

              <div className="rounded-xl border border-[#E6E1DA] bg-[#FAF7F2] p-4 flex flex-col gap-1">
                <span className="text-[#7C756B]">Package Type</span>
                <span className="text-base font-semibold text-[#1A1816]">1 ZIP Archive</span>
              </div>

              <div className="rounded-xl border border-[#E6E1DA] bg-[#FAF7F2] p-4 flex flex-col gap-1">
                <span className="text-[#7C756B]">File Formats</span>
                <span className="text-base font-semibold text-[#1A1816]">Word, PDF, Excel, TXT</span>
              </div>

              <div className="rounded-xl border border-[#E6E1DA] bg-[#FAF7F2] p-4 flex flex-col gap-1">
                <span className="text-[#7C756B]">Fulfillment</span>
                <span className="text-base font-semibold text-[#1A1816]">Instant Download</span>
              </div>

              <div className="rounded-xl border border-[#E6E1DA] bg-[#FAF7F2] p-4 flex flex-col gap-1">
                <span className="text-[#7C756B]">Physical Shipping</span>
                <span className="text-base font-semibold text-[#1A1816]">None (Digital Download)</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Target Audience & Mandatory Disclaimer Section */}
      <section className="mx-auto mt-20 w-[var(--container)]">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Target Audience Panel */}
          <div className="md:col-span-6 flex flex-col gap-4 rounded-2xl border border-[#E6E1DA] bg-white p-6 sm:p-8">
            <div className="flex items-center gap-2">
              <Users className="size-4 text-[#E86A24]" />
              <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#E86A24]">
                Target Audience
              </span>
            </div>
            <h2 className="font-serif text-2xl font-normal text-[#1A1816]">
              Who This Kit Is For
            </h2>
            <p className="text-xs sm:text-sm text-[#595248] leading-relaxed">
              GUGANEX — The 2027 Job-Ready Kit 2.0 is specifically designed and pre-structured for:
            </p>
            <ul className="flex flex-col gap-3 pt-1 text-xs sm:text-sm text-[#3B3733]">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="size-4 shrink-0 text-[#E86A24] mt-0.5" />
                <span><strong>Students & Campus Placement Candidates:</strong> Preparing for college recruitment drives, campus placement tests, and screening interviews.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="size-4 shrink-0 text-[#E86A24] mt-0.5" />
                <span><strong>Fresh Graduates:</strong> Building their first professional resume, cover letters, and outreach emails with role-specific samples.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="size-4 shrink-0 text-[#E86A24] mt-0.5" />
                <span><strong>Early-Career Applicants:</strong> Seeking structured templates, LinkedIn profile guides, and Excel job search tracking tools.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="size-4 shrink-0 text-[#E86A24] mt-0.5" />
                <span><strong>Job Seekers in India:</strong> Needing customizable Word resumes, STAR method interview Q&As, and 50 AI career prompts.</span>
              </li>
            </ul>
          </div>

          {/* Mandatory Disclaimer Panel */}
          <div className="md:col-span-6 flex flex-col justify-between gap-4 rounded-2xl border border-[#E6E1DA] bg-[#FAF7F2] p-6 sm:p-8">
            <div className="flex flex-col gap-3.5">
              <div className="flex items-center gap-2">
                <AlertCircle className="size-4 text-[#7C756B]" />
                <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#7C756B]">
                  Terms & Notice
                </span>
              </div>
              <h2 className="font-serif text-2xl font-normal text-[#1A1816]">
                Important Disclaimer
              </h2>
              <div className="flex flex-col gap-3 text-xs sm:text-sm text-[#595248] leading-relaxed">
                <p>
                  <strong>No Guarantee of Employment or Selection:</strong> The 2027 Job-Ready Kit 2.0 provides educational guidance, editable templates, and interview prep materials. Purchase or use of this toolkit does not guarantee job placement, interview selection, salary offers, or ATS (Applicant Tracking System) acceptance.
                </p>
                <p>
                  <strong>Individual Results Depend on Qualifications:</strong> Application outcomes and hiring decisions depend on individual candidate background, skills, company requirements, market conditions, and independent employer evaluations.
                </p>
                <p>
                  <strong>Self-Guided Digital Product:</strong> Delivered instantly as a digital ZIP package (Word, PDF, Excel, TXT). Users customize the pre-filled templates to reflect their authentic experience and qualifications.
                </p>
              </div>
            </div>
            <div className="border-t border-[#E6E1DA] pt-3 font-mono text-[11px] text-[#7C756B]">
              GUGANEX Official Digital Toolkit · Single ₹199 Instant Download
            </div>
          </div>
        </div>
      </section>

      {/* Final Editorial Callout / CTA */}
      <section className="mx-auto mt-20 w-[var(--container)]">
        <div className="rounded-2xl bg-[#1A1816] p-8 sm:p-12 text-white flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="flex flex-col gap-2 max-w-xl">
            <span className="font-mono text-xs text-[#E86A24] font-semibold tracking-wider uppercase">
              Instant Access
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl text-white font-normal">
              Ready to elevate your job search?
            </h2>
            <p className="text-xs sm:text-sm text-white/70">
              Download all 45 files in one ZIP package now for ₹199 one-time.
            </p>
          </div>

          <a
            href={buyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 inline-flex items-center gap-2 rounded-xl bg-[#E86A24] px-8 py-4 font-mono text-sm font-semibold text-white transition-all hover:bg-[#D95A14] active:scale-[0.98]"
          >
            <Download className="size-4" />
            <span>Get the Kit · {price}</span>
          </a>
        </div>
      </section>

      {/* Unobtrusive Mobile Sticky CTA */}
      <div className="fixed bottom-0 inset-x-0 z-50 bg-[#FDFBF7]/95 backdrop-blur-md border-t border-[#E6E1DA] p-3 shadow-lg flex items-center justify-between md:hidden">
        <div className="flex flex-col pl-1">
          <span className="font-serif text-xs font-semibold text-[#1A1816]">The 2027 Job-Ready Kit 2.0</span>
          <span className="font-mono text-xs text-[#E86A24] font-semibold">{price} · Instant Digital Download</span>
        </div>
        <a
          href={buyUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-lg bg-[#1A1816] px-4 py-2 font-mono text-xs font-semibold text-white transition-all hover:bg-[#E86A24]"
        >
          <span>Get the Kit · {price}</span>
          <ArrowRight className="size-3.5" />
        </a>
      </div>
    </div>
  );
}
