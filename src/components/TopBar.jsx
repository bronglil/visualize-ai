import { OB } from '../lib/iso.js';

/* sections that will come later: shown in the menu, not open yet */
const SOON = ['Challenges', 'Sandbox', 'Case files'];

export default function TopBar({ children }) {
  return (
    <header className="bar1">
      <a href="#home" className="brand">
        <svg viewBox="-24 -88 48 96" aria-hidden="true" dangerouslySetInnerHTML={{ __html: OB.bot() }} />
        visualize-ai
      </a>
      <nav className="mainmenu" aria-label="Main menu">
        <a href="#home">Courses</a>
        {SOON.map((name) => (
          <span key={name}>{name} <small>Soon</small></span>
        ))}
      </nav>
      {children}
    </header>
  );
}
