import { CheckCircle2 } from "lucide-react";
import { SERVICES } from "../data/services";
import { EQUIPMENT, QA_PROCESS } from "../data/company";
import PageHero from "../components/ui/PageHero";
import SectionHeader from "../components/ui/SectionHeader";
import GlassCard from "../components/ui/GlassCard";
import DynamicIcon from "../components/ui/DynamicIcon";
import CallToAction from "../components/home/CallToAction";

export default function ServicesPage() {
  return (
    <>
      <PageHero
        label="Services"
        title="Precision Engineering Services"
        description="Comprehensive metal fabrication, machining, and engineering solutions engineered for Nigeria's most demanding industrial applications."
        image="https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=1920&q=80"
      />

      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
          {SERVICES.map((service, i) => (
            <div
              key={service.id}
              className={`grid lg:grid-cols-2 gap-12 items-center ${
                i % 2 === 1 ? "lg:direction-rtl" : ""
              }`}
            >
              <div className={i % 2 === 1 ? "lg:order-2" : ""}>
                <div className="rounded-2xl overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-72 md:h-96 object-cover"
                  />
                </div>
              </div>
              <div className={i % 2 === 1 ? "lg:order-1" : ""}>
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
                  <DynamicIcon name={service.icon} className="w-7 h-7 text-primary" />
                </div>
                <h2 className="text-3xl font-bold text-text mb-4">{service.title}</h2>
                <p className="text-text-muted leading-relaxed mb-6">{service.description}</p>
                <ul className="space-y-3">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-3 text-text-muted">
                      <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="py-20 md:py-28 bg-surface/50 industrial-grid">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            label="Quality Control"
            title="Our QA/QC Process"
            description="Rigorous quality assurance at every stage ensures your project meets specification and industry standards."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {QA_PROCESS.map((step, i) => (
              <GlassCard key={step.step} delay={i * 0.1}>
                <div className="text-4xl font-bold text-primary/20 font-mono mb-4">{step.step}</div>
                <h3 className="text-lg font-bold text-text mb-2">{step.title}</h3>
                <p className="text-text-muted text-sm leading-relaxed">{step.description}</p>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            label="Facilities"
            title="Equipment & Capabilities"
            description="Our Lagos facility is equipped with advanced machinery for precision fabrication at industrial scale."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {EQUIPMENT.map((item, i) => (
              <GlassCard key={item} delay={i * 0.05} className="!p-5">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-primary" />
                  <span className="text-text text-sm font-medium">{item}</span>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      <CallToAction />
    </>
  );
}
