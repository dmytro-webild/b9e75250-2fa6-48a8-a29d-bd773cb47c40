import HeroBoardFrame from "@/components/sections/hero/HeroBoardFrame";
import GalleryTiltCards from "@/components/sections/gallery/GalleryTiltCards";
import AboutStatementIconRow from "@/components/sections/about/AboutStatementIconRow";
import FeaturesBentoWidgets from "@/components/sections/features/FeaturesBentoWidgets";
import TestimonialSpotlightCarousel from "@/components/sections/testimonial/TestimonialSpotlightCarousel";
import FaqTrayAccordion from "@/components/sections/faq/FaqTrayAccordion";
import StatementDarkPanelBoard from "@/components/sections/statement/StatementDarkPanelBoard";
import ScrollToneBackdrop from "@/components/kit/ScrollToneBackdrop";
import LoaderChipFill from "@/components/loaders/LoaderChipFill";

export default function HomePage() {
  return (
    <>
      <ScrollToneBackdrop

      />

      <LoaderChipFill
        label="GUGANEX"
      />

      <div id="home" data-webild-section="HeroBoardFrame" data-webild-section-id="HeroBoardFrame-1" data-section="home">
        <HeroBoardFrame
          className="bg-transparent"
          tag="Instant Digital Downloads"
          title="Build faster with premium digital assets"
          description="Premium UI kits, 3D icons, and workflow scripts for creators across India. Download once, use forever."
          primaryButton={{
            text: "Browse products",
            href: "#gallery-tilt-cards"
          }}
          imageSrc="https://img.b2bpic.net/free-photo/communication-social-media-icons_23-2150749330.jpg"
          imageAlt="3d social media icons around phone"
          introDelay={1.2}
          kpis={[
            {
              label: "Digital Downloads",
              value: "50K+",
              delta: "+24%",
              trend: [
                12,
                18,
                25,
                32,
                40,
                50
              ]
            },
            {
              label: "Active Creators",
              value: "12K+",
              delta: "+15%"
            },
            {
              label: "Five-Star Reviews",
              value: "9.8K+",
              trend: [
                80,
                85,
                90,
                94,
                98
              ]
            }
          ]}
        />
      </div>

      <div id="gallery-tilt-cards" data-webild-section="GalleryTiltCards" data-webild-section-id="GalleryTiltCards-1" data-section="gallery-tilt-cards">
        <GalleryTiltCards
          tag="Digital Assets"
          title="Assets built for modern digital workflows"
          description="High-performance UI kits, vector graphics, and automation components ready for instant download."
          linkLabel="Explore All Digital Assets"
          ariaLabel="GUGANEX Digital Product Catalog"
          items={[
            {
              title: "Dashboard Kit",
              tag: "UI Kit",
              date: "2026 Edition",
              description: "SaaS analytics UI components with instant source code delivery. From ₹1,499",
              href: "#gallery-tilt-cards",
              imageSrc: "https://img.b2bpic.net/free-photo/person-touching-tablet-graphics-coming-out-it_1232-1399.jpg",
              imageAlt: "Person touching a tablet and graphics coming out of it"
            },
            {
              title: "3D Icons Pack",
              tag: "3D Assets",
              date: "2026 Edition",
              description: "High-fidelity renders and glassmorphism elements for web and mobile. From ₹999",
              href: "#gallery-tilt-cards",
              imageSrc: "https://img.b2bpic.net/free-photo/3d-graph-computer-illustration_23-2151884886.jpg",
              imageAlt: "person touching digital data screen"
            },
            {
              title: "Landing Page Template",
              tag: "Web Template",
              date: "2026 Edition",
              description: "Conversion-ready responsive landing layout tailored for modern tech products. From ₹1,999",
              href: "#gallery-tilt-cards",
              imageSrc: "https://img.b2bpic.net/free-photo/future-visions-business-technology-concept_23-2151893416.jpg",
              imageAlt: "Future visions business and technology concept"
            },
            {
              title: "Typography Set",
              tag: "Fonts",
              date: "2026 Edition",
              description: "Premium font pairings, variable styles, and high-tech display font families. From ₹799",
              href: "#gallery-tilt-cards",
              imageSrc: "https://img.b2bpic.net/free-photo/hipster-young-illustrator-artist-black-simple-tshirt-creates-authentic-unique-hand-lettering-drawing-his-bright-industrial-studio_346278-350.jpg",
              imageAlt: "Hipster young illustrator artist in black simple tshirt creates authentic and unique hand lettering drawing in his bright industrial studio"
            },
            {
              title: "Illustration Library",
              tag: "Vectors",
              date: "2026 Edition",
              description: "Scalable vector graphics and scene illustrations built for modern websites. From ₹1,299",
              href: "#gallery-tilt-cards",
              imageSrc: "https://img.b2bpic.net/free-vector/graphic-art-page-design_1284-12208.jpg",
              imageAlt: "Graphic Art Page Design "
            },
            {
              title: "Motion Graphics",
              tag: "Animation",
              date: "2026 Edition",
              description: "After Effects motion project files for social media clips and tech ads. From ₹1,799",
              href: "#gallery-tilt-cards",
              imageSrc: "https://img.b2bpic.net/free-photo/graphic-designer-working-from-home-moving-assets-3d-modeling-program_482257-122501.jpg",
              imageAlt: "Graphic designer working from home moving assets in 3D modeling program"
            }
          ]}
        />
      </div>

      <div id="about" data-webild-section="AboutStatementIconRow" data-webild-section-id="AboutStatementIconRow-1" data-section="about" data-tone="card">
        <AboutStatementIconRow
          className="bg-transparent"
          title="GUGANEX provides creators across India with audited, ready-to-use digital assets that accelerate development from concept to launch with instant downloads."
          items={[
            {
              icon: "download",
              title: "Instant delivery",
              description: "Download clean, fully customizable UI kits and code components immediately after purchase."
            },
            {
              icon: "code",
              title: "Production ready",
              description: "Save dozens of dev hours with structured, scalable assets engineered for modern workflows."
            },
            {
              icon: "shield-check",
              title: "Audited components",
              description: "Every asset is thoroughly tested and vetted to ensure reliable performance out of the box."
            }
          ]}
        />
      </div>

      <div id="services" data-webild-section="FeaturesBentoWidgets" data-webild-section-id="FeaturesBentoWidgets-1" data-section="services" data-tone="deep" data-gallery>
        <FeaturesBentoWidgets
          className="bg-transparent"
          tag="The GUGANEX Standard"
          title="Why Indian creators choose our assets"
          description="Focus on building your business while we handle your asset quality."
          backgroundImageSrc="https://img.b2bpic.net/free-photo/senior-programmer-using-green-screen-pc-ai-tech-startup_482257-118883.jpg"
          items={[
            {
              tag: "Delivery",
              title: "Instant digital delivery",
              description: "Access download links immediately after successful checkout.",
              value: "50K+",
              valueLabel: "assets downloaded"
            },
            {
              tag: "Stack",
              title: "Supported stack",
              description: "Clean components and templates built for modern workflow tools.",
              tags: [
                "Figma",
                "React",
                "Next.js",
                "Tailwind",
                "Vue",
                "Flutter"
              ]
            },
            {
              title: "Lifetime updates",
              description: "Get future code fixes and visual refreshes at no extra cost.",
              imageSrc: "https://img.b2bpic.net/free-photo/php-programming-html-coding-cyberspace-concept_53876-124783.jpg",
              imageAlt: "Php Programming Html Coding Cyberspace Concept"
            },
            {
              title: "Verified standards",
              description: "Every file passes technical audits for speed and design quality.",
              rows: [
                {
                  label: "Code cleanliness",
                  value: "100%"
                },
                {
                  label: "Design precision",
                  value: "Verified"
                },
                {
                  label: "License clarity",
                  value: "Approved"
                }
              ]
            },
            {
              title: "Creator community",
              description: "Empowering creators and tech founders across India.",
              imageSrc: "https://img.b2bpic.net/free-photo/top-view-arrangement-with-devices-sticky-notes_23-2148389033.jpg",
              imageAlt: "Top view arrangement with devices and sticky notes"
            },
            {
              title: "Creator satisfaction",
              description: "Rated highly by independent developers and studio teams.",
              value: "9.8K+",
              valueLabel: "five star reviews"
            }
          ]}
        />
      </div>

      <div id="customers" data-webild-section="TestimonialSpotlightCarousel" data-webild-section-id="TestimonialSpotlightCarousel-1" data-section="customers">
        <TestimonialSpotlightCarousel
          tag="Customer Reviews"
          title="Trusted by developers and founders"
          items={[
            {
              company: "Apex Digital",
              quote: "GUGANEX saved me over 40 hours on my last SaaS client project. The 3D icons are top tier.",
              name: "Caleb Ramirez",
              role: "UI Designer, Bengaluru",
              imageSrc: "https://img.b2bpic.net/free-photo/illustrator-drawing-tablet-side-view_23-2150040133.jpg",
              imageAlt: "Illustrator drawing on tablet side view",
              stats: [
                {
                  label: "Time saved",
                  value: "40+ hours"
                },
                {
                  label: "Project speed",
                  value: "3x faster"
                }
              ]
            },
            {
              company: "CloudScale Labs",
              quote: "The landing page template helped us launch our beta in two days instead of two weeks.",
              name: "Natalie Bennett",
              role: "SaaS Founder, Mumbai",
              imageSrc: "https://img.b2bpic.net/free-photo/expressive-senior-female-posing-indoor_344912-1329.jpg",
              imageAlt: "Expressive senior female posing indoor",
              stats: [
                {
                  label: "Launch time",
                  value: "2 days"
                },
                {
                  label: "Conversion rate",
                  value: "+35%"
                }
              ]
            },
            {
              company: "DevPulse India",
              quote: "Clean code structures and easy to customize. Perfect for rapid prototyping on client projects.",
              name: "Connor Kelly",
              role: "Frontend Developer",
              imageSrc: "https://img.b2bpic.net/free-photo/pc-environment-luxury-grey-executives_1134-1237.jpg",
              imageAlt: "pc environment luxury grey executives",
              stats: [
                {
                  label: "Build time",
                  value: "Cut 50%"
                },
                {
                  label: "Assets deployed",
                  value: "12 kits"
                }
              ]
            }
          ]}
        />
      </div>

      <div id="faq-tray-accordion-1" data-webild-section="FaqTrayAccordion" data-webild-section-id="FaqTrayAccordion-1" data-section="faq-tray-accordion-1">
        <FaqTrayAccordion
          tag="Common Questions"
          title="Everything you need"
          highlight="to know"
          items={[
            {
              title: "Are your files instant download?",
              description: "Yes, access links are delivered directly to your inbox and screen immediately after checkout."
            },
            {
              title: "Do you offer technical support?",
              description: "Our dedicated support team is available via email 24/7 to assist with asset integration."
            },
            {
              title: "Are the assets royalty-free?",
              description: "Yes, every download includes a comprehensive commercial license for unlimited personal and client projects."
            },
            {
              title: "What file formats are included in packages?",
              description: "Products include source files like Figma UI kits, React code components, clean CSS, and vector SVGs."
            },
            {
              title: "Can I use these assets for commercial client projects?",
              description: "Yes, all licenses permit commercial usage across unlimited client projects, websites, and mobile applications."
            }
          ]}
          help={{
            label: "Support",
            title: "Still have questions?",
            description: "Lauren Hayes and our team reply quickly to assist with asset integration.",
            cta: {
              text: "Talk to support",
              href: "#statement-dark-panel-board-1"
            },
            imageSrc: "https://img.b2bpic.net/free-photo/customer-service-cute-blonde-girl-office-shirt-with-headset-computer-holding-red-cup_140725-163711.jpg",
            imageAlt: "Customer service cute blonde girl office shirt with headset and computer holding a red cup"
          }}
        />
      </div>

      <div id="statement-dark-panel-board-1" data-webild-section="StatementDarkPanelBoard" data-webild-section-id="StatementDarkPanelBoard-1" data-section="statement-dark-panel-board-1">
        <StatementDarkPanelBoard
          title="Ready to upgrade your creator workflow?"
          primaryCta={{
            text: "Browse assets",
            href: "#gallery-tilt-cards"
          }}
          secondaryCta={{
            text: "Contact support",
            href: "mailto:hello@guganex.com"
          }}
          imageSrc="https://img.b2bpic.net/free-photo/call-center-employee-working-green-screen-mockup-pc_482257-126083.jpg"
          imageAlt="Call center employee working on green screen mockup PC"
        />
      </div>
    </>
  );
}
