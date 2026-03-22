import type { Formula } from "../backend.d";

export const FALLBACK_FORMULAS: Formula[] = [
  // Structural
  {
    id: 1n,
    name: "Simply Supported Beam — Max Moment (UDL)",
    category: "Structural",
    equation: "M_max = wL² / 8",
    description:
      "Maximum bending moment at mid-span for a simply supported beam under uniform distributed load.",
    variablesJson: JSON.stringify([
      { symbol: "M_max", unit: "kN·m", description: "Maximum bending moment" },
      {
        symbol: "w",
        unit: "kN/m",
        description: "Uniform distributed load intensity",
      },
      { symbol: "L", unit: "m", description: "Span length of beam" },
    ]),
  },
  {
    id: 2n,
    name: "Simply Supported Beam — Max Shear (UDL)",
    category: "Structural",
    equation: "V_max = wL / 2",
    description:
      "Maximum shear force at support for a simply supported beam under uniform distributed load.",
    variablesJson: JSON.stringify([
      { symbol: "V_max", unit: "kN", description: "Maximum shear force" },
      {
        symbol: "w",
        unit: "kN/m",
        description: "Uniform distributed load intensity",
      },
      { symbol: "L", unit: "m", description: "Span length of beam" },
    ]),
  },
  {
    id: 3n,
    name: "Beam Deflection — Mid-Span (UDL)",
    category: "Structural",
    equation: "δ_max = 5wL⁴ / (384EI)",
    description:
      "Maximum deflection at mid-span of a simply supported beam under uniform distributed load.",
    variablesJson: JSON.stringify([
      { symbol: "δ_max", unit: "mm", description: "Maximum deflection" },
      { symbol: "w", unit: "kN/m", description: "Uniform distributed load" },
      { symbol: "L", unit: "m", description: "Span length" },
      { symbol: "E", unit: "GPa", description: "Modulus of elasticity" },
      {
        symbol: "I",
        unit: "cm⁴",
        description: "Moment of inertia of cross-section",
      },
    ]),
  },
  {
    id: 4n,
    name: "Euler Column Buckling Load",
    category: "Structural",
    equation: "P_cr = π²EI / (KL)²",
    description:
      "Critical axial load causing buckling in a slender column per Euler's formula.",
    variablesJson: JSON.stringify([
      { symbol: "P_cr", unit: "kN", description: "Critical buckling load" },
      { symbol: "E", unit: "GPa", description: "Modulus of elasticity" },
      { symbol: "I", unit: "cm⁴", description: "Moment of inertia" },
      { symbol: "K", unit: "—", description: "Effective length factor" },
      { symbol: "L", unit: "m", description: "Column length" },
    ]),
  },
  {
    id: 5n,
    name: "Section Modulus",
    category: "Structural",
    equation: "S = I / c",
    description:
      "Section modulus relating bending stress to moment. Used to check stress in beam design.",
    variablesJson: JSON.stringify([
      { symbol: "S", unit: "cm³", description: "Section modulus" },
      { symbol: "I", unit: "cm⁴", description: "Moment of inertia" },
      {
        symbol: "c",
        unit: "cm",
        description: "Distance from neutral axis to extreme fiber",
      },
    ]),
  },
  // Geotechnical
  {
    id: 6n,
    name: "Terzaghi Bearing Capacity",
    category: "Geotechnical",
    equation: "q_u = cN_c + γD_f N_q + 0.5γBN_γ",
    description:
      "Ultimate bearing capacity of a shallow foundation on cohesive or granular soil.",
    variablesJson: JSON.stringify([
      { symbol: "q_u", unit: "kPa", description: "Ultimate bearing capacity" },
      { symbol: "c", unit: "kPa", description: "Cohesion of soil" },
      { symbol: "γ", unit: "kN/m³", description: "Unit weight of soil" },
      { symbol: "D_f", unit: "m", description: "Foundation depth" },
      { symbol: "B", unit: "m", description: "Foundation width" },
      {
        symbol: "N_c, N_q, N_γ",
        unit: "—",
        description: "Bearing capacity factors",
      },
    ]),
  },
  {
    id: 7n,
    name: "Consolidation Settlement",
    category: "Geotechnical",
    equation: "S_c = (C_c / (1+e₀)) × H × log(σ'_f / σ'_0)",
    description:
      "Primary consolidation settlement of a clay layer under increased vertical stress.",
    variablesJson: JSON.stringify([
      { symbol: "S_c", unit: "m", description: "Consolidation settlement" },
      { symbol: "C_c", unit: "—", description: "Compression index of soil" },
      { symbol: "e₀", unit: "—", description: "Initial void ratio" },
      { symbol: "H", unit: "m", description: "Thickness of clay layer" },
      {
        symbol: "σ'_f",
        unit: "kPa",
        description: "Final effective vertical stress",
      },
      {
        symbol: "σ'_0",
        unit: "kPa",
        description: "Initial effective vertical stress",
      },
    ]),
  },
  {
    id: 8n,
    name: "Rankine Active Earth Pressure",
    category: "Geotechnical",
    equation: "K_a = tan²(45° - φ/2)",
    description:
      "Rankine's coefficient of active earth pressure for cohesionless soil.",
    variablesJson: JSON.stringify([
      {
        symbol: "K_a",
        unit: "—",
        description: "Active earth pressure coefficient",
      },
      {
        symbol: "φ",
        unit: "degrees",
        description: "Internal friction angle of soil",
      },
    ]),
  },
  // Materials
  {
    id: 9n,
    name: "Stress–Strain (Hooke's Law)",
    category: "Materials",
    equation: "σ = E × ε",
    description:
      "Linear elastic relationship between normal stress and strain for isotropic materials.",
    variablesJson: JSON.stringify([
      { symbol: "σ", unit: "MPa", description: "Normal stress" },
      {
        symbol: "E",
        unit: "GPa",
        description: "Young's modulus (modulus of elasticity)",
      },
      { symbol: "ε", unit: "—", description: "Normal strain (dimensionless)" },
    ]),
  },
  {
    id: 10n,
    name: "Shear Stress in Beams",
    category: "Materials",
    equation: "τ = VQ / (Ib)",
    description:
      "Horizontal shear stress at any point in a beam cross-section.",
    variablesJson: JSON.stringify([
      { symbol: "τ", unit: "MPa", description: "Shear stress" },
      { symbol: "V", unit: "kN", description: "Shear force at section" },
      {
        symbol: "Q",
        unit: "cm³",
        description: "First moment of area above point",
      },
      {
        symbol: "I",
        unit: "cm⁴",
        description: "Moment of inertia of full section",
      },
      {
        symbol: "b",
        unit: "cm",
        description: "Width of section at point of interest",
      },
    ]),
  },
  {
    id: 11n,
    name: "Thermal Strain",
    category: "Materials",
    equation: "ε_T = α × ΔT",
    description: "Strain induced in a material due to temperature change.",
    variablesJson: JSON.stringify([
      { symbol: "ε_T", unit: "—", description: "Thermal strain" },
      {
        symbol: "α",
        unit: "1/°C",
        description: "Coefficient of thermal expansion",
      },
      { symbol: "ΔT", unit: "°C", description: "Temperature change" },
    ]),
  },
  {
    id: 12n,
    name: "Factor of Safety",
    category: "Materials",
    equation: "FS = σ_ultimate / σ_allowable",
    description:
      "Ratio of material ultimate strength to allowable design stress ensuring safe design.",
    variablesJson: JSON.stringify([
      { symbol: "FS", unit: "—", description: "Factor of safety" },
      {
        symbol: "σ_ultimate",
        unit: "MPa",
        description: "Ultimate tensile/compressive strength",
      },
      {
        symbol: "σ_allowable",
        unit: "MPa",
        description: "Allowable design stress",
      },
    ]),
  },
  // Hydraulics
  {
    id: 13n,
    name: "Darcy–Weisbach (Head Loss)",
    category: "Hydraulics",
    equation: "h_f = f × (L/D) × (V²/2g)",
    description:
      "Head loss due to friction in a pipe using the Darcy–Weisbach equation.",
    variablesJson: JSON.stringify([
      { symbol: "h_f", unit: "m", description: "Head loss due to friction" },
      { symbol: "f", unit: "—", description: "Darcy friction factor" },
      { symbol: "L", unit: "m", description: "Pipe length" },
      { symbol: "D", unit: "m", description: "Pipe diameter" },
      { symbol: "V", unit: "m/s", description: "Flow velocity" },
      {
        symbol: "g",
        unit: "m/s²",
        description: "Gravitational acceleration (9.81)",
      },
    ]),
  },
  {
    id: 14n,
    name: "Manning's Equation (Open Channel Flow)",
    category: "Hydraulics",
    equation: "Q = (1/n) × A × R^(2/3) × S^(1/2)",
    description:
      "Flow rate in an open channel using Manning's roughness coefficient.",
    variablesJson: JSON.stringify([
      { symbol: "Q", unit: "m³/s", description: "Discharge / flow rate" },
      {
        symbol: "n",
        unit: "—",
        description: "Manning's roughness coefficient",
      },
      { symbol: "A", unit: "m²", description: "Cross-sectional flow area" },
      { symbol: "R", unit: "m", description: "Hydraulic radius (A/P)" },
      { symbol: "S", unit: "m/m", description: "Channel bed slope" },
    ]),
  },
  {
    id: 15n,
    name: "Bernoulli's Equation",
    category: "Hydraulics",
    equation: "P/γ + V²/2g + z = constant",
    description:
      "Conservation of energy along a streamline in steady, incompressible, frictionless flow.",
    variablesJson: JSON.stringify([
      { symbol: "P", unit: "Pa", description: "Pressure" },
      { symbol: "γ", unit: "kN/m³", description: "Specific weight of fluid" },
      { symbol: "V", unit: "m/s", description: "Flow velocity" },
      { symbol: "g", unit: "m/s²", description: "Gravitational acceleration" },
      { symbol: "z", unit: "m", description: "Elevation head" },
    ]),
  },
];

export const FORMULA_CATEGORIES = [
  "Structural",
  "Geotechnical",
  "Materials",
  "Hydraulics",
] as const;
export type FormulaCategory = (typeof FORMULA_CATEGORIES)[number];
