export interface Tool {
  id: number;
  name: string;
  description: string;
  category: string;
  type: "calculator" | "converter" | "formula";
  icon: string;
  tags: string[];
  page: "design" | "calculations" | "reference";
}

export const TOOLS: Tool[] = [
  // Converters
  {
    id: 1001,
    name: "Length Converter",
    description:
      "Convert between metres, feet, inches, kilometres, miles and more.",
    category: "Design",
    type: "converter",
    icon: "Ruler",
    tags: ["length", "distance", "metric", "imperial"],
    page: "design",
  },
  {
    id: 1002,
    name: "Area Converter",
    description: "Convert between m², ft², cm², acres, hectares and more.",
    category: "Design",
    type: "converter",
    icon: "Square",
    tags: ["area", "surface", "metric", "imperial"],
    page: "design",
  },
  {
    id: 1003,
    name: "Volume Converter",
    description: "Convert between m³, litres, gallons, cubic feet and more.",
    category: "Design",
    type: "converter",
    icon: "Box",
    tags: ["volume", "capacity", "metric", "imperial"],
    page: "design",
  },
  {
    id: 1004,
    name: "Stress / Pressure Converter",
    description: "Convert between Pa, kPa, MPa, GPa, psi, ksi and bar.",
    category: "Design",
    type: "converter",
    icon: "Gauge",
    tags: ["stress", "pressure", "force", "structural"],
    page: "design",
  },
  // Calculators
  {
    id: 1005,
    name: "Beam Load Calculator",
    description:
      "Compute max moment, shear, and deflection for a simply supported beam with UDL.",
    category: "Calculations",
    type: "calculator",
    icon: "BarChart3",
    tags: ["beam", "structural", "moment", "shear", "deflection"],
    page: "calculations",
  },
  {
    id: 1006,
    name: "Stress / Strain Calculator",
    description:
      "Calculate normal stress, strain, modulus, and deformation from force and geometry.",
    category: "Calculations",
    type: "calculator",
    icon: "Activity",
    tags: ["stress", "strain", "deformation", "materials"],
    page: "calculations",
  },
  {
    id: 1007,
    name: "Concrete Mix Calculator",
    description:
      "Estimate cement, sand, aggregate and water quantities for a concrete mix design.",
    category: "Calculations",
    type: "calculator",
    icon: "Layers",
    tags: ["concrete", "mix", "cement", "aggregate", "materials"],
    page: "calculations",
  },
  {
    id: 1008,
    name: "Reinforcement Calculator",
    description:
      "Determine required steel area, bar count and spacing for RC beam sections.",
    category: "Calculations",
    type: "calculator",
    icon: "Grid3x3",
    tags: ["reinforcement", "rebar", "RC", "concrete", "structural"],
    page: "calculations",
  },
];
