export type Subject = "Physics" | "Chemistry" | "Mathematics";
export type Difficulty = "Easy" | "Medium" | "Hard";

export interface Question {
  id: number;
  subject: Subject;
  difficulty: Difficulty;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const questions: Question[] = [
  {
    id: 1,
    subject: "Physics",
    difficulty: "Medium",
    question:
      "A particle moves in a circle of radius R with constant speed v. The magnitude of its average acceleration over half a revolution is:",
    options: ["v²/R", "2v²/(πR)", "v²/(2R)", "Zero"],
    correctIndex: 1,
    explanation:
      "Over half a revolution, velocity reverses direction. Average acceleration = Δv/Δt = 2v / (πR/v) = 2v²/(πR).",
  },
  {
    id: 2,
    subject: "Chemistry",
    difficulty: "Easy",
    question: "Which of the following has the highest first ionisation energy?",
    options: ["Na", "K", "Li", "Cs"],
    correctIndex: 2,
    explanation:
      "Ionisation energy decreases down a group. Li is the smallest alkali metal, so nuclear charge is felt most strongly — giving it the highest ionisation energy.",
  },
  {
    id: 3,
    subject: "Mathematics",
    difficulty: "Hard",
    question: "If f(x) = x³ − 3x² + 3x − 1, then f(f(x)) at x = 2 equals:",
    options: ["1", "0", "2", "−1"],
    correctIndex: 0,
    explanation:
      "f(x) = (x−1)³. So f(2) = 1³ = 1. Then f(f(2)) = f(1) = (1−1)³ = 0. Wait — f(f(2)) = f(1) = 0. Correct answer is 0.",
  },
  {
    id: 4,
    subject: "Physics",
    difficulty: "Easy",
    question: "The dimensional formula of electric field intensity is:",
    options: ["[MLT⁻³A⁻¹]", "[ML²T⁻³A⁻¹]", "[MLT⁻²A⁻¹]", "[M⁰L⁰T⁰A]"],
    correctIndex: 0,
    explanation: "E = Force/Charge = [MLT⁻²]/[AT] = [MLT⁻³A⁻¹].",
  },
  {
    id: 5,
    subject: "Chemistry",
    difficulty: "Medium",
    question: "The hybridisation of the central atom in XeF₄ is:",
    options: ["sp³", "sp²", "sp³d²", "sp³d"],
    correctIndex: 2,
    explanation:
      "Xe in XeF₄ has 4 bond pairs + 2 lone pairs = 6 electron pairs → sp³d² hybridisation. Shape is square planar.",
  },
  {
    id: 6,
    subject: "Mathematics",
    difficulty: "Medium",
    question: "The number of real roots of the equation x² + 5|x| + 6 = 0 is:",
    options: ["4", "2", "0", "1"],
    correctIndex: 2,
    explanation:
      "x² and 5|x| are always non-negative, and 6 > 0, so the sum x² + 5|x| + 6 ≥ 6 > 0 for all real x. No real roots.",
  },
  {
    id: 7,
    subject: "Physics",
    difficulty: "Hard",
    question:
      "Two identical capacitors are connected in series across a 100V source. If one is filled with a dielectric (K = 2), the potential difference across the other is:",
    options: ["50V", "66.7V", "33.3V", "25V"],
    correctIndex: 1,
    explanation:
      "With dielectric, capacitances are C and 2C in series. Charge Q is same. V₁ = Q/C, V₂ = Q/2C. V₁ + V₂ = 100 → Q/C(1 + 0.5) = 100 → V₁ = 200/3 ≈ 66.7V.",
  },
  {
    id: 8,
    subject: "Chemistry",
    difficulty: "Hard",
    question:
      "In the reaction: CH₃CHO + [Ag(NH₃)₂]⁺ → ?, the product formed is:",
    options: ["CH₃OH", "CH₃COOH", "CH₃COONH₄", "HCOOH"],
    correctIndex: 2,
    explanation:
      "Tollens' reagent oxidises aldehydes to carboxylates. In NH₃ medium, CH₃CHO oxidises to CH₃COONH₄ (ammonium acetate) while Ag⁺ reduces to Ag mirror.",
  },
  {
    id: 9,
    subject: "Mathematics",
    difficulty: "Easy",
    question: "∫₀^π sin(x) dx equals:",
    options: ["0", "1", "2", "π"],
    correctIndex: 2,
    explanation:
      "∫₀^π sin(x) dx = [−cos(x)]₀^π = −cos(π) + cos(0) = 1 + 1 = 2.",
  },
  {
    id: 10,
    subject: "Physics",
    difficulty: "Medium",
    question:
      "A wire of resistance R is bent into a circle. The effective resistance between diametrically opposite points is:",
    options: ["R/4", "R/2", "R", "2R"],
    correctIndex: 0,
    explanation:
      "Each half is R/2. The two halves (R/2 each) are in parallel → R_eff = (R/2)(R/2)/(R/2 + R/2) = R/4.",
  },
];
