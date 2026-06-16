import { CERTIFICATIONS } from "../../data/company";
import SectionHeader from "../ui/SectionHeader";
import GlassCard from "../ui/GlassCard";
import DynamicIcon from "../ui/DynamicIcon";

export default function Certifications() {
  return (
    <section className="py-20 md:py-28 bg-surface/50 industrial-grid">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          label="Quality & Standards"
          title="Certifications You Can Trust"
          description="Our commitment to quality, safety, and environmental responsibility is validated by internationally recognized certifications."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {CERTIFICATIONS.map((cert, i) => (
            <GlassCard key={cert.name} delay={i * 0.06}>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center shrink-0">
                  <DynamicIcon name={cert.icon} className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-text mb-2">{cert.name}</h3>
                  <p className="text-text-muted text-sm leading-relaxed">{cert.description}</p>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}
