import { OB } from '../lib/iso.js';

export default function CourseArt({ course }) {
  return (
    <div className="art" style={{ background: course.tint }}>
      <svg viewBox="-176 -122 352 172" aria-hidden="true">
        {course.art.map(([name, colour], i) => (
          <g key={i} transform={`translate(${(i - 1) * 110} ${i === 1 ? 12 : 4}) scale(${name === 'map' ? 0.66 : 0.92})`} dangerouslySetInnerHTML={{ __html: OB[name](colour) }} />
        ))}
      </svg>
    </div>
  );
}
