import HeroShapeSplit from "@/components/sections/hero/HeroShapeSplit";
import GalleryWordPanels from "@/components/sections/gallery/GalleryWordPanels";
import ProcessBentoPanels from "@/components/sections/features/ProcessBentoPanels";
import MetricsPhotoGrow from "@/components/sections/metrics/MetricsPhotoGrow";
import PricingScopeColumns from "@/components/sections/pricing/PricingScopeColumns";
import TestimonialPortraitQuote from "@/components/sections/testimonial/TestimonialPortraitQuote";
import FaqHairlineIndex from "@/components/sections/faq/FaqHairlineIndex";
import CtaFloatingScreens from "@/components/sections/statement/CtaFloatingScreens";
import ModelStage from "@/components/kit/ModelStage";
import TulishLogoModel from "@/components/models/TulishLogoModel";
import LoaderWordmarkHandoff from "@/components/loaders/LoaderWordmarkHandoff";

export default function HomePage() {
  return (
    <>
      <ModelStage
        model={<TulishLogoModel />}
        fixed={{
          sm: {
            y: 0.8,
            scale: 0.7
          },
          scroll: {
            rotate: 540,
            tilt: 14,
            scale: 0.08,
            x: 0.05
          }
        }}
        dpr={{
          lg: 1.5,
          sm: 1.25
        }}
      />

      <LoaderWordmarkHandoff
        brand="TULISH"
        mark="Cockpit"
      />

      <div id="hero" data-webild-section="HeroShapeSplit" data-webild-section-id="HeroShapeSplit-1" data-section="hero" className="relative z-[45]">
        <HeroShapeSplit
          tag="00 / Studio Cockpit"
          title="DEIN TAG, VORBEREITET."
          description="Das intelligente Studio-Cockpit für Tattoo-Artists. Anfragen verwalten, Termine planen, Anzahlungen sichern und Kunden begeistern – alles an einem Ort."
          primaryButton={{
            text: "Cockpit testen",
            href: "#pricing"
          }}
          secondaryButton={{
            text: "Funktionen entdecken",
            href: "#features"
          }}
          scrollLabel="Scrollen zum Entdecken"
          introDelay={1.7}
        />
      </div>

      <div id="features" data-webild-section="GalleryWordPanels" data-webild-section-id="GalleryWordPanels-1" data-section="features" className="relative z-[45]" data-scene>
        <GalleryWordPanels
          label="01 / Funktionen"
          title="Alles für Dein Tattoo-Studio."
          items={[
            {
              title: "Anfrage-Inbox",
              category: "Intelligente Anfragen",
              description: "Sammle Motivideen, Platzierungswünsche und Referenzbilder übersichtlich an einem zentralen Ort.",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3ND0zEh4fOKZdQDP1NqrnJFvxBI/uploaded-1796992323653-b6si9ufm.jpg?_wi=1",
              imageAlt: "TULISH Cockpit Anfragen-Dashboard"
            },
            {
              title: "Anzahlungen",
              category: "Automatisierte Zuweisung",
              description: "Automatische Anzahlungserinnerungen und sichere Zuweisung zu jedem Termin ohne lästiges Nachfassen.",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/saas-product/female-call-center-operator-headset-1600.webp",
              imageAlt: "Anzahlungsverwaltung im Cockpit"
            },
            {
              title: "Studio-Kalender",
              category: "Termin- & Artist-Planung",
              description: "Einheitliche Tages- und Wochenansichten für Artists, Gastexperten und Studio-Räume ohne Terminüberschneidungen.",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/saas-product/teleworkers-headsets-dark-office-1600.webp",
              imageAlt: "Studio Kalender Ansicht"
            },
            {
              title: "KI & Vorlagen",
              category: "Schnelle Antworten",
              description: "Vorbereitete Nachrichtenvorlagen und KI-Unterstützung für zügige, sympathische Kundenkommunikation.",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/saas-product/focused-businesswoman-headset-using-laptop-1600.webp",
              imageAlt: "KI Nachrichtenvorlagen"
            },
            {
              title: "Tagesübersicht",
              category: "Orga & To-Dos",
              description: "Verwalte Tagesaufgaben, Einkaufslisten für Verbrauchsmaterialien und Tagesprotokolle direkt in Deinem Cockpit.",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/saas-product/serious-businessman-headset-using-laptop-1600.webp?_wi=1",
              imageAlt: "Tagesübersicht und Einkaufsliste"
            }
          ]}
        />
      </div>

      <div id="process" data-webild-section="ProcessBentoPanels" data-webild-section-id="ProcessBentoPanels-1" data-section="process" className="relative z-[45]">
        <ProcessBentoPanels
          tag="02 / Ablauf"
          title="In 4 Schritten einsatzbereit."
          description="Vom ersten Buchungslink bis zum perfekten Studio-Tagesablauf."
          items={[
            {
              title: "Buchungslink teilen",
              description: "Binde Deinen TULISH-Link in Instagram, TikTok oder Deiner Website ein."
            },
            {
              title: "Anfragen & Motive bewerten",
              description: "Prüfe Wünsche, Platzierung und Budget auf einen Blick in Deiner Inbox."
            },
            {
              title: "Anzahlung automatisch sichern",
              description: "Bestätige Termine und lass Anzahlungen automatisiert vorab begleichen."
            },
            {
              title: "Entspannt stechen",
              description: "Nutze den vorbereiteten Tagesplaner und behalte alle To-Dos im Griff."
            }
          ]}
        />
      </div>

      <div id="metrics" data-webild-section="MetricsPhotoGrow" data-webild-section-id="MetricsPhotoGrow-1" data-section="metrics" className="relative z-[45]">
        <MetricsPhotoGrow
          tag="03 / Das Cockpit"
          title="Mehr Zeit fürs Tätowieren. Weniger Orga-Chaos."
          imageSrc="https://storage.googleapis.com/webild/users/user_3ND0zEh4fOKZdQDP1NqrnJFvxBI/uploaded-1796992323653-b6si9ufm.jpg?_wi=2"
          imageAlt="TULISH Dashboard Tagesübersicht"
          items={[
            {
              value: 100,
              suffix: "%",
              label: "Studio-Fokus"
            },
            {
              value: 0,
              suffix: "",
              label: "Offene verpasste Anzahlungen"
            },
            {
              value: 5,
              suffix: "x",
              label: "Schnellere Anfragenselektion"
            },
            {
              value: 24,
              suffix: "/7",
              label: "Intelligentes Cockpit"
            }
          ]}
        />
      </div>

      <div id="pricing" data-webild-section="PricingScopeColumns" data-webild-section-id="PricingScopeColumns-1" data-section="pricing" className="relative z-[45]">
        <PricingScopeColumns
          tag="04 / Preise"
          title="Transparente Pläne für Artists & Studios."
          description="14 Tage unverbindlich kostenlos testen. Keine Kreditkarte erforderlich."
          items={[
            {
              title: "Solo Artist",
              description: "Perfekt für selbstständige Tattoo-Artists.",
              price: "29€",
              period: "Pro Monat",
              specs: [
                {
                  label: "Artists",
                  value: "1 Artist"
                },
                {
                  label: "Anfragen",
                  value: "Unbegrenzt"
                },
                {
                  label: "Anzahlungen",
                  value: "Inklusive"
                },
                {
                  label: "Support",
                  value: "E-Mail & WhatsApp"
                }
              ],
              button: {
                text: "Kostenlos testen",
                href: "#cta"
              }
            },
            {
              title: "Studio Cockpit",
              description: "Für Tattoo-Studios mit mehreren Artists und Gast-Tätowierern.",
              price: "69€",
              period: "Pro Monat",
              specs: [
                {
                  label: "Artists",
                  value: "Bis zu 6 Artists"
                },
                {
                  label: "Anfragen & Kalender",
                  value: "Multi-Artist Planer"
                },
                {
                  label: "KI-Vorlagen",
                  value: "Voll integriert"
                },
                {
                  label: "Support",
                  value: "Prioritäts-Support"
                }
              ],
              button: {
                text: "Kostenlos testen",
                href: "#cta"
              }
            },
            {
              title: "Studio Network",
              description: "Für große Studio-Ketten und Franchise-Betriebe.",
              price: "149€",
              period: "Pro Monat",
              specs: [
                {
                  label: "Artists",
                  value: "Unbegrenzte Artists"
                },
                {
                  label: "Standorte",
                  value: "Mehrere Studios"
                },
                {
                  label: "Anpassungen",
                  value: "Eigene Branding-Optionen"
                },
                {
                  label: "Support",
                  value: "Persönlicher Ansprechpartner"
                }
              ],
              button: {
                text: "Demo buchen",
                href: ""
              }
            }
          ]}
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialPortraitQuote" data-webild-section-id="TestimonialPortraitQuote-1" data-section="testimonial" className="relative z-[45]">
        <TestimonialPortraitQuote
          label="05 / Referenzen"
          title="Von Tattoo-Artists vertraut."
          items={[
            {
              quote: "Seit wir TULISH nutzen, gehen keine Anfragen mehr in Instagram DMs verloren. Die Anzahlungen sind sofort erledigt!",
              name: "Ulker Mamedov",
              role: "Inhaber & Artist, Don't Tell Mom Tattoo",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/saas-product/serious-businessman-headset-using-laptop-1600.webp?_wi=2",
              imageAlt: "Ulker Mamedov"
            },
            {
              quote: "Endlich habe ich am Abend Feierabend und muss nicht 2 Stunden Nachrichten beantworten. Die Tagesübersicht ist genial.",
              name: "Elena V.",
              role: "Resident Artist, Black Ink Collective",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/saas-product/portrait-smiley-moder-female-1600.webp",
              imageAlt: "Elena V."
            },
            {
              quote: "Die Vorlagen und der integrierte Kalender sparen unserem Studio jeden Tag wertvolle Zeit.",
              name: "Marco S.",
              role: "Studio Manager, Sacred Art Studio",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/saas-product/smiley-man-posing-while-holding-laptop-1600.webp",
              imageAlt: "Marco S."
            }
          ]}
        />
      </div>

      <div id="faq" data-webild-section="FaqHairlineIndex" data-webild-section-id="FaqHairlineIndex-1" data-section="faq" className="relative z-[45]">
        <FaqHairlineIndex
          tag="06 / FAQ"
          title="Fragen & Antworten zu TULISH."
          items={[
            {
              title: "Wie unterstützt TULISH bei Anzahlungen?",
              description: "TULISH generiert automatisch Zahlungslinks und erinnert Kunden an offene Anzahlungen vor der Terminbestätigung."
            },
            {
              title: "Kann ich TULISH kostenlos testen?",
              description: "Ja, Du kannst TULISH 14 Tage lang mit vollem Funktionsumfang testen – ganz ohne Kreditkarte."
            },
            {
              title: "Funktioniert TULISH auch für Gast-Artists?",
              description: "Ja! Du kannst Gast-Tätowierer temporär in Deinem Studio-Cockpit freischalten und deren Kalender verwalten."
            },
            {
              title: "Kann ich bestehende Kunden und Termine importieren?",
              description: "Unser Support hilft Dir beim einfachen Import Deiner Kundendaten und bestehenden Buchungen."
            },
            {
              title: "Ist TULISH auf Mobilgeräten und Tablets nutzbar?",
              description: "Ja, TULISH ist vollständig responsive und optimiert für Smartphone, Tablet und PC im Studio."
            }
          ]}
        />
      </div>

      <div id="cta" data-webild-section="CtaFloatingScreens" data-webild-section-id="CtaFloatingScreens-1" data-section="cta" className="relative z-[45]">
        <CtaFloatingScreens
          tag="07 / Loslegen"
          title="Starte jetzt mit Deinem TULISH Studio-Cockpit."
          word="Vorbereitet"
          primaryButton={{
            text: "Jetzt kostenlos testen",
            href: "#pricing"
          }}
          secondaryButton={{
            text: "Demo vereinbaren",
            href: ""
          }}
          items={[
            {
              imageSrc: "https://storage.googleapis.com/webild/users/user_3ND0zEh4fOKZdQDP1NqrnJFvxBI/uploaded-1796992323653-b6si9ufm.jpg?_wi=3",
              imageAlt: "TULISH Cockpit Dashboard UI"
            },
            {
              imageSrc: "https://storage.googleapis.com/webild/users/user_3ND0zEh4fOKZdQDP1NqrnJFvxBI/uploaded-1796992323656-0yc26bxc.png",
              imageAlt: "TULISH Studio Branding Banner"
            },
            {
              imageSrc: "https://storage.googleapis.com/webild/users/user_3ND0zEh4fOKZdQDP1NqrnJFvxBI/uploaded-1796992323654-ng1hdfu8.png",
              imageAlt: "TULISH Logo Icon"
            },
            {
              imageSrc: "https://storage.googleapis.com/webild/default/templates/saas-product/focused-coworkers-headsets-typing-laptops-1600.webp",
              imageAlt: "Support agents in headsets typing on laptops"
            },
            {
              imageSrc: "https://storage.googleapis.com/webild/default/templates/saas-product/people-working-office-1600.webp",
              imageAlt: "Office floor with people working at screens"
            },
            {
              imageSrc: "https://storage.googleapis.com/webild/default/templates/saas-product/coworkers-looking-monitor-1600.webp",
              imageAlt: "Coworkers looking at a monitor together"
            },
            {
              imageSrc: "https://storage.googleapis.com/webild/default/templates/saas-product/business-teammates-working-late-2-1600.webp",
              imageAlt: "Manager helping a teammate at a laptop"
            }
          ]}
        />
      </div>
    </>
  );
}
