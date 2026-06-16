import { motion } from "framer-motion";
import { cn } from "../../utils/cn";

interface PageHeroProps {
  title: string;
  description: string;
  label?: string;
  image?: string;
  className?: string;
}

export default function PageHero({
  title,
  description,
  label,
  image,
  className,
}: PageHeroProps) {
  return (
    <section
      className={cn(
        "relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden",
        className
      )}
    >
      {image && (
        <>
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${image})` }}
          />
          <div className="absolute inset-0 bg-background/85" />
        </>
      )}
      {!image && (
        <div className="absolute inset-0 hero-glow industrial-grid" />
      )}

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="max-w-3xl"
        >
          {label && (
            <span className="inline-block text-primary font-mono text-sm font-semibold tracking-widest uppercase mb-4">
              {label}
            </span>
          )}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-text tracking-tight mb-6">
            {title}
          </h1>
          <p className="text-lg md:text-xl text-text-muted leading-relaxed">
            {description}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
