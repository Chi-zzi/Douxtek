import { WHY_CHOOSE } from "../../data/company";
import SectionHeader from "../ui/SectionHeader";
import GlassCard from "../ui/GlassCard";
import DynamicIcon from "../ui/DynamicIcon";

export default function WhyChooseUs() {
  return (
    <section className="py-20 md:py-28 relative">
      <div className="absolute inset-0 hero-glow" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          label="Why Douxtek"
          title="Built on Precision, Driven by Performance"
          description="What sets us apart in Nigeria's competitive engineering landscape."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {WHY_CHOOSE.map((item, i) => (
            <GlassCard key={item.title} delay={i * 0.08}>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center shrink-0">
                  <DynamicIcon name={item.icon} className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-text mb-2">{item.title}</h3>
                  <p className="text-text-muted text-sm leading-relaxed">{item.description}</p>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}
