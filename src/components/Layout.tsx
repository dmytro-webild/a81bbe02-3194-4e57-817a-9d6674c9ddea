import { Outlet } from "react-router-dom";
import NavbarMenuPill from "@/components/navbars/NavbarMenuPill";
import FooterWordmarkLanding from "@/components/sections/footer/FooterWordmarkLanding";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground">
      <header data-webild-section="Header">
        <NavbarMenuPill
          brand="Keel"
          navItems={[
            {
              name: "Features",
              href: "#features"
            },
            {
              name: "How it works",
              href: "#process"
            },
            {
              name: "Pricing",
              href: "#pricing"
            },
            {
              name: "FAQ",
              href: "#faq"
            }
          ]}
          contact={{
            text: "Start free trial",
            href: "#pricing"
          }}
        />
      </header>
      <main className="flex-grow">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer" className="relative z-[45]">
        <FooterWordmarkLanding
          brand="Keel"
          links={[
            {
              text: "Status",
              href: "#"
            },
            {
              text: "Privacy",
              href: "#"
            },
            {
              text: "Terms",
              href: "#"
            }
          ]}
          tagline="The help desk for teams that care."
          copyright="© Keel Software 2026"
        />
      </footer>
    </div>
  );
}
