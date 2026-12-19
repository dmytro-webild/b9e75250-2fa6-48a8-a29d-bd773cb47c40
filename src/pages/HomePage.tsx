import HeroBoardFrame from "@/components/sections/hero/HeroBoardFrame";
import GalleryTiltCards from "@/components/sections/gallery/GalleryTiltCards";
import AboutStatementIconRow from "@/components/sections/about/AboutStatementIconRow";
import FeaturesBentoWidgets from "@/components/sections/features/FeaturesBentoWidgets";
import RaggedRevealMenu from "@/components/showcase/RaggedRevealMenu";
import FaqTrayAccordion from "@/components/sections/faq/FaqTrayAccordion";
import StatementDarkPanelBoard from "@/components/sections/statement/StatementDarkPanelBoard";
import ScrollToneBackdrop from "@/components/kit/ScrollToneBackdrop";
import LoaderChipFill from "@/components/loaders/LoaderChipFill";

export default function HomePage() {
  return (
    <>
      <ScrollToneBackdrop />

      <LoaderChipFill label="GUGANEX" />

      <div id="home" data-webild-section="HeroBoardFrame" data-webild-section-id="HeroBoardFrame-1" data-section="home">
        <HeroBoardFrame
          className="bg-transparent"
          tag="GUGANEX — The 2027 Job-Ready Kit 2.0"
          title="From Campus to Career."
          description="Build your resume, practise for interviews and organise your job search in one practical digital toolkit."
          primaryButton={{
            text: "Get the Kit · ₹199",
            href: "https://superprofile.bio/vp/2027-job-ready-kit"
          }}
          secondaryButton={{
            text: "Explore the Catalog",
            href: "/#catalog"
          }}
          imageSrc="https://storage.googleapis.com/webild/users/user_3NHnVMRfWX3sTsU11Kv85EnW99f/uploaded-1797681651531-uef34g6h.png?_wi=2"
          imageAlt="GUGANEX The 2027 Job-Ready Kit 2.0 cover graphic showing laptop with toolkit overview"
          introDelay={1.2}
          kpis={[]}
        />
      </div>

      <div id="catalog" data-webild-section="GalleryTiltCards" data-webild-section-id="GalleryTiltCards-1" data-section="catalog">
        <GalleryTiltCards
          id="catalog"
          tag="Featured Catalog"
          title="GUGANEX — The 2027 Job-Ready Kit 2.0"
          description="15 editable Word resume templates, 200 interview Q&As, 40 recruiter message scripts, placement workbook, Excel dashboard, and career guides in 1 ZIP."
          linkLabel="View Product Details"
          ariaLabel="GUGANEX Catalog"
          items={[
            {
              title: "GUGANEX — The 2027 Job-Ready Kit 2.0",
              tag: "Job Prep Kit 2.0",
              date: "₹199 · Instant Download",
              description: "15 Editable Resumes, 200 Interview Q&As, 40 Recruiter Messages, 10 Cover Letters, Excel Job Tracker & 100 Practice Questions. Download 45 digital files in 1 ZIP.",
              href: "/product/2027-job-ready-kit",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NHnVMRfWX3sTsU11Kv85EnW99f/uploaded-1797681651531-uef34g6h.png?_wi=3",
              imageAlt: "GUGANEX The 2027 Job-Ready Kit 2.0 Cover"
            }
          ]}
        />
      </div>

      <div id="about" data-webild-section="AboutStatementIconRow" data-webild-section-id="AboutStatementIconRow-1" data-section="about" data-tone="card">
        <AboutStatementIconRow
          className="bg-transparent"
          title="GUGANEX provides job-seekers and early-career applicants across India with 8 practical career collections, 45 digital files, and 1 complete Job-Ready Kit 2.0."
          items={[
            {
              icon: "download",
              title: "Instant delivery",
              description: "Access all 45 digital files in one ZIP archive immediately after purchase."
            },
            {
              icon: "code",
              title: "Structured templates",
              description: "15 editable Word resumes, 200 interview Q&As, 40 recruiter messages, and Excel job search tracker."
            },
            {
              icon: "shield-check",
              title: "Dedicated support",
              description: "Email us anytime at guganexin@gmail.com for prompt assistance with your purchase."
            }
          ]}
        />
      </div>

      <div id="features" data-webild-section="FeaturesBentoWidgets" data-webild-section-id="FeaturesBentoWidgets-1" data-section="features" data-tone="deep" data-gallery>
        <FeaturesBentoWidgets
          className="bg-transparent"
          tag="Kit Highlights"
          title="Everything inside The 2027 Job-Ready Kit 2.0"
          description="8 career collections and 45 digital files packaged into one instant ZIP download for students and freshers."
          backgroundImageSrc="https://storage.googleapis.com/webild/users/user_3NHnVMRfWX3sTsU11Kv85EnW99f/uploaded-1797681651531-uef34g6h.png"
          items={[
            {
              tag: "Resumes",
              title: "15 Editable Resume Templates",
              description: "15 MS Word (.docx) resume formats pre-filled with role-specific sample content + 15 PDF previews and editing guide.",
              value: "15",
              valueLabel: "templates & previews"
            },
            {
              tag: "Q&A Guide",
              title: "200 Interview Q&As",
              description: "Comprehensive sample answers covering HR, technical screening, and behavioral rounds using the STAR method.",
              value: "200",
              valueLabel: "questions & answers"
            },
            {
              tag: "Outreach",
              title: "40 Recruiter Message Templates",
              description: "Ready-to-use copy for job applications, cold emails, referral requests, and interview follow-ups.",
              tags: [
                "Applications",
                "Referrals",
                "Follow-ups",
                "LinkedIn",
                "Email"
              ]
            },
            {
              title: "Premium Resume Collection",
              description: "15 editable Word resume templates for IT, engineering, business, HR, finance, design & freshers.",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NHnVMRfWX3sTsU11Kv85EnW99f/uploaded-1797681651533-okuimb8k.png",
              imageAlt: "15 Editable Word Resume Templates Preview"
            },
            {
              title: "Interview & Placement Prep",
              description: "200 interview Q&As, STAR method examples, placement workbook & 100 practice questions with solutions.",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NHnVMRfWX3sTsU11Kv85EnW99f/uploaded-1797681651536-qzf4ic94.png",
              imageAlt: "200 Interview Q&As and Placement Preparation Workbook Preview"
            },
            {
              title: "Career Guides & Messages",
              description: "LinkedIn Profile Mastery, 40 recruiter message scripts, 10 cover letters & salary negotiation guide.",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NHnVMRfWX3sTsU11Kv85EnW99f/uploaded-1797681651538-r4pg1kzv.png",
              imageAlt: "LinkedIn Mastery and Recruiter Message Templates Preview"
            },
            {
              title: "Dashboard & AI Prompts",
              description: "Editable Excel job search dashboard, 30-day action plan, 50 AI career prompts & 3 portfolio templates.",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NHnVMRfWX3sTsU11Kv85EnW99f/uploaded-1797681651539-quqsgvsn.png",
              imageAlt: "Excel Job Search Dashboard and 30-Day Action Plan Preview"
            },
            {
              title: "Package Specifications",
              description: "Complete job-ready digital toolkit for students, freshers, and early-career applicants in India.",
              rows: [
                {
                  label: "Price",
                  value: "₹199"
                },
                {
                  label: "Format",
                  value: "Word, PDF, Excel, TXT"
                },
                {
                  label: "Files",
                  value: "45 Files (1 ZIP)"
                },
                {
                  label: "Delivery",
                  value: "Instant Download"
                }
              ]
            }
          ]}
        />
      </div>

      <div id="quick-menu" data-webild-section="RaggedRevealMenu" data-webild-section-id="RaggedRevealMenu-1" data-section="quick-menu">
        <RaggedRevealMenu className="bg-transparent" />
      </div>

      <div id="faq" data-webild-section="FaqTrayAccordion" data-webild-section-id="FaqTrayAccordion-1" data-section="faq">
        <FaqTrayAccordion
          tag="FAQ"
          title="Frequently asked"
          highlight="questions"
          items={[
            {
              title: "How do I get the kit after buying?",
              description: "After completing your payment on SuperProfile for ₹199, you get immediate download access on screen and via email."
            },
            {
              title: "What exact contents and file formats are included in Kit 2.0?",
              description: "You receive one ZIP file containing 45 digital files across Word (.docx), PDF, Excel (.xlsx), and TXT formats: 15 editable Word resumes, 15 PDF previews & guide, 200 interview Q&As, 40 recruiter messages, 10 cover letters, LinkedIn guide, 100 aptitude practice questions with solutions, Excel job search dashboard, 30-day action plan, 50 AI prompts, and 3 portfolio templates."
            },
            {
              title: "Who is The 2027 Job-Ready Kit 2.0 designed for?",
              description: "It is built for students, freshers, and early-career job-seekers in India aiming for campus placements, off-campus jobs, and internships."
            },
            {
              title: "Is there any physical shipping or recurring subscription?",
              description: "No physical shipping or recurring subscription. It is a single ₹199 one-time payment for an instant digital ZIP download."
            },
            {
              title: "How can I contact customer support?",
              description: "For any questions or support with your download, email us directly at guganexin@gmail.com."
            }
          ]}
          help={{
            label: "Support",
            title: "Need help with your purchase?",
            description: "Email our support team directly at guganexin@gmail.com for prompt assistance.",
            cta: {
              text: "Email Support",
              href: "mailto:guganexin@gmail.com"
            },
            imageSrc: "https://storage.googleapis.com/webild/users/user_3NHnVMRfWX3sTsU11Kv85EnW99f/uploaded-1797681651531-uef34g6h.png?_wi=4",
            imageAlt: "GUGANEX Support"
          }}
        />
      </div>

      <div id="statement-dark-panel-board-1" data-webild-section="StatementDarkPanelBoard" data-webild-section-id="StatementDarkPanelBoard-1" data-section="statement-dark-panel-board-1">
        <StatementDarkPanelBoard
          title="Get GUGANEX — The 2027 Job-Ready Kit 2.0 today for ₹199"
          primaryCta={{
            text: "Get the Kit · ₹199",
            href: "https://superprofile.bio/vp/2027-job-ready-kit"
          }}
          secondaryCta={{
            text: "Email Support",
            href: "mailto:guganexin@gmail.com"
          }}
          imageSrc="https://storage.googleapis.com/webild/users/user_3NHnVMRfWX3sTsU11Kv85EnW99f/uploaded-1797681651531-uef34g6h.png?_wi=5"
          imageAlt="GUGANEX The 2027 Job-Ready Kit 2.0 Cover"
        />
      </div>
    </>
  );
}
