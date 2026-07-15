import { useLayoutEffect, useRef, useState } from 'react';
import { SCENARIOS, VERDICT_DETAILS, EXTRACTED_FIELDS } from '../scenarios.js';
import { useAnimationSequence } from '../useAnimationSequence.js';
import EvidenceNode from './EvidenceNode.jsx';
import ModelNode from './ModelNode.jsx';
import PolicyNode from './PolicyNode.jsx';
import VerdictNode from './VerdictNode.jsx';
import AuditNode from './AuditNode.jsx';
import ConnectorLine from './ConnectorLine.jsx';

const VERDICT_TYPES = ['approve', 'escalate', 'reject'];

function rectRelativeTo(el, containerRect) {
  if (!el) return null;
  const r = el.getBoundingClientRect();
  return {
    top: r.top - containerRect.top,
    bottom: r.bottom - containerRect.top,
    centerX: r.left - containerRect.left + r.width / 2,
  };
}

function straightPath(from, to) {
  return `M ${from.centerX} ${from.bottom} L ${to.centerX} ${to.top}`;
}

function curvePath(from, to) {
  const midY = (from.bottom + to.top) / 2;
  return `M ${from.centerX} ${from.bottom} C ${from.centerX} ${midY}, ${to.centerX} ${midY}, ${to.centerX} ${to.top}`;
}

export default function FlowCanvas({ workflowConfig, onSequenceComplete }) {
  const scenario = SCENARIOS[workflowConfig.industry] || SCENARIOS.general;
  const evidenceDocs = workflowConfig.docs.slice(0, 2);
  const ruleCount = scenario.rules.length;

  const containerRef = useRef(null);
  const evidenceRefs = useRef([]);
  const modelRef = useRef(null);
  const policyRef = useRef(null);
  const verdictRefs = useRef([]);
  const auditRef = useRef(null);
  evidenceRefs.current = [];
  verdictRefs.current = [];

  const [coords, setCoords] = useState(null);
  const [expandedVerdict, setExpandedVerdict] = useState(null);

  const sequence = useAnimationSequence({
    evidenceCount: evidenceDocs.length,
    ruleCount,
    verdictCount: VERDICT_TYPES.length,
    onComplete: onSequenceComplete,
  });

  useLayoutEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    function measure() {
      const containerRect = container.getBoundingClientRect();
      setCoords({
        evidence: evidenceRefs.current.map((el) => rectRelativeTo(el, containerRect)),
        model: rectRelativeTo(modelRef.current, containerRect),
        policy: rectRelativeTo(policyRef.current, containerRect),
        verdicts: verdictRefs.current.map((el) => rectRelativeTo(el, containerRect)),
        audit: rectRelativeTo(auditRef.current, containerRect),
      });
    }

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(container);
    window.addEventListener('resize', measure);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [workflowConfig, evidenceDocs.length]);

  return (
    <div className="flow-canvas" ref={containerRef}>
      <svg className="connector-layer">
        {coords &&
          coords.model &&
          coords.evidence.map(
            (ev, i) =>
              ev && (
                <ConnectorLine
                  key={`em-${i}`}
                  d={straightPath(ev, coords.model)}
                  active={sequence.connectorEM}
                  duration={400}
                  reducedMotion={sequence.reducedMotion}
                />
              )
          )}
        {coords && coords.model && coords.policy && (
          <ConnectorLine
            d={straightPath(coords.model, coords.policy)}
            active={sequence.connectorMP}
            duration={350}
            reducedMotion={sequence.reducedMotion}
          />
        )}
        {coords &&
          coords.policy &&
          coords.verdicts.map(
            (v, i) =>
              v && (
                <ConnectorLine
                  key={`pv-${i}`}
                  d={curvePath(coords.policy, v)}
                  active={sequence.connectorPV[i]}
                  duration={400}
                  reducedMotion={sequence.reducedMotion}
                />
              )
          )}
        {coords &&
          coords.audit &&
          coords.verdicts.map(
            (v, i) =>
              v && (
                <ConnectorLine
                  key={`va-${i}`}
                  d={curvePath(v, coords.audit)}
                  active={sequence.connectorVA[i]}
                  duration={350}
                  reducedMotion={sequence.reducedMotion}
                />
              )
          )}
      </svg>

      <div className="flow-row flow-row-evidence">
        {evidenceDocs.map((docType, i) => {
          const meta = scenario.evidenceLabels[docType] || scenario.evidenceLabels.document;
          return (
            <EvidenceNode
              key={docType}
              icon={meta.icon}
              label={meta.label}
              sub={meta.sub}
              fields={EXTRACTED_FIELDS[docType] || EXTRACTED_FIELDS.document}
              tooltip={scenario.tooltips.evidence}
              innerRef={(el) => (evidenceRefs.current[i] = el)}
              visible={sequence.evidenceVisible[i]}
            />
          );
        })}
      </div>

      <div className="flow-row flow-row-model">
        <ModelNode
          model={workflowConfig.model}
          modelSub={scenario.modelSub}
          modelStat={scenario.modelStat}
          tooltip={scenario.tooltips.model}
          innerRef={modelRef}
          visible={sequence.modelVisible}
        />
      </div>

      <div className="flow-row flow-row-policy">
        <PolicyNode
          rules={scenario.rules}
          tooltip={scenario.tooltips.policy}
          innerRef={policyRef}
          visible={sequence.policyVisible}
          ruleVisible={sequence.ruleVisible}
        />
      </div>

      <div className="flow-row flow-row-verdicts">
        {VERDICT_TYPES.map((type, i) => (
          <VerdictNode
            key={type}
            type={type}
            detail={VERDICT_DETAILS[type]}
            tooltip={scenario.tooltips[type]}
            innerRef={(el) => (verdictRefs.current[i] = el)}
            visible={sequence.verdictVisible[i]}
            expanded={expandedVerdict === type}
            onToggle={() => setExpandedVerdict((cur) => (cur === type ? null : type))}
          />
        ))}
      </div>

      <div className="flow-row flow-row-audit">
        <AuditNode tooltip={scenario.tooltips.audit} innerRef={auditRef} visible={sequence.auditVisible} />
      </div>
    </div>
  );
}
