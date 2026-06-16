import { ArrowRight, Phone } from "lucide-react";
import { COMPANY } from "../../data/company";
import Button from "../ui/Button";

export default function CallToAction() {
  return (
    <section className="py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl overflow-hidden">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage:
                "url(https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=1200&q=80)",
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/90 to-primary/20" />

          <div className="relative px-8 py-16 md:px-16 md:py-20 text-center md:text-left">
            <div className="max-w-2xl">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-text mb-4">
                Ready to Build Your Next Project?
              </h2>
              <p className="text-text-muted text-lg mb-8 leading-relaxed">
                Partner with {COMPANY.name} for precision engineering and fabrication
                solutions that meet the highest industry standards. Get a detailed quote
                within 48 hours.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button to="/contact" size="lg" icon={ArrowRight}>
                  Request a Quote
                </Button>
                <Button
                  href={`tel:${COMPANY.phone.replace(/\s/g, "")}`}
                  variant="outline"
                  size="lg"
                  icon={Phone}
                  iconPosition="left"
                >
                  Call Us Now
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
