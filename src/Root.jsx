import { useEffect, useState } from 'react';
import { LS } from './data/lessons.js';
import { COURSES, MOVED, TRACKS } from './data/courses.js';
import App from './App.jsx';
import Home from './components/Home.jsx';
import CoursePage from './components/CoursePage.jsx';
import TrackPage from './components/TrackPage.jsx';
import Lesson from './components/Lesson.jsx';
import { DEEP } from './data/deep/index.js';

const where = () => {
  const now = location.hash.slice(1), h = MOVED[now] || now;
  const [id, level] = h.split('/');
  if (DEEP[id]) return { deep: id, step: +level || 0 };
  if (LS.some((l) => l.id === h)) return 'lesson';
  const track = TRACKS.find((t) => t.slug === h);
  if (track) return track;
  const g = COURSES.findIndex((c) => c.slug === h);
  return g < 0 ? 'home' : g;
};

/* four levels: home shows the courses, a course its chapters, a chapter its lessons, a lesson only its own chapter */
export default function Root() {
  const [page, setPage] = useState(where);
  useEffect(() => {
    const f = () => setPage(where());
    addEventListener('hashchange', f);
    return () => removeEventListener('hashchange', f);
  }, []);
  if (page === 'lesson') return <App />;
  if (page.deep) return <Lesson key={page.deep} id={page.deep} at={page.step} />;
  if (page.modules) return <TrackPage track={page} />;
  return page === 'home' ? <Home /> : <CoursePage g={page} />;
}
