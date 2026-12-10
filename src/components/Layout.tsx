import { Outlet } from "react-router-dom";
import NavbarFloatingPill from "@/components/navbars/NavbarFloatingPill";
import FooterTrayWordmark from "@/components/sections/footer/FooterTrayWordmark";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="lime" data-card="tray" data-pattern="glow">
      <header data-webild-section="Header">
        <NavbarFloatingPill
          brand="GUGANEX"
          navItems={[
            {
              name: "Catalog",
              href: "#gallery-tilt-cards"
            },
            {
              name: "Why GUGANEX",
              href: "#services"
            },
            {
              name: "About",
              href: "#about"
            },
            {
              name: "Reviews",
              href: "#customers"
            },
            {
              name: "FAQ",
              href: "#faq-tray-accordion-1"
            }
          ]}
          cta={{
            text: "Explore Assets",
            href: "#gallery-tilt-cards"
          }}
          introDelay={1.2}
        />
      </header>
      <main className="flex-grow" data-button="lime" data-card="tray" data-pattern="glow">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterTrayWordmark
          brand="GUGANEX"
          wordmark="GUGANEX"
          columns={[
            {
              title: "Products",
              links: [
                {
                  text: "UI Kits & Design System",
                  href: "#gallery-tilt-cards"
                },
                {
                  text: "3D Asset Packs",
                  href: "#gallery-tilt-cards"
                },
                {
                  text: "SaaS Boilerplates",
                  href: "#gallery-tilt-cards"
                },
                {
                  text: "Developer Components",
                  href: "#gallery-tilt-cards"
                }
              ]
            },
            {
              title: "Company",
              links: [
                {
                  text: "About GUGANEX",
                  href: "#about"
                },
                {
                  text: "Why Us",
                  href: "#services"
                },
                {
                  text: "Creator Reviews",
                  href: "#customers"
                }
              ]
            },
            {
              title: "Support",
              links: [
                {
                  text: "Help Center & FAQ",
                  href: "#faq-tray-accordion-1"
                },
                {
                  text: "Contact Support",
                  href: "#statement-dark-panel-board-1"
                },
                {
                  text: "Terms of Service",
                  href: "#"
                }
              ]
            },
            {
              title: "Contact",
              links: [
                {
                  text: "hello@guganex.com",
                  href: "mailto:hello@guganex.com"
                },
                {
                  text: "+91 80 4958 2031",
                  href: "tel:+918049582031"
                },
                {
                  text: "Bengaluru, Karnataka",
                  href: "#statement-dark-panel-board-1"
                }
              ]
            }
          ]}
          copyright="© 2026 GUGANEX. All rights reserved."
          topText="Back to top"
        />
      </footer>
    </div>
  );
}
