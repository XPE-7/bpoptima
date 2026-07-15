// Returns a workflowConfig object. All logic is pure JS, no API.

export function detectWorkflow(input) {
  const text = input.toLowerCase();

  // --- Industry ---
  const industry = matchAny(text, [
    'loan',
    'nbfc',
    'credit',
    'ledger',
    'disbursal',
    'lending',
    'microfinance',
  ])
    ? 'financial'
    : matchAny(text, [
        'insurance',
        'claim',
        'prior auth',
        'referral',
        'payer',
        'healthcare',
        'medical',
        'hipaa',
      ])
    ? 'healthcare'
    : matchAny(text, ['warehouse', 'cctv', 'logistics', 'site inspection', 'inventory'])
    ? 'operations'
    : matchAny(text, ['kyc', 'onboarding', 'compliance', 'verification', 'aml'])
    ? 'compliance'
    : 'general';

  // --- Document types (can be 1 or 2) ---
  const docs = [];
  if (matchAny(text, ['handwritten', 'ledger', 'receipt', 'invoice', 'scanned'])) docs.push('handwritten_doc');
  if (matchAny(text, ['photo', 'image', 'storefront', 'picture', 'visual'])) docs.push('photo');
  if (matchAny(text, ['id', 'identity', 'passport', 'license', 'kyc'])) docs.push('id_document');
  if (matchAny(text, ['referral', 'medical note', 'lab', 'prescription'])) docs.push('medical_doc');
  if (matchAny(text, ['pdf', 'document', 'form', 'application'])) docs.push('pdf_form');
  if (docs.length === 0) docs.push('document'); // fallback

  // --- Primary Groundset model ---
  const model = matchAny(text, ['video', 'cctv', 'footage', 'stream'])
    ? 'Motion'
    : matchAny(text, ['call', 'voice', 'audio', 'recording'])
    ? 'Audio'
    : matchAny(text, ['handwritten', 'photo', 'image', 'visual', 'storefront'])
    ? 'Vision'
    : matchAny(text, ['complex', 'underwriting', 'multi', 'policy'])
    ? 'Logic'
    : 'Speed';

  // --- Throughput (extract first number from text) ---
  const numMatch = text.match(/\d[\d,]*/);
  const throughput = numMatch ? parseInt(numMatch[0].replace(/,/g, ''), 10) : 500;

  // --- Time saved (extract "X minutes/hours" if present) ---
  const timeMatch = text.match(/(\d+)\s*(min|hour|hr)/);
  const manualMinutes = timeMatch ? parseInt(timeMatch[1], 10) : 30;

  return { industry, docs, model, throughput, manualMinutes };
}

function matchAny(text, keywords) {
  return keywords.some((k) => text.includes(k));
}
