import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Play, Shield, Award, Users } from "lucide-react";
import { COMPANY, STATS } from "../../data/company";
import Button from "../ui/Button";
import AnimatedCounter from "../ui/AnimatedCounter";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url(https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=1920&q=80)",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-background via-background/95 to-background/70" />
      <div className="absolute inset-0 hero-glow industrial-grid" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 md:py-40 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm text-primary font-mono mb-6">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              ISO 9001:2015 Certified · Lagos, Nigeria
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-text leading-[1.1] tracking-tight mb-6">
              Precision{" "}
              <span className="gradient-text">Engineering</span>
              <br />
              Built for Performance
            </h1>

            <p className="text-lg md:text-xl text-text-muted leading-relaxed mb-8 max-w-xl">
              {COMPANY.name} delivers world-class metal fabrication and engineering
              solutions for Nigeria&apos;s oil & gas, energy, marine, and industrial sectors.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <Button to="/contact" size="lg" icon={ArrowRight}>
                Request a Quote
              </Button>
              <Button to="/projects" variant="outline" size="lg" icon={Play} iconPosition="left">
                View Projects
              </Button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
              {STATS.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + i * 0.1 }}
                >
                  <div className="text-2xl md:text-3xl font-bold text-text">
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                  </div>
                  <div className="text-xs md:text-sm text-text-muted mt-1">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="hidden lg:block"
          >
            <div className="relative">
              <div className="glass rounded-2xl p-8 gradient-border">
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { icon: Shield, label: "Safety Certified", value: "OHSAS 45001" },
                    { icon: Award, label: "Quality Standard", value: "ISO 9001" },
                    { icon: Users, label: "Expert Team", value: "150+ Engineers" },
                    { icon: ArrowRight, label: "Projects Done", value: "500+" },
                  ].map((item, i) => (
                    <motion.div
                      key={item.label}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.6 + i * 0.1 }}
                      className="glass rounded-xl p-5 hover:border-primary/20 transition-colors"
                    >
                      <item.icon className="w-6 h-6 text-primary mb-3" />
                      <div className="text-sm text-text-muted">{item.label}</div>
                      <div className="text-lg font-bold text-text">{item.value}</div>
                    </motion.div>
                  ))}
                </div>
              </div>

              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-6 -right-6 glass rounded-xl px-4 py-3 shadow-xl"
              >
                <div className="text-xs text-text-muted">Fabrication Capacity</div>
                <div className="text-xl font-bold text-accent">50,000+ Tons</div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <Link
          to="/services"
          className="flex flex-col items-center gap-2 text-text-muted hover:text-primary transition-colors"
        >
          <span className="text-xs font-mono tracking-widest uppercase">Explore</span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-5 h-8 rounded-full border-2 border-current flex justify-center pt-1.5"
          >
            <div className="w-1 h-2 rounded-full bg-current" />
          </motion.div>
        </Link>
      </motion.div>
    </section>
  );
}
