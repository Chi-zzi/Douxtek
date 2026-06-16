import { CheckCircle2 } from "lucide-react";
import { INDUSTRIES } from "../data/industries";
import PageHero from "../components/ui/PageHero";
import SectionHeader from "../components/ui/SectionHeader";
import GlassCard from "../components/ui/GlassCard";
import DynamicIcon from "../components/ui/DynamicIcon";
import AnimatedCounter from "../components/ui/AnimatedCounter";
import CallToAction from "../components/home/CallToAction";

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        label="Industries"
        title="Industries We Serve"
        description="Specialized engineering and fabrication expertise across Nigeria's most critical industrial sectors."
        image="https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=1920&q=80"
      />

      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          {INDUSTRIES.map((industry, i) => (
            <div key={industry.id} id={industry.id} className="scroll-mt-24">
              <div className="grid lg:grid-cols-2 gap-12 items-start">
                <div className={i % 2 === 1 ? "lg:order-2" : ""}>
                  <div className="relative rounded-2xl overflow-hidden">
                    <img
                      src={industry.image}
                      alt={industry.title}
                      className="w-full h-80 object-cover"
                    />
                    <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-background to-transparent">
                      <div className="flex gap-6">
                        {industry.stats.map((stat) => (
                          <div key={stat.label}>
                            <div className="text-2xl font-bold text-text">{stat.value}</div>
                            <div className="text-xs text-text-muted">{stat.label}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
                <div className={i % 2 === 1 ? "lg:order-1" : ""}>
                  <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
                    <DynamicIcon name={industry.icon} className="w-7 h-7 text-primary" />
                  </div>
                  <h2 className="text-3xl font-bold text-text mb-4">{industry.title}</h2>
                  <p className="text-text-muted leading-relaxed mb-6">{industry.description}</p>
                  <h3 className="text-sm font-semibold text-text uppercase tracking-wider mb-4">
                    Key Capabilities
                  </h3>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {industry.capabilities.map((cap) => (
                      <li key={cap} className="flex items-start gap-2 text-text-muted text-sm">
                        <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                        {cap}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="py-20 md:py-28 bg-surface/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            label="Sector Impact"
            title="Delivering Across Nigeria"
            description="Our fabrication and engineering work spans the nation's most demanding industrial environments."
          />
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { value: 180, suffix: "+", label: "Oil & Gas Projects" },
              { value: 75, suffix: "+", label: "Energy Projects" },
              { value: 60, suffix: "+", label: "Marine Projects" },
              { value: 18, suffix: "", label: "States Covered" },
            ].map((stat, i) => (
              <GlassCard key={stat.label} delay={i * 0.1} className="text-center">
                <div className="text-4xl font-bold text-text mb-2">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </div>
                <div className="text-text-muted text-sm">{stat.label}</div>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      <CallToAction />
    </>
  );
}
