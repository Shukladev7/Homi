export interface ProductScreen {
  id: string;
  heading: string;
  subtitle: string;
}

export const productScreens: ProductScreen[] = [
  {
    id: "ask",
    heading: "Ask anything",
    subtitle:
      "Type a question in plain language. Homi understands context, not just keywords.",
  },
  {
    id: "learn",
    heading: "Learn your way",
    subtitle:
      "Explanations adapt to how you learn — visual, step-by-step, or conceptual.",
  },
  {
    id: "practice",
    heading: "Practice until it clicks",
    subtitle:
      "Auto-generated questions that target your weak spots until mastery.",
  },
  {
    id: "progress",
    heading: "Know you're improving",
    subtitle:
      "Track streaks, scores, and confidence across every subject.",
  },
];
