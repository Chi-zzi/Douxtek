import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import SectionHeader from "../ui/SectionHeader";
import Button from "../ui/Button";

const HIGHLIGHTS = [
  "15+ years of industrial engineering excellence",
  "12,000 sqm state-of-the-art fabrication facility",
  "Certified welders and qualified engineering team",
  "Full QA/QC with NDT testing capabilities",
  "Serving 18 states across Nigeria",
];

export default function CompanyOverview() {
  return (
    <section className="py-20 md:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="rounded-2xl overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&q=80"
                alt="Douxtek fabrication facility"
                className="w-full h-[400px] md:h-[500px] object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 glass rounded-xl p-6 shadow-xl max-w-[200px]">
              <div className="text-3xl font-bold text-primary">2010</div>
              <div className="text-sm text-text-muted">Established in Lagos, Nigeria</div>
            </div>
          </motion.div>

          <div>
            <SectionHeader
              label="About Douxtek"
              title="Nigeria's Trusted Engineering Partner"
              description="From our Lagos Island facility, we deliver precision-engineered metal fabrication and structural solutions that power Nigeria's industrial growth."
              align="left"
              className="mb-8"
            />

            <p className="text-text-muted leading-relaxed mb-6">
              Douxtek combines advanced fabrication technology with deep industry expertise
              to serve the most demanding sectors — oil & gas, marine, energy, construction,
              and heavy manufacturing. Our integrated approach covers engineering design,
              fabrication, assembly, and field support.
            </p>

            <ul className="space-y-3 mb-8">
              {HIGHLIGHTS.map((item) => (
                <li key={item} className="flex items-start gap-3 text-text-muted">
                  <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <Button to="/about" variant="outline" icon={ArrowRight}>
              Learn Our Story
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
