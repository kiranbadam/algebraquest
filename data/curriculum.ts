export interface Topic {
  id: string;
  name: string;
  description: string;
}

export interface Unit {
  id: number;
  name: string;
  missionName: string;
  emoji: string;
  description: string;
  topics: Topic[];
}

export const units: Unit[] = [
  {
    id: 1,
    name: "Integers & Operations",
    missionName: "Operation Negative",
    emoji: "🔢",
    description: "Decode encrypted signals using integer operations",
    topics: [
      { id: "1-1", name: "Adding & Subtracting Integers", description: "Combine positive and negative numbers" },
      { id: "1-2", name: "Multiplying & Dividing Integers", description: "Multiply and divide with signs" },
      { id: "1-3", name: "Order of Operations", description: "PEMDAS with integers" },
      { id: "1-4", name: "Absolute Value", description: "Distance from zero" },
    ],
  },
  {
    id: 2,
    name: "Rational Numbers",
    missionName: "Rational Files",
    emoji: "🔣",
    description: "Crack fraction and decimal codes in classified documents",
    topics: [
      { id: "2-1", name: "Fraction Operations", description: "Add, subtract, multiply, divide fractions" },
      { id: "2-2", name: "Decimal Operations", description: "Operations with decimals" },
      { id: "2-3", name: "Converting Forms", description: "Between fractions, decimals, percents" },
      { id: "2-4", name: "Ordering Rational Numbers", description: "Compare and order on a number line" },
    ],
  },
  {
    id: 3,
    name: "Expressions",
    missionName: "Decode Express",
    emoji: "🧩",
    description: "Unscramble algebraic expressions to reveal hidden messages",
    topics: [
      { id: "3-1", name: "Writing Expressions", description: "Translate words to algebra" },
      { id: "3-2", name: "Evaluating Expressions", description: "Substitution and evaluation" },
      { id: "3-3", name: "Simplifying Expressions", description: "Combine like terms" },
      { id: "3-4", name: "Distributive Property", description: "Distribute and simplify" },
    ],
  },
  {
    id: 4,
    name: "Equations",
    missionName: "Case File: The Missing X",
    emoji: "🔍",
    description: "Solve equations to track down the unknown variable",
    topics: [
      { id: "4-1", name: "One-Step Equations", description: "Solve with one operation" },
      { id: "4-2", name: "Two-Step Equations", description: "Solve with two operations" },
      { id: "4-3", name: "Equations from Word Problems", description: "Write and solve from context" },
      { id: "4-4", name: "Equations with Rationals", description: "Equations involving fractions/decimals" },
    ],
  },
  {
    id: 5,
    name: "Inequalities",
    missionName: "Inequality Protocol",
    emoji: "⚖️",
    description: "Compare and bound values in classified intel",
    topics: [
      { id: "5-1", name: "Writing Inequalities", description: "Express constraints as inequalities" },
      { id: "5-2", name: "One-Step Inequalities", description: "Solve with one operation" },
      { id: "5-3", name: "Two-Step Inequalities", description: "Solve with two operations" },
      { id: "5-4", name: "Graphing Inequalities", description: "Plot solutions on a number line" },
    ],
  },
  {
    id: 6,
    name: "Proportional Relationships",
    missionName: "The Proportion Conspiracy",
    emoji: "📐",
    description: "Uncover hidden ratios in surveillance data",
    topics: [
      { id: "6-1", name: "Ratios and Rates", description: "Compare quantities" },
      { id: "6-2", name: "Unit Rates", description: "Rates per one unit" },
      { id: "6-3", name: "Solving Proportions", description: "Cross-multiply and solve" },
      { id: "6-4", name: "Scale Drawings", description: "Work with scaled measurements" },
      { id: "6-5", name: "Similar Figures", description: "Proportional shapes" },
    ],
  },
  {
    id: 7,
    name: "Percents",
    missionName: "Percent Heist",
    emoji: "💰",
    description: "Calculate tax, tips, and discounts to crack the case",
    topics: [
      { id: "7-1", name: "Percent of a Number", description: "Find percentages" },
      { id: "7-2", name: "Percent Increase & Decrease", description: "Calculate changes" },
      { id: "7-3", name: "Tax, Tips, Markups, Discounts", description: "Real-world percent applications" },
      { id: "7-4", name: "Simple Interest", description: "I = Prt calculations" },
      { id: "7-5", name: "Percent Error", description: "Measure accuracy" },
    ],
  },
  {
    id: 8,
    name: "Geometry",
    missionName: "Surveillance Grid",
    emoji: "📡",
    description: "Map coordinates, areas, and volumes in the field",
    topics: [
      { id: "8-1", name: "Angle Relationships", description: "Complementary, supplementary, vertical" },
      { id: "8-2", name: "Area of Polygons", description: "Triangles, parallelograms, composite" },
      { id: "8-3", name: "Circles", description: "Circumference and area" },
      { id: "8-4", name: "Surface Area & Volume", description: "Prisms and pyramids" },
      { id: "8-5", name: "Cross-Sections", description: "Slicing 3D figures" },
    ],
  },
  {
    id: 9,
    name: "Statistics & Probability",
    missionName: "Probability Intel",
    emoji: "🎲",
    description: "Predict outcomes and analyze data for the agency",
    topics: [
      { id: "9-1", name: "Measures of Center", description: "Mean, median, mode, range" },
      { id: "9-2", name: "Data Displays", description: "Histograms and box plots" },
      { id: "9-3", name: "Probability", description: "Simple and compound events" },
      { id: "9-4", name: "Experimental vs Theoretical", description: "Compare probability types" },
      { id: "9-5", name: "Sampling & Predictions", description: "Make predictions from samples" },
    ],
  },
];
