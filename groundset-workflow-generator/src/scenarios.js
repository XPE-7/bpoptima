export const SCENARIOS = {
  financial: {
    evidenceLabels: {
      handwritten_doc: { icon: '📄', label: 'Handwritten Ledger', sub: 'Cash flow + expense records' },
      photo: { icon: '🏪', label: 'Storefront Photo', sub: 'Visual + EXIF geolocation' },
      id_document: { icon: '🪪', label: 'Identity Document', sub: 'KYC verification' },
      pdf_form: { icon: '📋', label: 'Loan Application', sub: 'Structured form data' },
      document: { icon: '📄', label: 'Financial Document', sub: 'Income and expense data' },
    },
    modelSub: 'Reads messy financial documents — handwriting, stamps, crumpled receipts',
    modelStat: '>98.7% accuracy on Asian financial documents',
    rules: [
      'Monthly revenue meets minimum threshold',
      'Loan amount ≤ 50% of monthly revenue',
      'Identity verification confidence ≥ 0.90',
    ],
    tooltips: {
      evidence: 'GroundSet reads this with no template setup — works on the first document you hand it',
      model: 'Groundset-Vision, trained on messy financial and local-language documents',
      policy: 'These rules are yours — written by your risk team, enforced exactly by GroundSet',
      approve: 'Automatically processed — no human needed, full audit trail written',
      escalate: 'Sent to a human reviewer with full context pre-attached — they only make the final call',
      reject: 'Declined with the exact policy clause cited — resubmission path included',
      audit: 'Every step logged, timestamped, and immutable — ready for any regulatory audit',
    },
  },

  healthcare: {
    evidenceLabels: {
      medical_doc: { icon: '📋', label: 'Referral Note', sub: 'Diagnosis + treatment request' },
      pdf_form: { icon: '📄', label: 'Prior Auth Form', sub: 'Payer policy PA-114' },
      id_document: { icon: '🪪', label: 'Provider ID', sub: 'License + credentials' },
      document: { icon: '📋', label: 'Medical Document', sub: 'Clinical evidence' },
    },
    modelSub: 'Reads clinical documents and applies payer-specific policy rules',
    modelStat: 'Trained on ICD-10, CPT codes, and payer policy formats',
    rules: [
      'Red-flag symptoms present → fast-track',
      'Symptom duration meets payer threshold',
      'Conservative therapy documented on record',
    ],
    tooltips: {
      evidence: 'GroundSet reads referral notes, lab results, and medical forms — no template training required',
      model: 'Groundset-Logic, built for multi-step clinical and policy reasoning',
      policy: 'Payer rules enforced exactly — no staff needing to memorise policy updates',
      approve: 'Auto-approved and routed to fulfillment — payer notified automatically',
      escalate: 'Flagged for physician review with the relevant policy clause highlighted',
      reject: 'Denied with clinical reasoning and appeal pathway — fully defensible',
      audit: 'HIPAA-compliant audit trail — every decision explainable to payers and regulators',
    },
  },

  operations: {
    evidenceLabels: {
      photo: { icon: '📹', label: 'CCTV Feed', sub: 'Temporal video stream' },
      document: { icon: '📊', label: 'Operations Log', sub: 'Structured activity data' },
    },
    modelSub: 'Processes video streams and operational logs for compliance triggers',
    modelStat: '30fps temporal parsing, anomaly detection',
    rules: [
      'Activity matches authorised operational window',
      'No safety threshold breach detected',
      'Compliance event logged within SLA',
    ],
    tooltips: {
      evidence: 'GroundSet-Motion processes live or recorded video — no manual review needed',
      model: 'Groundset-Motion, frame-by-frame temporal reasoning for operational workflows',
      policy: 'Your SOPs encoded as hard rules — consistent enforcement across all sites',
      approve: 'Activity cleared — logged and archived automatically',
      escalate: 'Anomaly flagged to operations team with timestamp and clip reference',
      reject: 'Breach recorded with full justification — escalation chain triggered',
      audit: 'Complete operational audit trail — every event timestamped and immutable',
    },
  },

  compliance: {
    evidenceLabels: {
      id_document: { icon: '🪪', label: 'Identity Document', sub: 'KYC / AML verification' },
      pdf_form: { icon: '📋', label: 'Compliance Form', sub: 'Regulatory submission' },
      document: { icon: '📄', label: 'Onboarding Document', sub: 'Entity verification data' },
    },
    modelSub: 'Verifies identity and compliance documents across local and international formats',
    modelStat: 'Multi-language, multi-format — zero template configuration',
    rules: [
      'Document authenticity confidence ≥ 0.95',
      'Watchlist check returns no matches',
      'All required fields present and legible',
    ],
    tooltips: {
      evidence: 'GroundSet reads IDs, licenses, and compliance documents across formats and languages',
      model: 'Groundset-Vision + Speed in tandem — fast on simple docs, careful on complex ones',
      policy: 'Regulatory rules enforced to the letter — no interpretation, no discretion',
      approve: 'Entity cleared and onboarded — compliance certificate generated automatically',
      escalate: 'Partial match flagged for human review with specific field highlighted',
      reject: 'Onboarding blocked with exact reason — resubmission instructions provided',
      audit: 'Full KYC/AML audit trail — BSP, GDPR, and Data Privacy Act compliant',
    },
  },

  general: {
    evidenceLabels: {
      document: { icon: '📄', label: 'Business Document', sub: 'Unstructured input data' },
    },
    modelSub: 'Reads and structures unstructured business documents',
    modelStat: '<100ms end-to-end latency',
    rules: [
      'Required fields extracted with confidence ≥ 0.90',
      'Business rules applied per your policy',
      'Decision routed to correct workflow path',
    ],
    tooltips: {
      evidence: 'GroundSet handles any document type — no template setup, no training ramp-up',
      model: 'The right Groundset model is selected automatically based on your document type',
      policy: 'Your rules, enforced exactly — GroundSet never improvises a decision',
      approve: 'Auto-processed with complete justification written to the audit ledger',
      escalate: 'Routed to the right human with all context pre-attached',
      reject: 'Declined with the exact policy clause — never a black-box refusal',
      audit: 'Every decision explainable, traceable, and auditable from day one',
    },
  },
};

// Verdict-specific "what happens next" copy (Section 6)
export const VERDICT_DETAILS = {
  approve: 'Auto-routed to disbursal queue, no human needed, audit entry written',
  escalate: 'Routed to human review queue with full context and justification attached',
  reject: 'Denial issued with reason code and resubmission path — policy clause cited',
};

// Field names shown in the Evidence node's click-to-expand preview (Section 6)
export const EXTRACTED_FIELDS = {
  handwritten_doc: ['monthly_revenue', 'expense_total', 'ledger_date'],
  photo: ['geolocation', 'storefront_match', 'image_quality'],
  id_document: ['id_verified', 'name_match', 'document_expiry'],
  medical_doc: ['diagnosis_code', 'treatment_code', 'referral_date'],
  pdf_form: ['applicant_name', 'requested_amount', 'form_complete'],
  document: ['key_terms', 'amount_detected', 'date_detected'],
};

// Sample audit log lines shown in the Audit node's click-to-expand preview (Section 6)
export const AUDIT_LOG_SAMPLE = [
  { time: '14:32:01.412', event: 'FIELDS_EXTRACTED', detail: 'confidence=0.96' },
  { time: '14:32:01.446', event: 'POLICY_APPLIED', detail: 'rule_3 → PASS' },
  { time: '14:32:01.503', event: 'LEDGER_COMMIT', detail: 'entry written, immutable' },
];
