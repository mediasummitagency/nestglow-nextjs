import type { Metadata } from "next";
import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { Star, ChevronRight } from "lucide-react";
import { BUSINESS, BASE_URL } from "@/lib/config";
import { services } from "@/lib/services";
import { FAQ } from "@/components/sections/FAQ";
import { ServiceAreasTabs } from "@/components/sections/ServiceAreasTabs";
import { ServicesCarousel } from "@/components/sections/ServicesCarousel";
import { SignatureProcess } from "@/components/sections/SignatureProcess";
import { TrustPillars } from "@/components/sections/TrustPillars";
import { TrustBadges } from "@/components/sections/TrustBadges";
import { ZipRouter } from "@/components/forms/ZipRouter";
import { PrimaryCta } from "@/components/ui/PrimaryCta";
import Tiers from "@/components/sections/Tiers";
import { Testimonials } from "@/components/sections/Testimonials";
import { ScrollHint } from "@/components/ui/ScrollHint";
import { WhyNestGlow } from "@/components/sections/WhyNestGlow";
import { RentalTurnovers } from "@/components/sections/RentalTurnovers";

export const metadata: Metadata = {
  // Title/description come from the root layout defaults; this exists so the
  // home page declares a canonical like every other route does.
  alternates: { canonical: BASE_URL },
};

// ─── Data ────────────────────────────────────────────────────────────────────


const howItWorks = [
  { step: "1", title: "Enter your ZIP", image: "/images/home/how-step-1.png", alt: "Homeowner relaxing while booking online", body: "We check your area and show you plans built for your home." },
  { step: "2", title: "Pick your plan", image: "/images/home/how-step-2.png", alt: "A NestGlow cleaner at work in a bright home", body: "Glow, Signature Glow, or Full Glow. Every one a NestGlow Signature Clean." },
  { step: "3", title: "Your home glows", image: "/images/home/how-step-3.png", alt: "A homeowner enjoying a spotless living room", body: "Our insured, background-checked team arrives on time and leaves your space spotless." },
];


const homeFaqs = [
  {
    q: "How much does house cleaning cost in NJ?",
    a: "Most homes in Monmouth and Ocean County run between $140 and $400 per clean depending on home size and service type. We give you a firm quote before any work begins, so there are no surprises.",
  },
  {
    q: "Do I need to be home during the cleaning?",
    a: "No. Most of our clients leave a key or provide entry instructions. Our team is background-checked and fully insured, so you can go about your day while we work.",
  },
  {
    q: "What's included in a standard cleaning?",
    a: "A standard clean covers all living areas, bedrooms, bathrooms, and the kitchen: dusting, vacuuming, mopping, sanitizing, and tidying throughout. Deep cleaning and add-ons are available for a more thorough refresh.",
  },
  {
    q: "Are you insured and bonded?",
    a: "Yes. NestGlow Co is fully insured and bonded. If anything is ever damaged during a clean, you're covered. No awkward conversations, no out-of-pocket costs on your end.",
  },
  {
    q: "How do I book a cleaning?",
    a: "Enter your ZIP above to check your area, pick the plan that fits, and we'll get you set up. We respond within 24 hours to confirm your date, time, and price.",
  },
  {
    q: "Do you bring your own supplies?",
    a: "Yes. We bring everything — professional-grade products and equipment. If you have preferences or sensitivities (fragrance-free, specific products), just let us know in your booking notes.",
  },
  {
    q: "What's the difference between a regular clean and a deep clean?",
    a: "A regular clean maintains your home week to week. A deep clean goes further: inside the oven, inside the fridge, baseboards, door frames, behind appliances, and more. First-time clients typically start with a deep clean.",
  },
  {
    q: "What if I'm not satisfied with the cleaning?",
    a: "We come back. Our 100% satisfaction guarantee means if something wasn't cleaned to your standard, we return within 24 hours to make it right at no extra charge.",
  },
  {
    q: "Do you clean Airbnb and short-term rentals?",
    a: "Yes. Between-guest turnovers are one of our two main services, alongside regular home cleaning. We work Airbnb, VRBO and privately rented homes across Monmouth and Ocean County, and we can hold a standing turnover day that follows your booking calendar. Tell us your checkout and check-in times and we plan around them.",
  },
  {
    q: "How fast can you turn a rental between guests?",
    a: "Most Shore rentals are reset in two to four hours depending on size, with the beds remade, kitchen and baths done, and photos sent to you before we leave. Same-day turnovers are available through the summer season, so it's worth booking your turnover day before the calendar fills.",
  },
];

// ─── Schema ──────────────────────────────────────────────────────────────────

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "HouseCleaningService",
  name: BUSINESS.name,
  image: `${BASE_URL}/logo.png`,
  "@id": BASE_URL,
  url: BASE_URL,
  telephone: BUSINESS.phone,
  email: BUSINESS.email,
  address: {
    "@type": "PostalAddress",
    addressLocality: BUSINESS.address.locality,
    addressRegion: BUSINESS.address.region,
    addressCountry: BUSINESS.address.country,
  },
  areaServed: BUSINESS.areaServed.map((a) => ({ "@type": "Place", name: a })),
  priceRange: "$$",
  // The company opened in 2026. The "10+ years" on the site is Caroline's own
  // experience (on and off since 2015-2016), not the business (Lucas, 2026-11-30).
  foundingDate: "2026",
};

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />

      <main>

        {/* Hero — ZIP-first */}
        <section className="relative min-h-screen flex items-start md:items-center justify-center overflow-hidden">
          <Image
            src="/images/home/hero.jpg"
            alt=""
            fill
            priority
            quality={85}
            className="object-cover object-center"
            sizes="100vw"
          />
          <div
            className="absolute inset-0 z-10"
            style={{ background: "linear-gradient(rgba(0,0,0,0.55), rgba(0,0,0,0.70))" }}
          />
          <div className="relative z-20 max-w-3xl mx-auto px-4 sm:px-6 text-center space-y-6 pt-20 pb-16 md:py-24">
            <p className="text-sm font-semibold uppercase tracking-widest text-brand">
              Based in Long Branch, NJ
            </p>
            {/* Says what we do and where, nothing else. Was "Come home to a place
                that feels like a fresh start." until 2026-10-11 (Lucas: "it just
                reads as fluff"). */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
              House Cleaning in Monmouth &amp; Ocean County, NJ
            </h1>
            <p className="text-lg md:text-xl text-white/85 max-w-2xl mx-auto">
              Recurring, deep and move-out cleaning, plus Airbnb turnovers. Same team every visit.
            </p>
            {/* The first screen had no way to act until 2026-11-30: Clarity showed
                half of phone visitors and both real desktop visitors never scrolled
                past it, and the only ZIP box sat at the very bottom of the page. */}
            <ZipRouter variant="hero" dark />
            <div className="flex flex-col items-center gap-1">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={14} className="fill-brand stroke-brand" />
                ))}
              </div>
              <span className="text-sm text-white/80">
                Trusted by homeowners across NJ
              </span>
            </div>
            <TrustPillars variant="dark" />
          </div>
          <ScrollHint />
        </section>

        {/* Trust badges — Google Verified + Care.com */}
        {/* TODO: Add additional borrowed-authority badges as Caroline collects them — BBB, local press, chamber, etc. */}
        <TrustBadges />

        <SignatureProcess imageSrc="/images/process/signature-clean.png" hideCta />

        {/* Tiers teaser */}
        <section className="bg-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <h2 className="text-3xl md:text-4xl font-bold text-charcoal text-center mb-2">
              Three house cleaning plans, every one a NestGlow Signature Clean.
            </h2>
            <Suspense fallback={null}>
              <Tiers
                heading=""
                subtitle={<>Most homes run <strong className="font-semibold text-charcoal">$140 to $400 per clean</strong>, depending on size and plan. You get a firm quote before any work begins.</>}
              />
            </Suspense>
          </div>
        </section>

        {/* Airbnb / short-term rental turnovers — sits right after the
            residential plans so an owner who just scrolled past three
            homeowner tiers finds their service before leaving. */}
        <RentalTurnovers />

        {/* Why NestGlow */}
        <WhyNestGlow />

        {/* How it works */}
        <section className="bg-white py-16 border-t border-b border-charcoal/10">
          <div className="max-w-5xl mx-auto px-4 sm:px-6">
            <h2 className="text-3xl md:text-4xl font-bold text-charcoal mb-2 text-center">
              How it works
            </h2>
            <p className="text-center text-charcoal-70 mb-10">
              Simple, fast, and reliable from start to finish.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10 max-w-5xl mx-auto">
              {howItWorks.map((step) => (
                <div key={step.step} className="text-center">
                  <div className="relative w-32 h-32 md:w-40 md:h-40 mx-auto mb-5 rounded-full overflow-hidden bg-cream-100 border border-charcoal/10">
                    <Image
                      src={step.image}
                      alt={step.alt}
                      fill
                      sizes="160px"
                      className="object-cover object-center"
                    />
                  </div>
                  <div className="flex items-baseline justify-center gap-2 mb-2">
                    <span className="text-2xl font-bold text-brand">{step.step}</span>
                    <h3 className="text-lg font-bold text-brand-dark">{step.title}</h3>
                  </div>
                  <p className="text-sm text-charcoal-70 leading-relaxed max-w-xs mx-auto">{step.body}</p>
                </div>
              ))}
            </div>
            <div className="mt-12 text-center">
              <PrimaryCta label="Get started" className="inline-block bg-brand text-white font-semibold px-8 py-3 rounded-full hover:bg-brand-dark transition-colors" />
            </div>
          </div>
        </section>

        {/* Service areas */}
        <ServiceAreasTabs />

        {/* Testimonials */}
        <Testimonials />

        {/* FAQ */}
        <FAQ
          headline="Common questions"
          subtitle="Everything you need to know before booking."
          items={homeFaqs.map((faq) => ({ question: faq.q, answer: faq.a }))}
          cta={{ label: "Still have a question? Ask us", href: "/contact" }}
        />

        {/* Services grid + CTA */}
        <section id="services" className="scroll-mt-24 bg-white py-16 border-t border-charcoal/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <h2 className="text-3xl md:text-4xl font-bold text-charcoal mb-2 text-center">
              Our cleaning services
            </h2>
            <p className="text-center text-charcoal-70 mb-10">
              Every service is backed by our satisfaction guarantee.
            </p>
            <ServicesCarousel />
            <div className="mt-[63px] text-center space-y-4">
              <ZipRouter variant="hero" />
            </div>
          </div>
        </section>

      </main>
    </>
  );
}
