export interface Service {
  id: string;
  title: string;
  description: string;
  features: string[];
  icon: string;
  image: string;
}

export const SERVICES: Service[] = [
  {
    id: "metal-fabrication",
    title: "Metal Fabrication",
    description:
      "Comprehensive metal fabrication services for industrial components, structural elements, and custom assemblies using carbon steel, stainless steel, and specialty alloys.",
    features: [
      "Sheet metal cutting and forming",
      "Plate rolling and bending",
      "Custom brackets and supports",
      "Industrial ductwork and piping",
    ],
    icon: "Hammer",
    image: "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=800&q=80",
  },
  {
    id: "precision-machining",
    title: "Precision Machining",
    description:
      "High-tolerance CNC machining for critical components with micron-level accuracy. Our multi-axis machining centers handle complex geometries for demanding applications.",
    features: [
      "5-axis CNC milling",
      "Turning and boring operations",
      "Prototype to production runs",
      "Tight tolerance finishing",
    ],
    icon: "Settings",
    image: "https://images.unsplash.com/photo-1565043666747-69f6646db940?w=800&q=80",
  },
  {
    id: "structural-steel",
    title: "Structural Steel Fabrication",
    description:
      "Design, fabrication, and erection of structural steel frameworks for industrial plants, offshore modules, commercial buildings, and infrastructure projects.",
    features: [
      "Steel frame fabrication",
      "Platform and walkway systems",
      "Offshore module structures",
      "Connection design and detailing",
    ],
    icon: "Building2",
    image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800&q=80",
  },
  {
    id: "welding-assembly",
    title: "Welding & Assembly",
    description:
      "Certified welding services including MIG, TIG, SMAW, and SAW processes. Full assembly capabilities for skids, modules, and integrated equipment packages.",
    features: [
      "AWS D1.1 certified welding",
      "NDT testing (RT, UT, MT, PT)",
      "Skid and module assembly",
      "Field welding support",
    ],
    icon: "Flame",
    image: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=800&q=80",
  },
  {
    id: "equipment-manufacturing",
    title: "Industrial Equipment Manufacturing",
    description:
      "Design and manufacture of process equipment, pressure vessels, storage tanks, heat exchangers, and custom industrial machinery for energy and manufacturing sectors.",
    features: [
      "Pressure vessel fabrication",
      "Process skids and packages",
      "Storage tank construction",
      "Custom industrial machinery",
    ],
    icon: "Cog",
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&q=80",
  },
  {
    id: "plant-maintenance",
    title: "Plant Maintenance Support",
    description:
      "Scheduled and emergency maintenance support for industrial facilities including equipment repair, replacement parts fabrication, and shutdown turnaround services.",
    features: [
      "Preventive maintenance programs",
      "Emergency repair fabrication",
      "Shutdown turnaround support",
      "Spare parts manufacturing",
    ],
    icon: "Wrench",
    image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=800&q=80",
  },
  {
    id: "engineering-design",
    title: "Engineering Design & Drafting",
    description:
      "In-house engineering team providing 3D modeling, structural analysis, fabrication drawings, and technical documentation using industry-standard CAD/CAM software.",
    features: [
      "3D CAD modeling (SolidWorks, AutoCAD)",
      "Structural analysis and FEA",
      "Fabrication and shop drawings",
      "As-built documentation",
    ],
    icon: "PenTool",
    image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80",
  },
  {
    id: "custom-fabrication",
    title: "Custom Fabrication Solutions",
    description:
      "Bespoke engineering solutions tailored to unique project requirements. From concept to completion, we solve complex fabrication challenges across industries.",
    features: [
      "Concept-to-completion projects",
      "Reverse engineering services",
      "Specialty alloy fabrication",
      "Multi-discipline integration",
    ],
    icon: "Sparkles",
    image: "https://images.unsplash.com/photo-1581094794279-c8112a89af12?w=800&q=80",
  },
];
