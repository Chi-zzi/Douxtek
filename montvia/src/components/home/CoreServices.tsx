import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { SERVICES } from "../../data/services";
import SectionHeader from "../ui/SectionHeader";
import GlassCard from "../ui/GlassCard";
import DynamicIcon from "../ui/DynamicIcon";
import Button from "../ui/Button";

export default function CoreServices() {
  const featured = SERVICES.slice(0, 6);

  return (
    <section className="py-20 md:py-28 bg-surface/50 relative industrial-grid">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          label="Our Services"
          title="Comprehensive Engineering Solutions"
          description="End-to-end fabrication and engineering capabilities designed for industrial excellence."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map((service, i) => (
            <GlassCard key={service.id} delay={i * 0.08}>
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-5">
                <DynamicIcon name={service.icon} className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-text mb-3">{service.title}</h3>
              <p className="text-text-muted text-sm leading-relaxed mb-4 line-clamp-3">
                {service.description}
              </p>
              <Link
                to="/services"
                className="inline-flex items-center gap-1 text-sm text-primary font-semibold hover:gap-2 transition-all"
              >
                Learn more <ArrowRight className="w-4 h-4" />
              </Link>
            </GlassCard>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button to="/services" variant="outline" icon={ArrowRight}>
            View All Services
          </Button>
        </div>
      </div>
    </section>
  );
}
