import { trackOf } from '../data/courses.js';
import CourseTree from './CourseTree.jsx';

/* the course you are in, with your place in it */
export default function Sidebar({ lesson, done, onPick }) {
  return <nav id="side" aria-label="Course"><CourseTree key={lesson.g} track={trackOf(lesson.g)} now={lesson.id} done={done} onPick={onPick} /></nav>;
}
