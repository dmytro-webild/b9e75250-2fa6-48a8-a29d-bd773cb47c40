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
          tag="GUGANEX Digital Kits"
          title="Practical digital kits for work and everyday life."
          description="Essential digital guides, editable career templates, and interview toolkits crafted for job-seekers and freshers across India."
          primaryButton={{
            text: "Explore the Catalog",
            href: "/#catalog"
          }}
          secondaryButton={{
            text: "Get the Kit · ₹199",
            href: "https://superprofile.bio/vp/2027-job-ready-kit"
          }}
          imageSrc="https://storage.googleapis.com/webild/users/user_3NHnVMRfWX3sTsU11Kv85EnW99f/uploaded-1796981014430-jzbnkhoc.png?_wi=1"
          imageAlt="The 2027 Job-Ready Kit Cover"
          introDelay={1.2}
          kpis={[]}
        />
      </div>

      <div id="catalog" data-webild-section="GalleryTiltCards" data-webild-section-id="GalleryTiltCards-1" data-section="catalog">
        <GalleryTiltCards
          id="catalog"
          tag="Featured Catalog"
          title="The 2027 Job-Ready Kit"
          description="The complete job preparation bundle for students and freshers: 5 editable resumes, 100 interview Q&As, and 18 message templates."
          linkLabel="View Product Details"
          ariaLabel="GUGANEX Catalog"
          items={[
            {
              title: "The 2027 Job-Ready Kit",
              tag: "Job Prep Kit",
              date: "₹199 · Instant Download",
              description: "5 Editable Resumes, 100 Interview Q&As with sample answers, and 18 Message Templates for applications & follow-ups. Made for early-career applicants in India.",
              href: "/product/2027-job-ready-kit",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NHnVMRfWX3sTsU11Kv85EnW99f/uploaded-1796981014430-jzbnkhoc.png?_wi=2",
              imageAlt: "The 2027 Job-Ready Kit Cover"
            }
          ]}
        />
      </div>

      <div id="about" data-webild-section="AboutStatementIconRow" data-webild-section-id="AboutStatementIconRow-1" data-section="about" data-tone="card">
        <AboutStatementIconRow
          className="bg-transparent"
          title="GUGANEX provides job-seekers and early-career applicants across India with practical, structured digital toolkits to excel in applications and interviews."
          items={[
            {
              icon: "download",
              title: "Instant delivery",
              description: "Access your PDF guides and editable templates immediately after purchase."
            },
            {
              icon: "code",
              title: "Structured templates",
              description: "100 interview Q&As, 18 message scripts, and 5 editable resume formats ready to use."
            },
            {
              icon: "shield-check",
              title: "Dedicated support",
              description: "Email us anytime at guganexin@gmail.com for assistance with your purchase."
            }
          ]}
        />
      </div>

      <div id="features" data-webild-section="FeaturesBentoWidgets" data-webild-section-id="FeaturesBentoWidgets-1" data-section="features" data-tone="deep" data-gallery>
        <FeaturesBentoWidgets
          className="bg-transparent"
          tag="Kit Highlights"
          title="Everything inside The 2027 Job-Ready Kit"
          description="Designed specifically for students, freshers, and early-career job-seekers in India."
          backgroundImageSrc="https://storage.googleapis.com/webild/users/user_3NHnVMRfWX3sTsU11Kv85EnW99f/uploaded-1796981014430-jzbnkhoc.png"
          items={[
            {
              tag: "Q&A Guide",
              title: "100 Interview Q&As",
              description: "Sample answers you can adapt for technical, HR, and behavioral questions.",
              value: "100",
              valueLabel: "questions & answers"
            },
            {
              tag: "Outreach",
              title: "18 Message Templates",
              description: "Ready-to-use copy for job applications, referral requests, and interview follow-ups.",
              tags: [
                "Applications",
                "Referrals",
                "Follow-ups",
                "LinkedIn",
                "Email"
              ]
            },
            {
              title: "Interview Answer Preview",
              description: "See a sample answer you can adapt for your own interview.",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NHnVMRfWX3sTsU11Kv85EnW99f/uploaded-1796981014429-y7coh56z.png",
              imageAlt: "100 Interview Q&As Sample Page"
            },
            {
              title: "Package Details",
              description: "Practical digital package built for early-career applicants in India.",
              rows: [
                {
                  label: "Price",
                  value: "₹199"
                },
                {
                  label: "Format",
                  value: "PDF & Editable"
                },
                {
                  label: "Delivery",
                  value: "Instant Download"
                }
              ]
            },
            {
              title: "Message Scripts",
              description: "Clear scripts for applications, referral requests, and follow-ups.",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NHnVMRfWX3sTsU11Kv85EnW99f/uploaded-1796981014427-xg5kqnoq.png",
              imageAlt: "18 Message Templates Sample Page"
            },
            {
              title: "Direct Support",
              description: "Need help with your purchase? We are here to assist.",
              value: "Email",
              valueLabel: "guganexin@gmail.com"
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
              description: "After completing your payment on SuperProfile, you get immediate download access on screen and via email."
            },
            {
              title: "What file formats are included in the kit?",
              description: "You receive PDF guides along with editable template formats for resumes and message scripts."
            },
            {
              title: "Who is The 2027 Job-Ready Kit designed for?",
              description: "It is built for students, freshers, and early-career job-seekers in India aiming for internships and full-time roles."
            },
            {
              title: "Is the payment secure?",
              description: "Yes, payments are processed securely via SuperProfile for ₹199 with instant download delivery."
            },
            {
              title: "How can I contact customer support?",
              description: "For any questions or support with your download, email us at guganexin@gmail.com."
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
            imageSrc: "https://storage.googleapis.com/webild/users/user_3NHnVMRfWX3sTsU11Kv85EnW99f/uploaded-1796981014430-jzbnkhoc.png?_wi=3",
            imageAlt: "GUGANEX Support"
          }}
        />
      </div>

      <div id="statement-dark-panel-board-1" data-webild-section="StatementDarkPanelBoard" data-webild-section-id="StatementDarkPanelBoard-1" data-section="statement-dark-panel-board-1">
        <StatementDarkPanelBoard
          title="Get The 2027 Job-Ready Kit today for ₹199"
          primaryCta={{
            text: "Get the Kit · ₹199",
            href: "https://superprofile.bio/vp/2027-job-ready-kit"
          }}
          secondaryCta={{
            text: "Email Support",
            href: "mailto:guganexin@gmail.com"
          }}
          imageSrc="https://storage.googleapis.com/webild/users/user_3NHnVMRfWX3sTsU11Kv85EnW99f/uploaded-1796981014430-jzbnkhoc.png?_wi=4"
          imageAlt="The 2027 Job-Ready Kit Cover"
        />
      </div>
    </>
  );
}
