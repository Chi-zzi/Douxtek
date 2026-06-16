import { Target, Eye, Shield, CheckCircle2 } from "lucide-react";
import { CORE_VALUES, SAFETY_STANDARDS, QA_PROCESS } from "../data/company";
import { COMPANY_HISTORY, LEADERSHIP } from "../data/team";
import PageHero from "../components/ui/PageHero";
import SectionHeader from "../components/ui/SectionHeader";
import GlassCard from "../components/ui/GlassCard";
import DynamicIcon from "../components/ui/DynamicIcon";
import CallToAction from "../components/home/CallToAction";

export default function AboutPage() {
  return (
    <>
      <PageHero
        label="About Us"
        title="Engineering Nigeria's Industrial Future"
        description="Since 2010, Douxtek has been at the forefront of precision engineering and metal fabrication, powering critical infrastructure across West Africa."
        image="https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=1920&q=80"
      />

      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
            <div>
              <SectionHeader
                label="Our Story"
                title="Company History"
                description="From a small machining workshop to one of Nigeria's leading fabrication companies."
                align="left"
                className="mb-0"
              />
            </div>
            <p className="text-text-muted leading-relaxed text-lg">
              Founded in Lagos in 2010, Douxtek began with a vision to bring world-class precision
              engineering to Nigeria&apos;s growing industrial sector. Today, our 12,000 sqm facility
              on Lagos Island houses advanced CNC machining, welding bays, and structural fabrication
              capabilities serving clients across 18 states.
            </p>
          </div>

          <div className="relative">
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-white/10 md:-translate-x-px" />
            <div className="space-y-12">
              {COMPANY_HISTORY.map((event, i) => (
                <div
                  key={event.year}
                  className={`relative flex flex-col md:flex-row gap-8 ${
                    i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  <div className="md:w-1/2 md:text-right">
                    {i % 2 === 0 && (
                      <GlassCard className="md:ml-auto md:max-w-md">
                        <div className="text-primary font-mono font-bold text-lg mb-2">{event.year}</div>
                        <h3 className="text-xl font-bold text-text mb-2">{event.title}</h3>
                        <p className="text-text-muted text-sm leading-relaxed">{event.description}</p>
                      </GlassCard>
                    )}
                  </div>
                  <div className="absolute left-4 md:left-1/2 w-3 h-3 rounded-full bg-primary -translate-x-1/2 mt-6 ring-4 ring-background" />
                  <div className="md:w-1/2 pl-12 md:pl-8">
                    {i % 2 !== 0 && (
                      <GlassCard className="md:max-w-md">
                        <div className="text-primary font-mono font-bold text-lg mb-2">{event.year}</div>
                        <h3 className="text-xl font-bold text-text mb-2">{event.title}</h3>
                        <p className="text-text-muted text-sm leading-relaxed">{event.description}</p>
                      </GlassCard>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 bg-surface/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            <GlassCard hover={false}>
              <Target className="w-10 h-10 text-primary mb-4" />
              <h2 className="text-2xl font-bold text-text mb-4">Our Mission</h2>
              <p className="text-text-muted leading-relaxed">
                To deliver precision-engineered metal fabrication and structural solutions that
                empower Nigeria&apos;s industrial growth, while maintaining the highest standards of
                quality, safety, and environmental responsibility.
              </p>
            </GlassCard>
            <GlassCard hover={false}>
              <Eye className="w-10 h-10 text-secondary mb-4" />
              <h2 className="text-2xl font-bold text-text mb-4">Our Vision</h2>
              <p className="text-text-muted leading-relaxed">
                To be West Africa&apos;s most trusted engineering and fabrication partner — recognized
                for technical excellence, innovation, and unwavering commitment to client success
                across every industrial sector we serve.
              </p>
            </GlassCard>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            label="Values"
            title="Core Values"
            description="The principles that guide every project, every weld, and every partnership."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {CORE_VALUES.map((value, i) => (
              <GlassCard key={value.title} delay={i * 0.08} className="text-center">
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <DynamicIcon name={value.icon} className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-lg font-bold text-text mb-2">{value.title}</h3>
                <p className="text-text-muted text-sm leading-relaxed">{value.description}</p>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 bg-surface/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            label="Leadership"
            title="Meet Our Team"
            description="Experienced leaders driving Douxtek's engineering excellence and strategic growth."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {LEADERSHIP.map((member, i) => (
              <GlassCard key={member.id} delay={i * 0.1} className="!p-0 overflow-hidden">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-56 object-cover"
                />
                <div className="p-5">
                  <h3 className="font-bold text-text">{member.name}</h3>
                  <p className="text-primary text-sm font-medium mb-3">{member.role}</p>
                  <p className="text-text-muted text-sm leading-relaxed">{member.bio}</p>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <SectionHeader
                label="Quality Assurance"
                title="Quality You Can Measure"
                description="Our integrated QA/QC system ensures every deliverable meets specification."
                align="left"
                className="mb-8"
              />
              <div className="space-y-4">
                {QA_PROCESS.map((step) => (
                  <div key={step.step} className="flex gap-4 items-start">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 font-mono text-sm font-bold text-primary">
                      {step.step}
                    </div>
                    <div>
                      <h3 className="font-semibold text-text">{step.title}</h3>
                      <p className="text-text-muted text-sm">{step.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <SectionHeader
                label="Safety"
                title="Safety Standards"
                description="Zero-compromise safety culture protecting our people and your projects."
                align="left"
                className="mb-8"
              />
              <GlassCard hover={false}>
                <Shield className="w-10 h-10 text-accent mb-4" />
                <ul className="space-y-3">
                  {SAFETY_STANDARDS.map((standard) => (
                    <li key={standard} className="flex items-start gap-3 text-text-muted text-sm">
                      <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                      {standard}
                    </li>
                  ))}
                </ul>
              </GlassCard>
            </div>
          </div>
        </div>
      </section>

      <CallToAction />
    </>
  );
}
