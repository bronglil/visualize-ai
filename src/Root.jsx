import { useEffect, useState } from 'react';
import { LS } from './data/lessons.js';
import { COURSES, TRACKS } from './data/courses.js';
import App from './App.jsx';
import Home from './components/Home.jsx';
import CoursePage from './components/CoursePage.jsx';
import TrackPage from './components/TrackPage.jsx';
import DeepPage from './components/DeepPage.jsx';
import { DEEP } from './data/deep/index.js';

const where = () => {
  const h = location.hash.slice(1);
  const [id, level] = h.split('/');
  if (level === 'deep' && DEEP[id]) return { deep: id };
  if (LS.some((l) => l.id === h)) return 'lesson';
  const track = TRACKS.find((t) => t.slug === h);
  if (track) return track;
  const g = COURSES.findIndex((c) => c.slug === h);
  return g < 0 ? 'home' : g;
};

/* four levels: home shows course groups, a group shows its modules, a module shows its lessons, a lesson shows only its own module */
export default function Root() {
  const [page, setPage] = useState(where);
  useEffect(() => {
    const f = () => setPage(where());
    addEventListener('hashchange', f);
    return () => removeEventListener('hashchange', f);
  }, []);
  if (page === 'lesson') return <App />;
  if (page.deep) return <DeepPage id={page.deep} />;
  if (page.modules) return <TrackPage track={page} />;
  return page === 'home' ? <Home /> : <CoursePage g={page} />;
}
