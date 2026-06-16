import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { Send, CheckCircle } from "lucide-react";
import Button from "../ui/Button";

interface ContactFormProps {
  variant?: "contact" | "quote" | "inquiry";
  className?: string;
}

export default function ContactForm({ variant = "contact", className }: ContactFormProps) {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1200);
  };

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className={`glass rounded-2xl p-8 md:p-12 text-center ${className ?? ""}`}
      >
        <CheckCircle className="w-16 h-16 text-primary mx-auto mb-4" />
        <h3 className="text-2xl font-bold text-text mb-2">Message Sent Successfully</h3>
        <p className="text-text-muted mb-6">
          Thank you for reaching out. Our team will respond within 24–48 business hours.
        </p>
        <Button variant="outline" onClick={() => setSubmitted(false)}>
          Send Another Message
        </Button>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className={`space-y-6 ${className ?? ""}`}>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label htmlFor="firstName" className="block text-sm font-medium text-text mb-2">
            First Name *
          </label>
          <input
            id="firstName"
            name="firstName"
            type="text"
            required
            className="w-full px-4 py-3 rounded-lg bg-background/50 border border-white/10 text-text placeholder:text-text-muted/50 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/30 transition-all"
            placeholder="John"
          />
        </div>
        <div>
          <label htmlFor="lastName" className="block text-sm font-medium text-text mb-2">
            Last Name *
          </label>
          <input
            id="lastName"
            name="lastName"
            type="text"
            required
            className="w-full px-4 py-3 rounded-lg bg-background/50 border border-white/10 text-text placeholder:text-text-muted/50 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/30 transition-all"
            placeholder="Doe"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-text mb-2">
            Email Address *
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            className="w-full px-4 py-3 rounded-lg bg-background/50 border border-white/10 text-text placeholder:text-text-muted/50 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/30 transition-all"
            placeholder="john@company.com"
          />
        </div>
        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-text mb-2">
            Phone Number
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            className="w-full px-4 py-3 rounded-lg bg-background/50 border border-white/10 text-text placeholder:text-text-muted/50 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/30 transition-all"
            placeholder="+234 800 000 0000"
          />
        </div>
      </div>

      <div>
        <label htmlFor="company" className="block text-sm font-medium text-text mb-2">
          Company / Organization
        </label>
        <input
          id="company"
          name="company"
          type="text"
          className="w-full px-4 py-3 rounded-lg bg-background/50 border border-white/10 text-text placeholder:text-text-muted/50 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/30 transition-all"
          placeholder="Your Company Ltd."
        />
      </div>

      {variant !== "contact" && (
        <div>
          <label htmlFor="service" className="block text-sm font-medium text-text mb-2">
            Service Required
          </label>
          <select
            id="service"
            name="service"
            className="w-full px-4 py-3 rounded-lg bg-background/50 border border-white/10 text-text focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/30 transition-all"
          >
            <option value="">Select a service</option>
            <option value="metal-fabrication">Metal Fabrication</option>
            <option value="precision-machining">Precision Machining</option>
            <option value="structural-steel">Structural Steel Fabrication</option>
            <option value="welding-assembly">Welding & Assembly</option>
            <option value="equipment-manufacturing">Industrial Equipment Manufacturing</option>
            <option value="plant-maintenance">Plant Maintenance Support</option>
            <option value="engineering-design">Engineering Design & Drafting</option>
            <option value="custom-fabrication">Custom Fabrication Solutions</option>
          </select>
        </div>
      )}

      <div>
        <label htmlFor="message" className="block text-sm font-medium text-text mb-2">
          {variant === "quote" ? "Project Details *" : "Message *"}
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          className="w-full px-4 py-3 rounded-lg bg-background/50 border border-white/10 text-text placeholder:text-text-muted/50 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/30 transition-all resize-none"
          placeholder={
            variant === "quote"
              ? "Describe your project scope, materials, quantities, and timeline..."
              : "How can we help you?"
          }
        />
      </div>

      <Button type="submit" size="lg" icon={Send} disabled={loading} className="w-full sm:w-auto">
        {loading
          ? "Sending..."
          : variant === "quote"
            ? "Request Quote"
            : variant === "inquiry"
              ? "Submit Inquiry"
              : "Send Message"}
      </Button>
    </form>
  );
}
