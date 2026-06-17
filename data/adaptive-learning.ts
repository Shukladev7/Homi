export interface LearningStage {
  id: string;
  label: string;
}

export const adaptiveLearningContent = {
  stages: [
    { id: "assessment", label: "Assessment" },
    { id: "gap-detection", label: "Gap Detection" },
    { id: "personalized-path", label: "Personalized Path" },
    { id: "mastery-progress", label: "Mastery Progress" },
  ] as const,
  headlineSequence: [
    "Most platforms keep moving. Even when the student isn't ready.",
    "Homi slows down.",
    "Finds the gap. Fixes the gap. Then moves forward.",
  ],
} as const;
