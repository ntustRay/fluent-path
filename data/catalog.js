import { topics as recorded } from "./stories.js";
import { conversations } from "./conversations.js";

// Reading load only. These bands are for browsing, not a calibrated assessment.
const levels = {
  daily: ["A1", "A2", "B1", "A2"],
  social: ["A2", "A2", "B1", "B2"],
  travel: ["A2", "A2", "B1", "B1"],
  gaming: ["A2", "B1", "B1", "B2"],
  business: ["B1", "B2", "B1", "B2"],
  ai: ["B1", "B2", "B2", "B2"],
  engineering: ["B1", "B2", "B2", "B2"],
  media: ["A2", "B1", "B1", "B2"],
};

export const topics = recorded.map((topic) => ({
  ...topic,
  units: [
    ...topic.units.map((c, i) => ({ ...c, level: levels[topic.id][i] })),
    ...conversations.filter((c) => c.id.startsWith(topic.id + "-")),
  ],
}));
export const courses = topics.flatMap((t) => t.units);
export const turns = courses.flatMap((course) =>
  course.steps.map((step, index) => ({ course, step, index })),
);
export function alternatives(course, index) {
  return course.miss ?? [course.steps[index].miss, course.steps[(index + 1) % 3].reply];
}
export function matches(course, query, level) {
  const terms = [
    course.name,
    course.en,
    course.speaker,
    course.term,
    ...course.steps.flatMap((s) => [s.goal, s.ask, s.reply]),
  ];
  return (
    (!level || course.level === level) && terms.join(" ").toLowerCase().includes(query.trim().toLowerCase())
  );
}
export function dailyTurn(day) {
  // 37 is coprime to 192, so all turns appear once before repeating.
  return turns[(Math.floor(Date.parse(day + "T00:00Z") / 86400000) * 37) % turns.length];
}
