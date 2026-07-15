import { useEffect, useState } from 'react';

function getReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function useCountUp(target, start, duration = 600) {
  const [reducedMotion] = useState(getReducedMotion);
  const [value, setValue] = useState(reducedMotion && start ? target : 0);

  useEffect(() => {
    if (!start) return undefined;
    if (reducedMotion) {
      setValue(target);
      return undefined;
    }
    let raf;
    const startTime = performance.now();
    function tick(now) {
      const progress = Math.min((now - startTime) / duration, 1);
      setValue(Math.round(target * progress));
      if (progress < 1) raf = requestAnimationFrame(tick);
    }
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, start, duration, reducedMotion]);

  return value;
}

export default function StatsRow({ throughput, manualMinutes, start }) {
  const manualHours = Math.round((manualMinutes * throughput) / 60);
  const throughputVal = useCountUp(throughput, start);
  const hoursVal = useCountUp(manualHours, start);

  return (
    <div className={`stats-row${start ? ' in' : ''}`}>
      <div className="stat">
        <div className="stat-value mono">&lt;100ms</div>
        <div className="stat-label">Estimated latency</div>
      </div>
      <div className="stat">
        <div className="stat-value mono">{hoursVal} hrs/week</div>
        <div className="stat-label">Manual time saved</div>
      </div>
      <div className="stat">
        <div className="stat-value mono">{throughputVal}/week</div>
        <div className="stat-label">Decisions per week</div>
      </div>
    </div>
  );
}
