import { useState } from 'react';

const EXAMPLE_CHIPS = [
  {
    label: 'Micro-loan approvals',
    text: 'We process around 300 MSME loan applications a week. Each takes 40 minutes because my team manually reads handwritten ledgers and cross-checks local IDs.',
  },
  {
    label: 'Prior authorizations',
    text: 'Our insurance team handles 2,000 prior authorization requests weekly. A nurse reads each referral note and manually checks our payer policy — takes 3 days per case.',
  },
  {
    label: 'Storefront verification',
    text: 'We verify storefronts for merchant onboarding using photos. Staff check each image manually and compare GPS data — about 150 verifications a day.',
  },
  {
    label: 'Claims triage',
    text: 'We onboard 500 entities a month for KYC compliance. Each application requires checking identity documents and running watchlist checks manually.',
  },
];

export default function InputStage({ value, onChange, onSubmit, fading }) {
  const [pendingAutoSubmit, setPendingAutoSubmit] = useState(false);

  function handleChipClick(text) {
    onChange(text);
    setPendingAutoSubmit(true);
    setTimeout(() => {
      onSubmit(text);
      setPendingAutoSubmit(false);
    }, 300);
  }

  return (
    <div className={`input-stage${fading ? ' fading' : ''}`}>
      <textarea
        className="input-textarea"
        placeholder="e.g. We process 300 loan applications a week. Each takes 40 min because my team reads handwritten ledgers manually..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
      <div className="chip-row">
        {EXAMPLE_CHIPS.map((chip) => (
          <button key={chip.label} className="chip" onClick={() => handleChipClick(chip.text)}>
            {chip.label}
          </button>
        ))}
      </div>
      <button
        className="submit-btn"
        disabled={!value.trim() || pendingAutoSubmit}
        onClick={() => onSubmit(value)}
      >
        Build my workflow →
      </button>
    </div>
  );
}
