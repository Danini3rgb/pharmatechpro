import { INTEGRATED_COURSE } from './integration';
import { SCIENCE_COURSES } from './sciences';
import { PHARMACY_COURSES } from './pharmacy';
import { TRANSVERSAL_COURSES } from './transversal';
import { PHARMACOLOGY } from './pharmacology';
import { extendCourse } from './extendedCourses';
import { ADDITIONAL_COURSES } from './additional';
import { PHARMACOTHERAPY } from './pharmacotherapy';

export const STUDY_COURSES = [...SCIENCE_COURSES, ...PHARMACY_COURSES, ...TRANSVERSAL_COURSES, ...ADDITIONAL_COURSES, INTEGRATED_COURSE, PHARMACOTHERAPY, { ...PHARMACOLOGY, id: 'farmacologia-basica', title: 'Farmacología básica', semester: 1, chapters: PHARMACOLOGY.chapters.slice(0, 8) }, { ...PHARMACOLOGY, title: 'Farmacología complementaria', semester: 3, chapters: PHARMACOLOGY.chapters.slice(8) }]
  .map(extendCourse)
  .sort((a, b) => a.semester - b.semester);

export function getChapterOptions(courseId: string, chapterIndex: number) {
  const course = STUDY_COURSES.find(item => item.id === courseId);
  const chapter = course?.chapters[chapterIndex];
  if (!chapter) return null;
  // Rotate the answer by chapter to avoid a predictable position.
  const correct = (chapterIndex + (course?.id.length ?? 0)) % 3;
  const wrong = chapter.exercise.options.filter((_, i) => i !== chapter.exercise.correct);
  const options = [...wrong];
  options.splice(correct, 0, chapter.exercise.options[chapter.exercise.correct]);
  return { options, correct };
}
