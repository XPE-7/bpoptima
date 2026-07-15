import { useState } from 'react';
import Tooltip from './Tooltip.jsx';

export default function EvidenceNode({ icon, label, sub, fields, tooltip, innerRef, visible }) {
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
      className={`node evidence-node anim-evidence${visible ? ' in' : ''}${expanded ? ' expanded' : ''}`}
      onClick={toggle}
      onKeyDown={handleKeyDown}
      role="button"
      tabIndex={0}
      aria-expanded={expanded}
    >
      <Tooltip text={tooltip} />
      <div className="eyebrow">{icon} Evidence</div>
      <div className="node-title">{label}</div>
      <div className="node-sub">{sub}</div>
      {expanded && (
        <div className="node-expand">
          <div className="eyebrow">Extracted fields</div>
          <ul className="field-list mono">
            {fields.map((field) => (
              <li key={field} className="field-row">
                <span>{field}</span>
                <span className="field-status">detected</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
