import Tooltip from './Tooltip.jsx';

const VERDICT_META = {
  approve: { label: 'APPROVE', className: 'verdict-approve' },
  escalate: { label: 'ESCALATE', className: 'verdict-escalate' },
  reject: { label: 'REJECT', className: 'verdict-reject' },
};

export default function VerdictNode({ type, detail, tooltip, innerRef, visible, expanded, onToggle }) {
  const meta = VERDICT_META[type];

  function handleKeyDown(e) {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onToggle();
    }
  }

  return (
    <div className="verdict-column">
      <div
        ref={innerRef}
        className={`node verdict-node ${meta.className} anim-verdict${visible ? ' in' : ''}${
          expanded ? ' expanded' : ''
        }`}
        onClick={onToggle}
        onKeyDown={handleKeyDown}
        role="button"
        tabIndex={0}
        aria-expanded={expanded}
      >
        <Tooltip text={tooltip} />
        <div className="eyebrow">Verdict</div>
        <div className="node-title">{meta.label}</div>
      </div>
      {expanded && <div className={`verdict-detail ${meta.className}`}>{detail}</div>}
    </div>
  );
}
