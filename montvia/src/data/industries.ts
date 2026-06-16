export interface Industry {
  id: string;
  title: string;
  description: string;
  capabilities: string[];
  icon: string;
  image: string;
  stats: { label: string; value: string }[];
}

export const INDUSTRIES: Industry[] = [
  {
    id: "oil-gas",
    title: "Oil & Gas",
    description:
      "Comprehensive fabrication and engineering support for upstream, midstream, and downstream oil & gas operations across Nigeria's Niger Delta and offshore fields.",
    capabilities: [
      "Pipeline support structures",
      "Separator and vessel fabrication",
      "Offshore platform components",
      "Flowline and manifold assemblies",
      "Flare stack fabrication",
      "Wellhead equipment supports",
    ],
    icon: "Fuel",
    image: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=800&q=80",
    stats: [
      { label: "Projects Completed", value: "180+" },
      { label: "Offshore Modules", value: "45+" },
    ],
  },
  {
    id: "marine-offshore",
    title: "Marine & Offshore",
    description:
      "Specialized marine fabrication for vessels, offshore platforms, and port infrastructure. Corrosion-resistant solutions engineered for harsh maritime environments.",
    capabilities: [
      "Deck equipment fabrication",
      "Mooring and anchoring systems",
      "Marine piping and ducting",
      "Offshore module structures",
      "Ballast and cargo systems",
      "Corrosion protection coatings",
    ],
    icon: "Anchor",
    image: "https://images.unsplash.com/photo-1569263979104-865ab7cdaa47?w=800&q=80",
    stats: [
      { label: "Marine Projects", value: "60+" },
      { label: "Offshore Certifications", value: "12" },
    ],
  },
  {
    id: "energy-power",
    title: "Energy & Power",
    description:
      "Structural and mechanical fabrication for power generation plants, substations, renewable energy installations, and electrical infrastructure across West Africa.",
    capabilities: [
      "Power plant steel structures",
      "Transformer platforms and supports",
      "Cable tray and conduit systems",
      "Solar mounting structures",
      "Generator skid packages",
      "Switchgear enclosures",
    ],
    icon: "Zap",
    image: "https://images.unsplash.com/photo-1473341304170-971dccb5acae?w=800&q=80",
    stats: [
      { label: "Power Projects", value: "75+" },
      { label: "MW Supported", value: "2,500+" },
    ],
  },
  {
    id: "construction",
    title: "Construction",
    description:
      "Heavy structural steel and metalwork for commercial, industrial, and residential construction projects including high-rise buildings and warehouse complexes.",
    capabilities: [
      "Structural steel frameworks",
      "Staircases and handrails",
      "Roof trusses and purlins",
      "Facade support systems",
      "Mezzanine floor structures",
      "Architectural metalwork",
    ],
    icon: "HardHat",
    image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&q=80",
    stats: [
      { label: "Buildings Supported", value: "90+" },
      { label: "Tons Fabricated", value: "15,000+" },
    ],
  },
  {
    id: "manufacturing",
    title: "Manufacturing",
    description:
      "Precision components and custom machinery for manufacturing facilities including food processing, pharmaceuticals, automotive, and general industrial production.",
    capabilities: [
      "Production line equipment",
      "Conveyor and material handling",
      "Machine frames and guards",
      "Custom tooling and fixtures",
      "Process piping systems",
      "Maintenance parts fabrication",
    ],
    icon: "Factory",
    image: "https://images.unsplash.com/photo-1565793298595-6a879b1d9492?w=800&q=80",
    stats: [
      { label: "Manufacturing Clients", value: "50+" },
      { label: "Components Delivered", value: "10,000+" },
    ],
  },
  {
    id: "infrastructure",
    title: "Infrastructure",
    description:
      "Large-scale metal fabrication for bridges, highways, airports, ports, and public infrastructure projects supporting Nigeria's economic development.",
    capabilities: [
      "Bridge steel components",
      "Highway sign structures",
      "Airport ground support equipment",
      "Port crane structures",
      "Water treatment plant equipment",
      "Telecom tower fabrication",
    ],
    icon: "Landmark",
    image: "https://images.unsplash.com/photo-1545454675-3531b543be80?w=800&q=80",
    stats: [
      { label: "Infrastructure Projects", value: "40+" },
      { label: "States Served", value: "18" },
    ],
  },
];
