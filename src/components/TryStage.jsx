import { useEffect, useRef, useState } from 'react';

/* lesson.view() returns the picture as markup. It is built from the lesson's own data, and typed text is escaped there. */
export default function TryStage({ lesson, state }) {
  const box = useRef(null);
  const [width, setWidth] = useState(0);
  useEffect(() => {
    const ro = new ResizeObserver(() => {
      const c = getComputedStyle(box.current);
      setWidth(Math.max(260, box.current.clientWidth - parseFloat(c.paddingLeft) * 2));
    });
    ro.observe(box.current);
    return () => ro.disconnect();
  }, []);
  return <div className="try" ref={box} dangerouslySetInnerHTML={{ __html: width ? lesson.view(state, width) : '' }} />;
}
