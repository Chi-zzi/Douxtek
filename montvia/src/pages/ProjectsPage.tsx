import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Calendar, Building2, X } from "lucide-react";
import { PROJECTS, PROJECT_STATS, SUCCESS_STORIES } from "../data/projects";
import PageHero from "../components/ui/PageHero";
import SectionHeader from "../components/ui/SectionHeader";
import GlassCard from "../components/ui/GlassCard";
import AnimatedCounter from "../components/ui/AnimatedCounter";
import CallToAction from "../components/home/CallToAction";
import type { Project } from "../data/projects";

export default function ProjectsPage() {
  const [selected, setSelected] = useState<Project | null>(null);

  return (
    <>
      <PageHero
        label="Projects"
        title="Engineering Excellence in Action"
        description="Explore our portfolio of precision fabrication and engineering projects delivered across Nigeria's industrial landscape."
        image="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=1920&q=80"
      />

      <section className="py-16 bg-surface/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {PROJECT_STATS.map((stat, i) => (
              <GlassCard key={stat.label} delay={i * 0.1} className="text-center !p-6">
                <div className="text-3xl md:text-4xl font-bold text-text">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </div>
                <div className="text-text-muted text-sm mt-2">{stat.label}</div>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            label="Portfolio"
            title="Featured Engineering Projects"
            description="From offshore modules to power plant structures — delivering complex fabrication at scale."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PROJECTS.map((project, i) => (
              <motion.button
                key={project.id}
                type="button"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                onClick={() => setSelected(project)}
                className="text-left group rounded-2xl overflow-hidden glass hover:shadow-xl hover:shadow-primary/5 transition-all cursor-pointer"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {project.featured && (
                    <span className="absolute top-3 right-3 px-2 py-1 rounded bg-accent/90 text-background text-xs font-bold">
                      Featured
                    </span>
                  )}
                </div>
                <div className="p-5">
                  <span className="text-xs text-primary font-semibold">{project.industry}</span>
                  <h3 className="text-lg font-bold text-text mt-1 mb-2 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <div className="flex items-center gap-3 text-xs text-text-muted">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3 h-3" /> {project.location}
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" /> {project.year}
                    </span>
                  </div>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 bg-surface/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            label="Case Studies"
            title="Client Success Stories"
            description="Measurable outcomes from our most impactful engineering partnerships."
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SUCCESS_STORIES.map((story, i) => (
              <GlassCard key={story.title} delay={i * 0.1}>
                <div className="text-2xl font-bold text-primary mb-4">{story.metric}</div>
                <h3 className="text-lg font-bold text-text mb-2">{story.title}</h3>
                <p className="text-sm text-text-muted mb-3">{story.client}</p>
                <p className="text-text-muted text-sm leading-relaxed">{story.description}</p>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm"
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="glass rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            >
              <div className="relative h-56">
                <img
                  src={selected.image}
                  alt={selected.title}
                  className="w-full h-full object-cover rounded-t-2xl"
                />
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="absolute top-4 right-4 w-10 h-10 rounded-full bg-background/80 flex items-center justify-center text-text hover:bg-background transition-colors"
                  aria-label="Close"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="p-6 md:p-8">
                <span className="text-sm text-primary font-semibold">{selected.industry}</span>
                <h2 className="text-2xl font-bold text-text mt-1 mb-4">{selected.title}</h2>
                <div className="flex flex-wrap gap-4 text-sm text-text-muted mb-6">
                  <span className="flex items-center gap-1">
                    <Building2 className="w-4 h-4" /> {selected.client}
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" /> {selected.location}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" /> {selected.year}
                  </span>
                </div>
                <p className="text-text-muted leading-relaxed mb-6">{selected.description}</p>
                <h3 className="font-semibold text-text mb-3">Project Scope</h3>
                <ul className="space-y-2 mb-6">
                  {selected.scope.map((item) => (
                    <li key={item} className="text-text-muted text-sm flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="flex gap-6">
                  {selected.stats.map((stat) => (
                    <div key={stat.label}>
                      <div className="text-xl font-bold text-text">{stat.value}</div>
                      <div className="text-xs text-text-muted">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <CallToAction />
    </>
  );
}
