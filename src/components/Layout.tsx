import { Outlet } from "react-router-dom";
import NavbarMenuPill from "@/components/navbars/NavbarMenuPill";
import FooterWordmarkLanding from "@/components/sections/footer/FooterWordmarkLanding";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground">
      <header data-webild-section="Header">
        <NavbarMenuPill
          brand="TULISH"
          logoSrc="https://img.b2bpic.net/free-vector/flat-tattoo-gun-illustration_23-2150956473.jpg"
          mark="BETA"
          navItems={[
            {
              name: "Funktionen",
              href: "#features"
            },
            {
              name: "Ablauf",
              href: "#process"
            },
            {
              name: "Cockpit",
              href: "#metrics"
            },
            {
              name: "Preise",
              href: "#pricing"
            },
            {
              name: "FAQ",
              href: "#faq"
            }
          ]}
          contact={{
            text: "Cockpit testen",
            href: "#pricing"
          }}
        />
      </header>
      <main className="flex-grow">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer" className="relative z-[45]">
        <FooterWordmarkLanding
          brand="TULISH"
          links={[
            {
              text: "Impressum",
              href: "#"
            },
            {
              text: "Datenschutz",
              href: "#"
            },
            {
              text: "AGB",
              href: "#"
            }
          ]}
          tagline="Das intelligente Studio-Cockpit für Tattoo-Artists & Studio-Manager."
          copyright="© TULISH 2026"
        />
      </footer>
    </div>
  );
}
