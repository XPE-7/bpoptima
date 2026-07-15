import { useState } from 'react';
import Tooltip from './Tooltip.jsx';

export default function ModelNode({ model, modelSub, modelStat, tooltip, innerRef, visible }) {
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
      className={`node model-node anim-fade${visible ? ' in' : ''}${expanded ? ' expanded' : ''}`}
      onClick={toggle}
      onKeyDown={handleKeyDown}
      role="button"
      tabIndex={0}
      aria-expanded={expanded}
    >
      <Tooltip text={tooltip} />
      <div className="eyebrow">Model</div>
      <div className="node-title">Groundset-{model}</div>
      <div className="node-sub">{modelSub}</div>
      {expanded && (
        <div className="node-expand">
          <div className="expand-line mono">Groundset-{model} · Speed-Language Model (SLM)</div>
          <div className="expand-line mono">{modelStat}</div>
          <div className="expand-line">{tooltip}</div>
        </div>
      )}
    </div>
  );
}
