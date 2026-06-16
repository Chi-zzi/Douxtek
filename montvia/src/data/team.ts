export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  image: string;
}

export const LEADERSHIP: TeamMember[] = [
  {
    id: "1",
    name: "Eng. Chidi Okafor",
    role: "Chief Executive Officer",
    bio: "25+ years in industrial engineering and fabrication. Former project director at major EPC contractors with expertise in offshore and energy sector projects.",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=80",
  },
  {
    id: "2",
    name: "Eng. Ngozi Eze",
    role: "Chief Operations Officer",
    bio: "Expert in manufacturing operations and quality systems. ISO lead auditor with extensive experience managing large-scale fabrication facilities.",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80",
  },
  {
    id: "3",
    name: "Eng. Ibrahim Musa",
    role: "Chief Technical Officer",
    bio: "Structural and mechanical engineer specializing in offshore structures and pressure equipment. AWS certified welding inspector and ASME code specialist.",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80",
  },
  {
    id: "4",
    name: "Mrs. Amara Diallo",
    role: "Director of Business Development",
    bio: "Strategic business leader with deep relationships across Nigeria's oil & gas and industrial sectors. MBA from Lagos Business School.",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80",
  },
];

export const COMPANY_HISTORY = [
  {
    year: "2010",
    title: "Foundation",
    description: "Douxtek established in Lagos with a focus on precision machining and small-scale fabrication for local industrial clients.",
  },
  {
    year: "2014",
    title: "Facility Expansion",
    description: "Expanded to a 12,000 sqm fabrication facility on Lagos Island with CNC machining, welding bays, and overhead crane capacity.",
  },
  {
    year: "2017",
    title: "ISO Certification",
    description: "Achieved ISO 9001:2015 certification and secured first major oil & gas fabrication contract with an international operator.",
  },
  {
    year: "2020",
    title: "Offshore Capability",
    description: "Added offshore module fabrication capabilities and NCDMB registration, positioning for Nigerian content requirements.",
  },
  {
    year: "2023",
    title: "Regional Growth",
    description: "Surpassed 500 completed projects and expanded client base across 18 Nigerian states and select West African markets.",
  },
  {
    year: "2025",
    title: "Innovation Focus",
    description: "Invested in 5-axis CNC technology, advanced NDT equipment, and digital engineering workflows for next-generation fabrication.",
  },
] as const;
