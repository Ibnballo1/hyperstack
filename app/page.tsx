import { CtaBand } from "@/components/sections/cta-band";
import { HeroGraphic } from "@/components/sections/hero-graphic";
import { Section } from "@/components/sections/section";
import { SectionHeading } from "@/components/sections/section-heading";
import { ServiceCard } from "@/components/sections/service-card";
import { services } from "@/content/services";

export default function Home() {
  return (
    <>
      <Section tone="navy" aria-labelledby="hero-heading">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div className="fade-up">
            <SectionHeading
              as="h1"
              id="hero-heading"
              tone="navy"
              align="left"
              eyebrow="Preview"
              title="Building Digital Solutions. Empowering Businesses."
              description="Layout preview only. The real homepage arrives in Phase 4."
            />
          </div>
          <HeroGraphic className="mx-auto w-full max-w-md" />
        </div>
      </Section>

      <Section tone="cloud" aria-labelledby="services-heading">
        <SectionHeading
          id="services-heading"
          title="Our Services"
          description="Seven service areas, one team."
          tone="cloud"
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <ServiceCard key={s.slug} service={s} />
          ))}
        </div>
      </Section>

      <CtaBand />
    </>
  );
}
