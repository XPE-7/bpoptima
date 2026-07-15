import { useEffect, useRef } from 'react';

export default function ConnectorLine({ d, active, duration = 400, reducedMotion }) {
  const pathRef = useRef(null);

  useEffect(() => {
    const el = pathRef.current;
    if (!el) return;
    const len = el.getTotalLength();

    if (reducedMotion) {
      el.style.transition = 'none';
      el.style.strokeDasharray = 'none';
      el.style.strokeDashoffset = 0;
      el.style.stroke = active ? 'var(--line-active)' : 'var(--line)';
      return;
    }

    el.style.strokeDasharray = len;

    if (active) {
      el.style.strokeDashoffset = len;
      // Force layout so the offset-reset above is committed before animating.
      // eslint-disable-next-line no-unused-expressions
      el.getBoundingClientRect();
      el.style.transition = `stroke-dashoffset ${duration}ms ease, stroke ${duration}ms ease`;
      el.style.strokeDashoffset = 0;
      el.style.stroke = 'var(--line-active)';
    } else {
      el.style.transition = 'none';
      el.style.strokeDashoffset = len;
      el.style.stroke = 'var(--line)';
    }
  }, [active, d, duration, reducedMotion]);

  return <path ref={pathRef} d={d} fill="none" stroke="var(--line)" strokeWidth="1.5" />;
}
