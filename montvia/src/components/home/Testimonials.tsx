import { Star, Quote } from "lucide-react";
import { TESTIMONIALS } from "../../data/testimonials";
import SectionHeader from "../ui/SectionHeader";
import GlassCard from "../ui/GlassCard";

export default function Testimonials() {
  return (
    <section className="py-20 md:py-28 relative">
      <div className="absolute inset-0 hero-glow" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          label="Testimonials"
          title="Trusted by Industry Leaders"
          description="What our clients say about working with Douxtek on critical engineering projects."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {TESTIMONIALS.map((testimonial, i) => (
            <GlassCard key={testimonial.id} delay={i * 0.1}>
              <Quote className="w-8 h-8 text-primary/30 mb-4" />
              <p className="text-text-muted leading-relaxed mb-6 italic">
                &ldquo;{testimonial.content}&rdquo;
              </p>
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-semibold text-text">{testimonial.name}</div>
                  <div className="text-sm text-text-muted">
                    {testimonial.role}, {testimonial.company}
                  </div>
                </div>
                <div className="flex gap-0.5">
                  {Array.from({ length: testimonial.rating }).map((_, j) => (
                    <Star key={j} className="w-4 h-4 fill-accent text-accent" />
                  ))}
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}
