import { CURRICULUM_PART1 } from './curriculum-part1.js';
import { CURRICULUM_PART2 } from './curriculum-part2.js';
import { CURRICULUM_PART3 } from './curriculum-part3.js';
import { CURRICULUM_PART4 } from './curriculum-part4.js';

export const STAGES = [
  { id: 1, name: 'Etapa 1 — Escritura y fundamentos', weeksLabel: 'Semanas 1–8', range: [1, 8] },
  { id: 2, name: 'Etapa 2 — Katakana y japonés elemental', weeksLabel: 'Semanas 9–20', range: [9, 20] },
  { id: 3, name: 'Etapa 3 — Gramática funcional y transición a N4', weeksLabel: 'Semanas 21–40', range: [21, 40] },
  { id: 4, name: 'Etapa 4 — Comprensión, lectura y uso auténtico', weeksLabel: 'Semanas 41–52', range: [41, 52] }
];

export const CURRICULUM = [
  ...CURRICULUM_PART1,
  ...CURRICULUM_PART2,
  ...CURRICULUM_PART3,
  ...CURRICULUM_PART4
].sort((a, b) => a.week - b.week);

export function getLessonByWeek(weekNum) {
  return CURRICULUM.find((w) => w.week === Number(weekNum)) || CURRICULUM[0];
}

export function getAllVocab() {
  const list = [];
  for (const lesson of CURRICULUM) {
    if (Array.isArray(lesson.vocab)) {
      list.push(...lesson.vocab);
    }
  }
  return list;
}
