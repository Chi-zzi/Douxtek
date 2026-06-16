export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  content: string;
  rating: number;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "1",
    name: "Eng. Adebayo Okonkwo",
    role: "Project Manager",
    company: "Atlantic Energy Resources",
    content:
      "Douxtek delivered our offshore module fabrication with exceptional precision and professionalism. Their quality control processes gave us complete confidence throughout the project lifecycle.",
    rating: 5,
  },
  {
    id: "2",
    name: "Sarah Mitchell",
    role: "Procurement Director",
    company: "West African Power Consortium",
    content:
      "We've partnered with Douxtek on three major power plant projects. Their structural steel work consistently meets international standards, and their team understands the urgency of energy sector timelines.",
    rating: 5,
  },
  {
    id: "3",
    name: "Capt. Emeka Nwosu",
    role: "Operations Director",
    company: "Lagos Maritime Services",
    content:
      "The marine dry dock gate fabrication exceeded our specifications. Douxtek's engineering team solved complex design challenges and delivered a robust, corrosion-resistant solution.",
    rating: 5,
  },
  {
    id: "4",
    name: "Dr. Fatima Bello",
    role: "Chief Engineer",
    company: "Niger Delta Petroleum",
    content:
      "During our refinery turnaround, Douxtek's emergency response and fabrication speed were outstanding. They fabricated critical piping spools in 72 hours — a testament to their capabilities.",
    rating: 5,
  },
];
