export const curricula = [
  { id: "core", label: "Core practice" },
  { id: "gcse", label: "GCSE" },
  { id: "a-level", label: "A-level" },
  { id: "ib", label: "IB" },
  { id: "sat", label: "SAT" },
  { id: "ap", label: "AP" },
  { id: "other", label: "Other / not listed" },
];

export const curriculumExerciseBank = {
  gcse: {
    secondary: {
      mathematics: [
        {
          topic: "Pythagoras",
          prompt: "A right-angled triangle has shorter sides of 6 cm and 8 cm. Find the hypotenuse.",
          answer: 10,
          unit: "cm",
          hint: "Use a² + b² = c², where c is the hypotenuse.",
          steps: ["Square the shorter sides: 6² + 8² = 36 + 64 = 100.", "Take the square root: c = √100 = 10 cm."],
          insight: "This is a scaled 3–4–5 triangle: doubling each side gives 6–8–10.",
        },
      ],
      physics: [
        {
          topic: "Resultant force",
          prompt: "A 2 kg trolley accelerates at 3 m/s². Find the resultant force.",
          answer: 6,
          unit: "N",
          hint: "Apply Newton's second law: resultant force = mass × acceleration.",
          steps: ["F = ma.", "F = 2 × 3 = 6 N."],
          insight: "The units confirm it: kg × m/s² is a newton.",
        },
      ],
    },
    "exam-prep": {
      mathematics: [
        {
          topic: "Quadratic equations",
          prompt: "Find the larger root of 2x² − 7x + 3 = 0.",
          answer: 3,
          unit: "",
          hint: "Try factorising into two brackets.",
          steps: ["Factor: (2x − 1)(x − 3) = 0.", "Set each bracket to zero. The roots are ½ and 3, so the larger root is 3."],
          insight: "Check with the root relationships: the roots add to 7/2 and multiply to 3/2.",
        },
      ],
      physics: [
        {
          topic: "Resistance",
          prompt: "A current of 0.3 A flows through a component with a potential difference of 9 V. Find its resistance.",
          answer: 30,
          unit: "Ω",
          hint: "Rearrange Ohm's law V = IR to make resistance the subject.",
          steps: ["R = V ÷ I.", "R = 9 ÷ 0.3 = 30 Ω."],
          insight: "Since 0.3 × 30 = 9, the result satisfies V = IR.",
        },
      ],
    },
  },
  "a-level": {
    "exam-prep": {
      mathematics: [
        {
          topic: "Differentiation",
          prompt: "For f(x) = 2x³ − 5x, find f′(2).",
          answer: 19,
          unit: "",
          hint: "Differentiate each term using the power rule.",
          steps: ["f′(x) = 6x² − 5.", "f′(2) = 6(2²) − 5 = 24 − 5 = 19."],
          insight: "The derivative gives the gradient of the curve at x = 2.",
        },
      ],
      physics: [
        {
          topic: "SUVAT",
          prompt: "An object speeds up from 4 m/s to 16 m/s in 3 seconds. Find its acceleration.",
          answer: 4,
          unit: "m/s²",
          hint: "Use v = u + at and rearrange for a.",
          steps: ["a = (v − u) ÷ t.", "a = (16 − 4) ÷ 3 = 4 m/s²."],
          insight: "The velocity increases by 12 m/s over 3 equal seconds, or 4 m/s each second.",
        },
      ],
    },
    university: {
      mathematics: [
        {
          topic: "Definite integration",
          prompt: "Evaluate ∫₀² (3x² + 2) dx.",
          answer: 12,
          unit: "",
          hint: "An antiderivative is x³ + 2x. Evaluate it at both limits.",
          steps: ["∫(3x² + 2) dx = x³ + 2x.", "At 2: 8 + 4 = 12. At 0: 0. The definite integral is 12."],
          insight: "A definite integral is accumulated signed area; here the function stays above the x-axis.",
        },
      ],
      physics: [
        {
          topic: "Kinetic energy",
          prompt: "A 2 kg object moves at 6 m/s. Find its kinetic energy.",
          answer: 36,
          unit: "J",
          hint: "Use KE = ½mv² and square the speed first.",
          steps: ["Square the speed: 6² = 36.", "KE = ½ × 2 × 36 = 36 J."],
          insight: "Because the mass is 2 kg, the factor ½ cancels it, leaving the speed squared.",
        },
      ],
    },
  },
  ib: {
    secondary: {
      mathematics: [
        {
          topic: "Statistics",
          prompt: "Find the mean of the data set 4, 6, 8, 10.",
          answer: 7,
          unit: "",
          hint: "Add all values, then divide by how many values there are.",
          steps: ["The sum is 4 + 6 + 8 + 10 = 28.", "There are 4 values, so the mean is 28 ÷ 4 = 7."],
          insight: "The values are evenly spaced around 7: two are below it and two are above it.",
        },
      ],
      physics: [
        {
          topic: "Momentum",
          prompt: "A 0.5 kg ball travels at 8 m/s. Find its momentum.",
          answer: 4,
          unit: "kg·m/s",
          hint: "Momentum p is mass multiplied by velocity.",
          steps: ["p = mv.", "p = 0.5 × 8 = 4 kg·m/s."],
          insight: "Momentum is a vector, so its direction follows the ball's direction of travel.",
        },
      ],
    },
    "exam-prep": {
      mathematics: [
        {
          topic: "Functions",
          prompt: "If f(x) = 2x + 3, find f(4).",
          answer: 11,
          unit: "",
          hint: "Replace every x in the rule with 4.",
          steps: ["f(4) = 2(4) + 3.", "f(4) = 8 + 3 = 11."],
          insight: "Think of the function as a machine: multiply the input by 2, then add 3.",
        },
      ],
      physics: [
        {
          topic: "Kinematics",
          prompt: "An object starts from rest and accelerates at 2 m/s² for 5 seconds. How far does it travel?",
          answer: 25,
          unit: "m",
          hint: "Use s = ut + ½at². Starting from rest means u = 0.",
          steps: ["s = 0 × 5 + ½ × 2 × 5².", "s = 25 m."],
          insight: "The speed rises steadily from 0 to 10 m/s. Average speed is 5 m/s, so 5 × 5 s = 25 m.",
        },
      ],
    },
    university: {
      mathematics: [
        {
          topic: "Integration",
          prompt: "Evaluate ∫₀² 2x dx.",
          answer: 4,
          unit: "",
          hint: "An antiderivative of 2x is x².",
          steps: ["∫ 2x dx = x².", "Evaluate at the bounds: 2² − 0² = 4."],
          insight: "The graph y = 2x forms a triangle from 0 to 2 with area ½ × 2 × 4 = 4.",
        },
      ],
      physics: [
        {
          topic: "Conservation of momentum",
          prompt: "A 1 kg cart moving at 4 m/s joins a stationary 1 kg cart. They move together. Find their shared speed.",
          answer: 2,
          unit: "m/s",
          hint: "Total momentum before equals total momentum after.",
          steps: ["Initial momentum = 1 × 4 + 1 × 0 = 4 kg·m/s.", "Together the carts have 2 kg mass, so speed = 4 ÷ 2 = 2 m/s."],
          insight: "The moving cart's momentum is shared across twice the mass, so the common speed is halved.",
        },
      ],
    },
  },
  sat: {
    "exam-prep": {
      mathematics: [
        {
          topic: "Linear equations",
          prompt: "Solve 3(x − 2) = 18.",
          answer: 8,
          unit: "",
          hint: "Divide both sides by 3 before adding 2.",
          steps: ["Divide by 3: x − 2 = 6.", "Add 2 to both sides: x = 8."],
          insight: "Undo the operations in reverse order: division first, then addition.",
        },
        {
          topic: "Linear functions",
          prompt: "The function f(x) = 2x + 5 gives an output of 17. What is the input x?",
          answer: 6,
          unit: "",
          hint: "Set 2x + 5 equal to 17 and isolate x.",
          steps: ["2x + 5 = 17, so 2x = 12.", "Divide by 2: x = 6."],
          insight: "Work backwards from the output: subtract 5, then divide by 2.",
        },
      ],
    },
  },
  ap: {
    "exam-prep": {
      mathematics: [
        {
          topic: "Differentiation",
          prompt: "For f(x) = x² + 3x, find f′(2).",
          answer: 7,
          unit: "",
          hint: "Apply the power rule, then substitute x = 2.",
          steps: ["f′(x) = 2x + 3.", "f′(2) = 4 + 3 = 7."],
          insight: "The derivative gives the instantaneous rate of change at x = 2.",
        },
      ],
      physics: [
        {
          topic: "Newton's second law",
          prompt: "A 4 kg object accelerates at 2.5 m/s². Find the resultant force.",
          answer: 10,
          unit: "N",
          hint: "Use F = ma.",
          steps: ["Multiply the mass by the acceleration.", "F = 4 × 2.5 = 10 N."],
          insight: "A force of 10 N produces this acceleration for a 4 kg mass.",
        },
      ],
    },
    university: {
      mathematics: [
        {
          topic: "Definite integrals",
          prompt: "Evaluate ∫₀π sin(x) dx.",
          answer: 2,
          unit: "",
          hint: "An antiderivative of sin(x) is −cos(x).",
          steps: ["[−cos(x)]₀π = −cos(π) − (−cos(0)).", "This is 1 − (−1) = 2."],
          insight: "The curve is above the x-axis from 0 to π, so the integral is its positive area.",
        },
      ],
      physics: [
        {
          topic: "Work and energy",
          prompt: "A 2 kg object falls 5 m from rest. Using g = 10 m/s² and ignoring air resistance, what speed does it reach?",
          answer: 10,
          unit: "m/s",
          hint: "Use conservation of energy: mgh = ½mv².",
          steps: ["Cancel m and solve v² = 2gh.", "v² = 2 × 10 × 5 = 100, so v = 10 m/s."],
          insight: "The object's lost gravitational potential energy becomes kinetic energy.",
        },
      ],
    },
  },
};
