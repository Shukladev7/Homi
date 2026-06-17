export interface Metric {
  value: string;
  label?: string;
}

export interface Testimonial {
  quote: string;
  role: "Student" | "Parent" | "Teacher";
  author?: string;
}

export const metrics: Metric[] = [
  { value: "3 Boards" },
  { value: "24/7" },
  { value: "100,000+ Questions Answered" },
  { value: "Thousands of Study Sessions" },
];

export const testimonials: Testimonial[] = [
  {
    quote:
      "Homi helped me understand concepts I was too afraid to ask about in class.",
    role: "Student",
  },
  {
    quote:
      "I can finally see my child's progress without hovering over their shoulder.",
    role: "Parent",
  },
  {
    quote:
      "What used to take me hours of preparation now takes minutes.",
    role: "Teacher",
  },
];
