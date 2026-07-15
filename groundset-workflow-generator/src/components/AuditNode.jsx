import { useState } from 'react';
import Tooltip from './Tooltip.jsx';
import { AUDIT_LOG_SAMPLE } from '../scenarios.js';

export default function AuditNode({ tooltip, innerRef, visible }) {
  const [expanded, setExpanded] = useState(false);

  function toggle() {
    setExpanded((e) => !e);
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggle();
    }
  }

  return (
    <div
      ref={innerRef}
      className={`node audit-node anim-fade${visible ? ' in' : ''}${expanded ? ' expanded' : ''}`}
      onClick={toggle}
      onKeyDown={handleKeyDown}
      role="button"
      tabIndex={0}
      aria-expanded={expanded}
    >
      <Tooltip text={tooltip} />
      <div className="eyebrow">Audit</div>
      <div className="node-title">Audit Ledger</div>
      <div className="node-sub">Immutable decision log</div>
      {expanded && (
        <div className="node-expand">
          {AUDIT_LOG_SAMPLE.map((line) => (
            <div key={line.event} className="audit-log-line mono">
              <span className="audit-log-time">{line.time}</span>
              <span className="audit-log-event">{line.event}</span>
              <span className="audit-log-detail">{line.detail}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
