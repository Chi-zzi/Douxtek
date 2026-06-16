export interface Project {
  id: string;
  title: string;
  client: string;
  industry: string;
  location: string;
  year: string;
  description: string;
  scope: string[];
  image: string;
  stats: { label: string; value: string }[];
  featured?: boolean;
}

export const PROJECTS: Project[] = [
  {
    id: "offshore-platform-module",
    title: "Offshore Platform Module Fabrication",
    client: "Major IOC Operator",
    industry: "Oil & Gas",
    location: "Bonny Island, Rivers State",
    year: "2025",
    description:
      "Design and fabrication of a 120-ton offshore process module including piping supports, equipment skids, and structural steel framework for a deepwater production platform.",
    scope: [
      "120-ton structural steel module",
      "48-inch pipe rack fabrication",
      "Equipment skid packages (×4)",
      "Full NDT and coating application",
    ],
    image: "https://images.unsplash.com/photo-1565043666747-69f6646db940?w=800&q=80",
    stats: [
      { label: "Tonnage", value: "120T" },
      { label: "Duration", value: "8 months" },
    ],
    featured: true,
  },
  {
    id: "power-plant-structures",
    title: "Power Plant Structural Steel Package",
    client: "Independent Power Producer",
    industry: "Energy & Power",
    location: "Ibadan, Oyo State",
    year: "2024",
    description:
      "Complete structural steel package for a 450MW combined-cycle power plant including turbine hall structures, pipe bridges, and equipment platforms.",
    scope: [
      "2,800 tons structural steel",
      "Turbine hall framework",
      "Pipe bridge systems",
      "Equipment access platforms",
    ],
    image: "https://images.unsplash.com/photo-1473341304170-971dccb5acae?w=800&q=80",
    stats: [
      { label: "Steel Tonnage", value: "2,800T" },
      { label: "Duration", value: "14 months" },
    ],
    featured: true,
  },
  {
    id: "marine-dry-dock",
    title: "Marine Dry Dock Gate Fabrication",
    client: "Lagos Port Authority",
    industry: "Marine & Offshore",
    location: "Apapa, Lagos",
    year: "2024",
    description:
      "Fabrication and installation of caisson dry dock gates with integrated sealing systems, mooring bollards, and fender assemblies for a commercial ship repair facility.",
    scope: [
      "Caisson gate fabrication (85T)",
      "Mooring bollard systems",
      "Rubber fender assemblies",
      "Hydraulic hinge mechanisms",
    ],
    image: "https://images.unsplash.com/photo-1569263979104-865ab7cdaa47?w=800&q=80",
    stats: [
      { label: "Gate Weight", value: "85T" },
      { label: "Duration", value: "10 months" },
    ],
    featured: true,
  },
  {
    id: "refinery-piping",
    title: "Refinery Piping & Support Systems",
    client: "National Refinery Operator",
    industry: "Oil & Gas",
    location: "Warri, Delta State",
    year: "2023",
    description:
      "Fabrication of high-pressure piping spools, pipe supports, and structural steel for a refinery turnaround project involving critical process units.",
    scope: [
      "3,200 linear meters of piping",
      "450 pipe support assemblies",
      "Hot tap and line stop fittings",
      "Stress analysis documentation",
    ],
    image: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=800&q=80",
    stats: [
      { label: "Piping Length", value: "3.2KM" },
      { label: "Duration", value: "6 months" },
    ],
    featured: false,
  },
  {
    id: "warehouse-complex",
    title: "Industrial Warehouse Complex",
    client: "Logistics Corporation",
    industry: "Construction",
    location: "Lekki Free Zone, Lagos",
    year: "2023",
    description:
      "Design, fabrication, and erection of a 15,000 sqm warehouse complex with clear-span steel framing, mezzanine levels, and integrated crane runway systems.",
    scope: [
      "15,000 sqm clear-span structure",
      "10-ton overhead crane runway",
      "Mezzanine floor systems",
      "Cladding support framework",
    ],
    image: "https://images.unsplash.com/photo-1545454675-3531b543be80?w=800&q=80",
    stats: [
      { label: "Floor Area", value: "15,000m²" },
      { label: "Duration", value: "12 months" },
    ],
    featured: false,
  },
  {
    id: "gas-processing-skid",
    title: "Gas Processing Skid Package",
    client: "Indigenous Gas Company",
    industry: "Oil & Gas",
    location: "Uyo, Akwa Ibom State",
    year: "2025",
    description:
      "Complete design and fabrication of a modular gas processing skid including separators, heat exchangers, piping, and instrumentation mounting structures.",
    scope: [
      "Modular skid (45T total weight)",
      "Process vessel supports",
      "Instrument panel structures",
      "Factory acceptance testing",
    ],
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&q=80",
    stats: [
      { label: "Skid Weight", value: "45T" },
      { label: "Duration", value: "5 months" },
    ],
    featured: true,
  },
];

export const PROJECT_STATS = [
  { value: 500, suffix: "+", label: "Projects Completed" },
  { value: 50000, suffix: "+", label: "Tons Fabricated" },
  { value: 120, suffix: "+", label: "Active Clients" },
  { value: 18, suffix: "", label: "States Covered" },
] as const;

export const SUCCESS_STORIES = [
  {
    title: "Accelerated Offshore Delivery",
    client: "Major IOC Operator",
    description:
      "Delivered a critical offshore module 3 weeks ahead of schedule through optimized fabrication sequencing and parallel work streams, saving the client significant rig standby costs.",
    metric: "3 weeks early",
  },
  {
    title: "Zero-Defect Power Plant Package",
    client: "Independent Power Producer",
    description:
      "Achieved zero NCR (Non-Conformance Reports) on a 2,800-ton structural steel package through rigorous QA/QC processes and certified welding procedures.",
    metric: "0 NCRs",
  },
  {
    title: "Emergency Refinery Support",
    client: "National Refinery Operator",
    description:
      "Responded to an emergency turnaround requirement with 24-hour mobilization, fabricating and delivering critical piping spools within 72 hours to minimize plant downtime.",
    metric: "72-hour turnaround",
  },
] as const;
