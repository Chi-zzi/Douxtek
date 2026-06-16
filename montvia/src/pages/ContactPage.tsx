import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Phone, MapPin, Clock, ChevronDown } from "lucide-react";
import { COMPANY } from "../data/company";
import { FAQS } from "../data/faq";
import PageHero from "../components/ui/PageHero";
import SectionHeader from "../components/ui/SectionHeader";
import GlassCard from "../components/ui/GlassCard";
import ContactForm from "../components/forms/ContactForm";

function FAQItem({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false);

  return (
    <GlassCard hover={false} className="!p-0 overflow-hidden">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between p-6 text-left cursor-pointer"
      >
        <span className="font-semibold text-text pr-4">{question}</span>
        <ChevronDown
          className={`w-5 h-5 text-primary shrink-0 transition-transform duration-300 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <p className="px-6 pb-6 text-text-muted text-sm leading-relaxed">{answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </GlassCard>
  );
}

export default function ContactPage() {
  return (
    <>
      <PageHero
        label="Contact"
        title="Let's Build Together"
        description="Reach out for project inquiries, quotations, or to discuss your engineering and fabrication requirements."
        image="https://images.unsplash.com/photo-1423666639041-f5600c067c93?w=1920&q=80"
      />

      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-12">
            <div className="lg:col-span-2 space-y-6">
              <SectionHeader
                label="Get in Touch"
                title="Contact Information"
                description="Our team is ready to discuss your next project."
                align="left"
                className="mb-0"
              />

              {[
                {
                  icon: MapPin,
                  title: "Office Location",
                  content: COMPANY.address,
                },
                {
                  icon: Phone,
                  title: "Phone",
                  content: (
                    <div className="space-y-1">
                      <a href={`tel:${COMPANY.phone.replace(/\s/g, "")}`} className="block hover:text-primary transition-colors">
                        {COMPANY.phone}
                      </a>
                      <a href={`tel:${COMPANY.phoneAlt.replace(/\s/g, "")}`} className="block hover:text-primary transition-colors">
                        {COMPANY.phoneAlt}
                      </a>
                    </div>
                  ),
                },
                {
                  icon: Mail,
                  title: "Email",
                  content: (
                    <a href={`mailto:${COMPANY.email}`} className="hover:text-primary transition-colors">
                      {COMPANY.email}
                    </a>
                  ),
                },
                {
                  icon: Clock,
                  title: "Business Hours",
                  content: (
                    <div className="space-y-1 text-sm">
                      <p>{COMPANY.hours.weekdays}</p>
                      <p>{COMPANY.hours.saturday}</p>
                      <p>{COMPANY.hours.sunday}</p>
                    </div>
                  ),
                },
              ].map((item) => (
                <GlassCard key={item.title} hover={false}>
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                      <item.icon className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-text mb-1">{item.title}</h3>
                      <div className="text-text-muted text-sm">{item.content}</div>
                    </div>
                  </div>
                </GlassCard>
              ))}

              <div className="rounded-2xl overflow-hidden h-48 glass">
                <iframe
                  title="Douxtek Office Location"
                  src="https://maps.google.com/maps?q=13+Broad+Street,+Lagos+Island,+Lagos,+Nigeria&output=embed"
                  className="w-full h-full border-0 grayscale opacity-80"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>

            <div className="lg:col-span-3">
              <GlassCard hover={false} className="!p-8 md:!p-10">
                <h2 className="text-2xl font-bold text-text mb-2">Send Us a Message</h2>
                <p className="text-text-muted text-sm mb-8">
                  Fill out the form below and our team will respond within 24–48 business hours.
                </p>
                <ContactForm variant="contact" />
              </GlassCard>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 bg-surface/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            <GlassCard hover={false} className="!p-8 md:!p-10">
              <h2 className="text-2xl font-bold text-text mb-2">Request a Quote</h2>
              <p className="text-text-muted text-sm mb-8">
                Provide project details for a comprehensive quotation including scope, timeline, and pricing.
              </p>
              <ContactForm variant="quote" />
            </GlassCard>
            <GlassCard hover={false} className="!p-8 md:!p-10">
              <h2 className="text-2xl font-bold text-text mb-2">Project Inquiry</h2>
              <p className="text-text-muted text-sm mb-8">
                Have a complex engineering challenge? Tell us about your requirements and our technical team will assess feasibility.
              </p>
              <ContactForm variant="inquiry" />
            </GlassCard>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            label="FAQ"
            title="Frequently Asked Questions"
            description="Common questions about our services, capabilities, and project process."
          />
          <div className="space-y-4">
            {FAQS.map((faq) => (
              <FAQItem key={faq.id} question={faq.question} answer={faq.answer} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
