import { Link } from "react-router-dom";
import { ArrowRight, MapPin, Calendar } from "lucide-react";
import { PROJECTS } from "../../data/projects";
import SectionHeader from "../ui/SectionHeader";
import Button from "../ui/Button";

export default function FeaturedProjects() {
  const featured = PROJECTS.filter((p) => p.featured).slice(0, 3);

  return (
    <section className="py-20 md:py-28 bg-surface/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          label="Featured Work"
          title="Engineering Projects That Define Excellence"
          description="A selection of our most impactful fabrication and engineering projects across Nigeria."
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {featured.map((project) => (
            <Link
              key={project.id}
              to="/projects"
              className="group relative rounded-2xl overflow-hidden glass hover:shadow-xl hover:shadow-primary/5 transition-all duration-300"
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
                <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-primary/90 text-white text-xs font-semibold">
                  {project.industry}
                </span>
              </div>
              <div className="p-6">
                <h3 className="text-lg font-bold text-text mb-2 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-text-muted text-sm mb-4 line-clamp-2">{project.description}</p>
                <div className="flex items-center gap-4 text-xs text-text-muted">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3 h-3" /> {project.location}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" /> {project.year}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button to="/projects" icon={ArrowRight}>
            View All Projects
          </Button>
        </div>
      </div>
    </section>
  );
}
