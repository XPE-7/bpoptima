import { useState } from 'react';
import Tooltip from './Tooltip.jsx';

export default function PolicyNode({ rules, tooltip, innerRef, visible, ruleVisible }) {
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
      className={`node policy-node anim-fade${visible ? ' in' : ''}${expanded ? ' expanded' : ''}`}
      onClick={toggle}
      onKeyDown={handleKeyDown}
      role="button"
      tabIndex={0}
      aria-expanded={expanded}
    >
      <Tooltip text={tooltip} />
      <div className="eyebrow">Policy</div>
      <div className="node-title">Policy Engine</div>
      <ul className={`policy-rules${expanded ? ' expanded' : ''}`}>
        {rules.map((rule, i) => (
          <li key={i} className={`policy-rule${ruleVisible[i] ? ' in' : ''}`}>
            <span className="rule-tick">✓</span>
            <span className="rule-text">{rule}</span>
          </li>
        ))}
      </ul>
      {expanded && <div className="node-note">Rules aren't editable in this prototype.</div>}
    </div>
  );
}
