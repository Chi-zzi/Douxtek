export const COMPANY = {
  name: "Douxtek",
  tagline: "Precision Engineering. Built for Performance.",
  address: "13 Broad Street, Lagos Island, Lagos, 101201, Nigeria",
  email: "info@douxtek.com",
  phone: "+234 803 456 7890",
  phoneAlt: "+234 701 234 5678",
  hours: {
    weekdays: "Monday – Friday: 7:00 AM – 6:00 PM",
    saturday: "Saturday: 8:00 AM – 2:00 PM",
    sunday: "Sunday: Closed",
  },
  social: {
    linkedin: "https://linkedin.com/company/douxtek",
    twitter: "https://twitter.com/douxtek",
    facebook: "https://facebook.com/douxtek",
  },
} as const;

export const NAV_LINKS = [
  { label: "Home", path: "/" },
  { label: "Services", path: "/services" },
  { label: "Industries", path: "/industries" },
  { label: "Projects", path: "/projects" },
  { label: "About", path: "/about" },
  { label: "Contact", path: "/contact" },
] as const;

export const STATS = [
  { value: 15, suffix: "+", label: "Years of Excellence" },
  { value: 500, suffix: "+", label: "Projects Delivered" },
  { value: 120, suffix: "+", label: "Industrial Clients" },
  { value: 98, suffix: "%", label: "Client Satisfaction" },
] as const;

export const CERTIFICATIONS = [
  {
    name: "ISO 9001:2015",
    description: "Quality Management Systems certified for consistent engineering excellence.",
    icon: "Award",
  },
  {
    name: "ISO 14001:2015",
    description: "Environmental management standards for sustainable industrial operations.",
    icon: "Leaf",
  },
  {
    name: "OHSAS 45001",
    description: "Occupational health and safety management across all fabrication facilities.",
    icon: "ShieldCheck",
  },
  {
    name: "AWS D1.1 Certified",
    description: "American Welding Society structural welding certification for critical applications.",
    icon: "Flame",
  },
  {
    name: "ASME Compliance",
    description: "Pressure vessel and piping fabrication meeting international standards.",
    icon: "Gauge",
  },
  {
    name: "NCDMB Registered",
    description: "Nigerian Content Development and Monitoring Board registered vendor.",
    icon: "BadgeCheck",
  },
] as const;

export const CORE_VALUES = [
  {
    title: "Precision",
    description: "Every measurement, cut, and weld executed to exacting tolerances.",
    icon: "Crosshair",
  },
  {
    title: "Integrity",
    description: "Transparent processes, honest timelines, and accountable delivery.",
    icon: "Handshake",
  },
  {
    title: "Safety First",
    description: "Zero-compromise safety culture protecting our people and your projects.",
    icon: "HardHat",
  },
  {
    title: "Innovation",
    description: "Advanced CNC, CAD/CAM, and fabrication technologies for superior outcomes.",
    icon: "Lightbulb",
  },
] as const;

export const WHY_CHOOSE = [
  {
    title: "End-to-End Capability",
    description: "From engineering design through fabrication, assembly, and on-site installation — one accountable partner.",
    icon: "Layers",
  },
  {
    title: "Industry Expertise",
    description: "Deep experience across oil & gas, marine, energy, and heavy industrial sectors in Nigeria and West Africa.",
    icon: "Factory",
  },
  {
    title: "Quality Assurance",
    description: "Rigorous QA/QC protocols with full traceability, NDT testing, and certified welding procedures.",
    icon: "ClipboardCheck",
  },
  {
    title: "Rapid Turnaround",
    description: "Optimized production workflows and in-house capabilities reduce lead times without compromising quality.",
    icon: "Timer",
  },
  {
    title: "Skilled Workforce",
    description: "Certified welders, machinists, and engineers with decades of combined industrial experience.",
    icon: "Users",
  },
  {
    title: "Local Presence",
    description: "Lagos-based facility with strategic positioning for Nigerian industrial and offshore projects.",
    icon: "MapPin",
  },
] as const;

export const EQUIPMENT = [
  "CNC Machining Centers (5-Axis)",
  "Plasma & Laser Cutting Systems",
  "Heavy-Duty Press Brakes (400T)",
  "Submerged Arc Welding Stations",
  "Overhead Cranes (50T Capacity)",
  "Coordinate Measuring Machines (CMM)",
  "Sandblasting & Coating Booths",
  "Pipe Bending & Rolling Equipment",
] as const;

export const SAFETY_STANDARDS = [
  "Comprehensive HSE management system",
  "Daily toolbox talks and safety briefings",
  "PPE compliance across all work zones",
  "Regular third-party safety audits",
  "Emergency response and fire safety protocols",
  "Confined space and hot work permits",
] as const;

export const QA_PROCESS = [
  { step: "01", title: "Material Verification", description: "Incoming material inspection with mill certificates and chemical analysis." },
  { step: "02", title: "In-Process Inspection", description: "Dimensional checks at every fabrication stage against engineering drawings." },
  { step: "03", title: "Welding Qualification", description: "WPS/PQR qualified welders with visual and NDT examination." },
  { step: "04", title: "Final QC & Documentation", description: "Complete dossier including test reports, certificates, and as-built drawings." },
] as const;
