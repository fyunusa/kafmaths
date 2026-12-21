export const diagnosticQuestions = {
  mathematics: [
    {
      prompt: "What is 12 + 9?",
      options: ["19", "21", "22", "23"],
      answer: 1,
      explanation: "12 + 9 = 21.",
    },
    {
      prompt: "What is ¾ of 20?",
      options: ["5", "10", "15", "16"],
      answer: 2,
      explanation: "A quarter of 20 is 5, so three quarters is 3 × 5 = 15.",
    },
    {
      prompt: "Solve 2x + 7 = 19.",
      options: ["5", "6", "7", "13"],
      answer: 1,
      explanation: "Subtract 7 to get 2x = 12, then divide by 2: x = 6.",
    },
    {
      prompt: "What is the positive solution of x² − 9 = 0?",
      options: ["−3", "0", "3", "9"],
      answer: 2,
      explanation: "x² = 9, so x = ±3. The positive solution is 3.",
    },
    {
      prompt: "For f(x) = x² + 3x, what is f′(2)?",
      options: ["5", "7", "10", "14"],
      answer: 1,
      explanation: "Differentiate to get f′(x) = 2x + 3. Then f′(2) = 7.",
    },
  ],
  physics: [
    {
      prompt: "A cyclist travels 10 metres in 2 seconds. What is the average speed?",
      options: ["2 m/s", "5 m/s", "8 m/s", "20 m/s"],
      answer: 1,
      explanation: "Average speed = distance ÷ time = 10 ÷ 2 = 5 m/s.",
    },
    {
      prompt: "A 2 kg object accelerates at 3 m/s². What is the net force?",
      options: ["1.5 N", "5 N", "6 N", "9 N"],
      answer: 2,
      explanation: "Newton's second law gives F = ma = 2 × 3 = 6 N.",
    },
    {
      prompt: "A 2 kg object is lifted 5 m. Use g = 10 m/s². How much gravitational potential energy does it gain?",
      options: ["25 J", "50 J", "100 J", "200 J"],
      answer: 2,
      explanation: "Gravitational potential energy = mgh = 2 × 10 × 5 = 100 J.",
    },
    {
      prompt: "A 12 V supply is connected to a 4 Ω resistor. What current flows?",
      options: ["0.3 A", "3 A", "8 A", "48 A"],
      answer: 1,
      explanation: "From V = IR, current I = V ÷ R = 12 ÷ 4 = 3 A.",
    },
    {
      prompt: "What is the kinetic energy of a 2 kg object moving at 3 m/s?",
      options: ["6 J", "9 J", "12 J", "18 J"],
      answer: 1,
      explanation: "Kinetic energy = ½mv² = ½ × 2 × 3² = 9 J.",
    },
  ],
};

export const levelForDiagnosticScore = (score) => {
  if (score <= 1) return "basic";
  if (score === 2) return "upper-basic";
  if (score === 3) return "secondary";
  if (score === 4) return "exam-prep";
  return "university";
};
