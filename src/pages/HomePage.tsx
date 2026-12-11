import HeroShapeSplit from "@/components/sections/hero/HeroShapeSplit";
import GalleryWordPanels from "@/components/sections/gallery/GalleryWordPanels";
import ProcessBentoPanels from "@/components/sections/features/ProcessBentoPanels";
import MetricsPhotoGrow from "@/components/sections/metrics/MetricsPhotoGrow";
import PricingScopeColumns from "@/components/sections/pricing/PricingScopeColumns";
import TestimonialPortraitQuote from "@/components/sections/testimonial/TestimonialPortraitQuote";
import FaqHairlineIndex from "@/components/sections/faq/FaqHairlineIndex";
import CtaFloatingScreens from "@/components/sections/statement/CtaFloatingScreens";
import ModelStage from "@/components/kit/ModelStage";
import LoaderWordmarkHandoff from "@/components/loaders/LoaderWordmarkHandoff";

export default function HomePage() {
  return (
    <>
      <ModelStage
        shape="frame"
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
        brand="Keel"
      />

      <div id="hero" data-webild-section="HeroShapeSplit" data-webild-section-id="HeroShapeSplit-1" data-section="hero" className="relative z-[45]">
        <HeroShapeSplit
          tag="00 / Keel"
          title="Calm, fast support from one inbox"
          description="Email, chat and calls in one queue, so your team replies faster and misses nothing."
          primaryButton={{
            text: "Start free trial",
            href: "#pricing"
          }}
          secondaryButton={{
            text: "How it works",
            href: "#process"
          }}
          scrollLabel="Scroll to explore"
          introDelay={1.7}
        />
      </div>

      <div id="features" data-webild-section="GalleryWordPanels" data-webild-section-id="GalleryWordPanels-1" data-section="features" className="relative z-[45]" data-scene>
        <GalleryWordPanels
          label="01 / Features"
          title="Everything your team needs."
          items={[
            {
              title: "Inbox",
              category: "Shared inbox",
              description: "Email, chat and calls land in one queue, each ticket assigned to the right person.",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/saas-product/female-call-center-operator-headset-1600.webp",
              imageAlt: "Support agent in a headset answering tickets on two screens"
            },
            {
              title: "Routing",
              category: "Smart routing",
              description: "Tickets go to the right team by topic, language or customer plan, with no manual sorting.",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/saas-product/teleworkers-headsets-dark-office-1600.webp",
              imageAlt: "Support team in headsets working side by side at laptops"
            },
            {
              title: "Replies",
              category: "Saved replies",
              description: "Answer common questions in one click, then edit before you send.",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/saas-product/focused-businesswoman-headset-using-laptop-1600.webp",
              imageAlt: "Agent in a headset typing a reply on a laptop"
            },
            {
              title: "Articles",
              category: "Help center",
              description: "Publish answers customers can find on their own, day or night.",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/saas-product/beautiful-blonde-woman-working-laptop-1600.webp",
              imageAlt: "Customer reading a help article on a laptop at night"
            },
            {
              title: "Reports",
              category: "Team reports",
              description: "See response times, volume and satisfaction by team, week by week.",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/saas-product/serious-businessman-headset-using-laptop-1600.webp",
              imageAlt: "Support lead reviewing team numbers on two screens"
            }
          ]}
        />
      </div>

      <div id="process" data-webild-section="ProcessBentoPanels" data-webild-section-id="ProcessBentoPanels-1" data-section="process" className="relative z-[45]">
        <ProcessBentoPanels
          tag="02 / How it works"
          title="Live in one afternoon."
          description="Four steps from signup to your first answered ticket."
          items={[
            {
              title: "Connect channels",
              description: "Link your support email, website chat and phone line in a few clicks."
            },
            {
              title: "Invite your team",
              description: "Add agents, set up teams and choose who handles what."
            },
            {
              title: "Set your rules",
              description: "Route tickets by topic and set reply targets for each plan."
            },
            {
              title: "Start answering",
              description: "Reply from one inbox and watch response times drop from day one."
            }
          ]}
        />
      </div>

      <div id="metrics" data-webild-section="MetricsPhotoGrow" data-webild-section-id="MetricsPhotoGrow-1" data-section="metrics" className="relative z-[45]">
        <MetricsPhotoGrow
          tag="03 / Results"
          title="Faster answers, happier customers."
          imageSrc="https://storage.googleapis.com/webild/default/templates/saas-product/business-teammates-working-late-office-1600.webp"
          imageAlt="Two teammates working late at their laptops in a dark office"
          items={[
            {
              value: 3200,
              suffix: "+",
              label: "Support teams"
            },
            {
              value: 42,
              suffix: "%",
              label: "Faster first reply"
            },
            {
              value: 98,
              suffix: "%",
              label: "Customer satisfaction"
            },
            {
              value: 12,
              suffix: "M",
              label: "Tickets each month"
            }
          ]}
        />
      </div>

      <div id="pricing" data-webild-section="PricingScopeColumns" data-webild-section-id="PricingScopeColumns-1" data-section="pricing" className="relative z-[45]">
        <PricingScopeColumns
          tag="04 / Pricing"
          title="Simple plans. Monthly billing."
          description="Every plan includes a 14 day free trial. Change or cancel any time."
          items={[
            {
              title: "Starter",
              description: "For small teams answering their first tickets.",
              price: "$19",
              period: "Per agent / month",
              specs: [
                {
                  label: "Channels",
                  value: "Email and chat"
                },
                {
                  label: "Team",
                  value: "Up to 5 agents"
                },
                {
                  label: "Reports",
                  value: "Core reports"
                },
                {
                  label: "Support",
                  value: "Email support"
                }
              ],
              button: {
                text: "Start free trial",
                href: "#cta"
              }
            },
            {
              title: "Growth",
              description: "For growing teams with more channels and rules.",
              price: "$49",
              period: "Per agent / month",
              specs: [
                {
                  label: "Channels",
                  value: "Email, chat and phone"
                },
                {
                  label: "Team",
                  value: "Up to 50 agents"
                },
                {
                  label: "Reports",
                  value: "Custom dashboards"
                },
                {
                  label: "Support",
                  value: "Live chat support"
                }
              ],
              button: {
                text: "Start free trial",
                href: "#cta"
              }
            },
            {
              title: "Scale",
              description: "For larger teams that need control and security.",
              price: "$99",
              period: "Per agent / month",
              specs: [
                {
                  label: "Channels",
                  value: "Every channel"
                },
                {
                  label: "Team",
                  value: "Unlimited agents"
                },
                {
                  label: "Reports",
                  value: "Custom reports and API"
                },
                {
                  label: "Support",
                  value: "Named success manager"
                }
              ],
              button: {
                text: "Talk to sales",
                href: "mailto:sales@keelhq.com"
              }
            }
          ]}
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialPortraitQuote" data-webild-section-id="TestimonialPortraitQuote-1" data-section="testimonial" className="relative z-[45]">
        <TestimonialPortraitQuote
          label="05 / Customers"
          title="Teams that switched."
          items={[
            {
              quote: "We moved three inboxes into Keel in one afternoon. First replies went from six hours to under one, and nobody misses the old setup.",
              name: "Laura",
              role: "Support lead, Brightline Retail",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/saas-product/portrait-smiley-moder-female-1600.webp",
              imageAlt: "Portrait of Laura"
            },
            {
              quote: "Routing alone saved us a full hire. Billing questions go straight to billing, and the team finally works from one clear queue.",
              name: "Daniel",
              role: "Operations manager, Kestrel Health",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/saas-product/smiley-man-posing-while-holding-laptop-1600.webp",
              imageAlt: "Portrait of Daniel holding a laptop"
            },
            {
              quote: "The reports show exactly where tickets get stuck. We fixed two slow handoffs in the first month and our satisfaction score went up.",
              name: "Sofia",
              role: "Customer success lead, Arbor Labs",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/saas-product/businesswoman-posing-1600.webp",
              imageAlt: "Portrait of Sofia at her desk"
            }
          ]}
        />
      </div>

      <div id="faq" data-webild-section="FaqHairlineIndex" data-webild-section-id="FaqHairlineIndex-1" data-section="faq" className="relative z-[45]">
        <FaqHairlineIndex
          tag="06 / Questions"
          title="Good to know."
          items={[
            {
              title: "Is there a free trial?",
              description: "Yes. Every plan starts with 14 days free and no card needed. Your tickets and settings stay when you upgrade."
            },
            {
              title: "Can we import our old tickets?",
              description: "Yes. Bring tickets, contacts and saved replies from most help desks in a few minutes, or let our team move them for you."
            },
            {
              title: "Which channels does Keel support?",
              description: "Email and website chat on every plan, plus phone and social messages on Growth and Scale. Anything else connects through our open API."
            },
            {
              title: "Is our data secure?",
              description: "Data is encrypted in transit and at rest, stored in the EU or US, and access is logged for every agent."
            },
            {
              title: "Can we change plans later?",
              description: "Yes. Move up or down any time, and billing adjusts on your next monthly invoice."
            }
          ]}
        />
      </div>

      <div id="cta" data-webild-section="CtaFloatingScreens" data-webild-section-id="CtaFloatingScreens-1" data-section="cta" className="relative z-[45]">
        <CtaFloatingScreens
          tag="07 / Get started"
          title="Give your team a calmer inbox."
          word="Calm"
          primaryButton={{
            text: "Start free trial",
            href: "#pricing"
          }}
          secondaryButton={{
            text: "Book a demo",
            href: "mailto:sales@keelhq.com"
          }}
          items={[
            {
              imageSrc: "https://storage.googleapis.com/webild/default/templates/saas-product/modern-equipped-computer-lab-1600.webp",
              imageAlt: "Laptop showing a dark analytics dashboard"
            },
            {
              imageSrc: "https://storage.googleapis.com/webild/default/templates/saas-product/woman-with-headphones-working-1600.webp",
              imageAlt: "Agent with a headset working at a monitor at night"
            },
            {
              imageSrc: "https://storage.googleapis.com/webild/default/templates/saas-product/business-teammates-working-late-1600.webp",
              imageAlt: "Teammates working late at their laptops"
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
