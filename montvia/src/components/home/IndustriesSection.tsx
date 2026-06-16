import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { INDUSTRIES } from "../../data/industries";
import SectionHeader from "../ui/SectionHeader";
import DynamicIcon from "../ui/DynamicIcon";
import Button from "../ui/Button";

export default function IndustriesSection() {
  return (
    <section className="py-20 md:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          label="Industries"
          title="Serving Nigeria's Critical Sectors"
          description="Specialized fabrication and engineering expertise tailored to each industry's unique demands."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {INDUSTRIES.map((industry) => (
            <Link
              key={industry.id}
              to="/industries"
              className="group relative rounded-2xl overflow-hidden h-64"
            >
              <img
                src={industry.image}
                alt={industry.title}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-background/20 group-hover:via-background/70 transition-all" />
              <div className="relative h-full flex flex-col justify-end p-6">
                <div className="w-10 h-10 rounded-lg bg-primary/20 backdrop-blur flex items-center justify-center mb-3 group-hover:bg-primary/30 transition-colors">
                  <DynamicIcon name={industry.icon} className="w-5 h-5 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-text mb-1">{industry.title}</h3>
                <p className="text-text-muted text-sm line-clamp-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {industry.description}
                </p>
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button to="/industries" variant="outline" icon={ArrowRight}>
            Explore Industries
          </Button>
        </div>
      </div>
    </section>
  );
}
