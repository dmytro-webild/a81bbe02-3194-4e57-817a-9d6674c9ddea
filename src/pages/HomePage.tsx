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
          imageSrc="https://img.b2bpic.net/free-photo/close-up-hand-holding-futuristic-screen_23-2149126945.jpg"
          imageAlt="Close up hand holding futuristic screen"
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
              imageSrc: "https://img.b2bpic.net/free-photo/phone-with-ai-chat_1268-21801.jpg",
              imageAlt: "Phone with AI chat"
            },
            {
              title: "Anzahlungen",
              category: "Automatisierte Zuweisung",
              description: "Automatische Anzahlungserinnerungen und sichere Zuweisung zu jedem Termin ohne lästiges Nachfassen.",
              imageSrc: "https://img.b2bpic.net/free-photo/man-bed-working-laptop-checking-mail-watching-movie-listening-music_1321-1003.jpg",
              imageAlt: "a man in bed working on a laptop, checking mail, watching a movie, listening to music"
            },
            {
              title: "Studio-Kalender",
              category: "Termin- & Artist-Planung",
              description: "Einheitliche Tages- und Wochenansichten für Artists, Gastexperten und Studio-Räume ohne Terminüberschneidungen.",
              imageSrc: "https://img.b2bpic.net/free-photo/lifestyle-tattooed-people_23-2149667362.jpg",
              imageAlt: "Lifestyle of tattooed people"
            },
            {
              title: "KI & Vorlagen",
              category: "Schnelle Antworten",
              description: "Vorbereitete Nachrichtenvorlagen und KI-Unterstützung für zügige, sympathische Kundenkommunikation.",
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-it-professional-using-tablet-building-ai-algorithms_482257-92639.jpg",
              imageAlt: "Close up of IT professional using tablet building AI algorithms"
            },
            {
              title: "Tagesübersicht",
              category: "Orga & To-Dos",
              description: "Verwalte Tagesaufgaben, Einkaufslisten für Verbrauchsmaterialien und Tagesprotokolle direkt in Deinem Cockpit.",
              imageSrc: "https://img.b2bpic.net/free-photo/designer-work-office_158595-1181.jpg",
              imageAlt: "Designer at work in office"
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
          imageSrc="https://img.b2bpic.net/free-photo/man-drawing-sketch-tablet_1157-24940.jpg"
          imageAlt="Man drawing the sketch in a tablet"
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
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-plus-size-male-social-media-influencer_23-2151396732.jpg",
              imageAlt: "Portrait of plus-size male social media influencer"
            },
            {
              quote: "Endlich habe ich am Abend Feierabend und muss nicht 2 Stunden Nachrichten beantworten. Die Tagesübersicht ist genial.",
              name: "Elena V.",
              role: "Resident Artist, Black Ink Collective",
              imageSrc: "https://img.b2bpic.net/free-photo/beautiful-young-woman-holding-disposable-coffee-cup_23-2147909865.jpg",
              imageAlt: "Beautiful young woman holding disposable coffee cup"
            },
            {
              quote: "Die Vorlagen und der integrierte Kalender sparen unserem Studio jeden Tag wertvolle Zeit.",
              name: "Marco S.",
              role: "Studio Manager, Sacred Art Studio",
              imageSrc: "https://img.b2bpic.net/free-photo/redhead-non-binary-person-wearing-medical-mask_23-2148760594.jpg",
              imageAlt: "Redhead non binary person wearing a medical mask"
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
              imageSrc: "https://img.b2bpic.net/free-photo/businesswoman-looking-company-marketing-research-statistics-laptop-screen-back-view-remote-analyst-analyzing-diagrams-pie-charts-computer-home-office-evening_482257-50337.jpg",
              imageAlt: "Businesswoman looking at company marketing research statistics on laptop screen, back view. Remote analyst analyzing dia"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/natural-material-stationery-arrangement_23-2148898209.jpg",
              imageAlt: "Natural material stationery arrangement"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-vector/collection-hand-drawn-tattoos-logo_23-2147652296.jpg",
              imageAlt: "Collection of hand drawn tattoos logo"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/tattoo-master-painting-leg-with-machine_23-2147834053.jpg",
              imageAlt: "Tattoo master painting on leg with machine"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/modern-living-room-interior-design_23-2151972900.jpg",
              imageAlt: "Modern living room interior design"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/closeup-calligrapher-working-project_53876-26153.jpg",
              imageAlt: "Closeup of a calligrapher working on a project"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/male-barista-with-tattoos-serving-coffee-counter_23-2149052847.jpg",
              imageAlt: "Male barista with tattoos serving coffee at the counter"
            }
          ]}
        />
      </div>
    </>
  );
}
