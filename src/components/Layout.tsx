import { Outlet } from "react-router-dom";
import NavbarFloatingPill from "@/components/navbars/NavbarFloatingPill";
import FooterTrayWordmark from "@/components/sections/footer/FooterTrayWordmark";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="lime" data-card="tray" data-pattern="glow">
      <header data-webild-section="Header">
        <NavbarFloatingPill
          brand="GUGANEX"
          logoSrc="https://storage.googleapis.com/webild/users/user_3NHnVMRfWX3sTsU11Kv85EnW99f/uploaded-1797682143098-o64qhcfd.png"
          navItems={[
            {
              name: "Catalog",
              href: "/#catalog"
            },
            {
              name: "Why GUGANEX",
              href: "/#features"
            },
            {
              name: "About",
              href: "/#about"
            },
            {
              name: "FAQ",
              href: "/#faq"
            }
          ]}
          cta={{
            text: "Explore Catalog",
            href: "/#catalog"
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
          logoSrc="https://storage.googleapis.com/webild/users/user_3NHnVMRfWX3sTsU11Kv85EnW99f/uploaded-1797682143098-o64qhcfd.png"
          wordmark="GUGANEX"
          columns={[
            {
              title: "Products",
              links: [
                {
                  text: "The 2027 Job-Ready Kit 2.0",
                  href: "/product/2027-job-ready-kit"
                },
                {
                  text: "Get the Kit · ₹199",
                  href: "https://superprofile.bio/vp/2027-job-ready-kit"
                }
              ]
            },
            {
              title: "Company",
              links: [
                {
                  text: "About GUGANEX",
                  href: "/#about"
                },
                {
                  text: "Why Us",
                  href: "/#features"
                },
                {
                  text: "Frequently Asked Questions",
                  href: "/#faq"
                }
              ]
            },
            {
              title: "Support",
              links: [
                {
                  text: "guganexin@gmail.com",
                  href: "mailto:guganexin@gmail.com"
                },
                {
                  text: "Email Customer Support",
                  href: "mailto:guganexin@gmail.com"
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
