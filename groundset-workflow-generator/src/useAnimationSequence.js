import { useEffect, useState } from 'react';

function getReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function initialState(evidenceCount, ruleCount, verdictCount) {
  return {
    evidenceVisible: Array(evidenceCount).fill(false),
    connectorEM: false,
    modelVisible: false,
    connectorMP: false,
    policyVisible: false,
    ruleVisible: Array(ruleCount).fill(false),
    connectorPV: Array(verdictCount).fill(false),
    verdictVisible: Array(verdictCount).fill(false),
    connectorVA: Array(verdictCount).fill(false),
    auditVisible: false,
  };
}

function finalState(evidenceCount, ruleCount, verdictCount) {
  return {
    evidenceVisible: Array(evidenceCount).fill(true),
    connectorEM: true,
    modelVisible: true,
    connectorMP: true,
    policyVisible: true,
    ruleVisible: Array(ruleCount).fill(true),
    connectorPV: Array(verdictCount).fill(true),
    verdictVisible: Array(verdictCount).fill(true),
    connectorVA: Array(verdictCount).fill(true),
    auditVisible: true,
  };
}

function setAt(arr, i, val) {
  const copy = arr.slice();
  copy[i] = val;
  return copy;
}

// Drives the strict step-by-step reveal sequence described in BUILD_SPEC.md
// section 5. Every duration/stagger value below matches that table exactly.
export function useAnimationSequence({ evidenceCount, ruleCount, verdictCount, onComplete }) {
  const [reducedMotion] = useState(getReducedMotion);
  const [state, setState] = useState(() =>
    reducedMotion
      ? finalState(evidenceCount, ruleCount, verdictCount)
      : initialState(evidenceCount, ruleCount, verdictCount)
  );

  useEffect(() => {
    if (reducedMotion) {
      if (onComplete) onComplete();
      return undefined;
    }

    const timers = [];
    const schedule = (fn, delay) => timers.push(setTimeout(fn, delay));

    setState(initialState(evidenceCount, ruleCount, verdictCount));

    let t = 0;

    // Step 1 — evidence node(s) fade + slide in, stagger 150ms
    for (let i = 0; i < evidenceCount; i++) {
      schedule(() => {
        setState((s) => ({ ...s, evidenceVisible: setAt(s.evidenceVisible, i, true) }));
      }, t + i * 150);
    }
    t += (evidenceCount - 1) * 150 + 300;

    // Step 2 — connector Evidence → Model
    schedule(() => setState((s) => ({ ...s, connectorEM: true })), t);
    t += 400;

    // Step 3 — Model node fades in
    schedule(() => setState((s) => ({ ...s, modelVisible: true })), t);
    t += 250;

    // Step 4 — connector Model → Policy
    schedule(() => setState((s) => ({ ...s, connectorMP: true })), t);
    t += 350;

    // Step 5 — Policy node, then rules tick in one by one
    schedule(() => setState((s) => ({ ...s, policyVisible: true })), t);
    t += 200;
    for (let i = 0; i < ruleCount; i++) {
      schedule(() => {
        setState((s) => ({ ...s, ruleVisible: setAt(s.ruleVisible, i, true) }));
      }, t + i * 300);
    }
    t += ruleCount * 300;

    // Step 6 — connectors Policy → each Verdict, staggered 100ms
    for (let i = 0; i < verdictCount; i++) {
      schedule(() => {
        setState((s) => ({ ...s, connectorPV: setAt(s.connectorPV, i, true) }));
      }, t + i * 100);
    }
    t += (verdictCount - 1) * 100 + 400;

    // Step 7 — Verdict nodes fade in with upward slide, stagger 80ms
    for (let i = 0; i < verdictCount; i++) {
      schedule(() => {
        setState((s) => ({ ...s, verdictVisible: setAt(s.verdictVisible, i, true) }));
      }, t + i * 80);
    }
    t += (verdictCount - 1) * 80 + 250;

    // Step 8 — connectors each Verdict → Audit, staggered
    for (let i = 0; i < verdictCount; i++) {
      schedule(() => {
        setState((s) => ({ ...s, connectorVA: setAt(s.connectorVA, i, true) }));
      }, t + i * 100);
    }
    t += (verdictCount - 1) * 100 + 350;

    // Step 9 — Audit node fades in
    schedule(() => setState((s) => ({ ...s, auditVisible: true })), t);
    t += 250;

    // Step 10 handoff — StatsRow count-up owns its own 600ms animation
    schedule(() => {
      if (onComplete) onComplete();
    }, t);

    return () => timers.forEach(clearTimeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [evidenceCount, ruleCount, verdictCount, reducedMotion]);

  return { ...state, reducedMotion };
}
