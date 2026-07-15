# GroundSet Workflow Generator — Build Spec

Prototype for the BPOptima FDE take-home assignment.  
Single source of truth. Follow exactly. Where something is unspecified, pick the simplest option that still feels intentional.

---

## 1. What we're building

A section that could live on bpoptima.com where any first-time visitor — including a non-technical Chief Risk Officer — types their decision problem in plain English and watches an animated, interactive pipeline diagram build itself in response.

No API keys. No backend. Pure frontend logic that detects industry, document types, and decision patterns from the input text, then assembles and animates a custom workflow diagram from those signals.

**The one-line thesis for your Loom:**  
*"BPOptima's product is deterministic — same input, same output, every time. So the demo runs the same way. No black-box AI call. Type the same problem twice, get the same architecture. That's not a limitation — that's the philosophy applied to the marketing site."*

---

## 2. Tech stack

- **Vite + React 18** (JavaScript, no TypeScript)
- **Plain CSS** — one `styles.css`, no Tailwind, no component library
- **SVG** for the connecting lines between nodes — drawn with stroke-dashoffset animation
- **No external dependencies beyond React** — all animation is CSS + JS
- Google Fonts: **Inter** (UI) + **IBM Plex Mono** (stats row, tooltips data)
- Deploy: Vercel (zero config Vite)

Repo name: `groundset-workflow-generator`

### File structure

```
groundset-workflow-generator/
├── index.html
├── package.json
├── vite.config.js
├── src/
│   ├── main.jsx
│   ├── App.jsx
│   ├── detector.js          # keyword logic, returns a workflow config object
│   ├── scenarios.js         # all pre-built node configs per combination
│   ├── styles.css
│   └── components/
│       ├── Header.jsx
│       ├── InputStage.jsx       # text area + example chips + button
│       ├── FlowCanvas.jsx       # orchestrates the whole animated diagram
│       ├── EvidenceNode.jsx     # top-row document/input type nodes
│       ├── ModelNode.jsx        # Groundset model card
│       ├── PolicyNode.jsx       # policy rules with tick animation
│       ├── VerdictNode.jsx      # APPROVE / ESCALATE / REJECT
│       ├── AuditNode.jsx        # bottom audit ledger node
│       ├── ConnectorLine.jsx    # SVG line with draw animation
│       ├── Tooltip.jsx          # hover tooltip, plain English
│       └── StatsRow.jsx         # latency, throughput, reduction estimate
└── README.md
```

---

## 3. Design system

Match bpoptima.com's feel — dark, institutional, precise. Not flashy.

### Colors

| Token | Hex | Use |
|---|---|---|
| `--ink` | `#0A0F1E` | Page background |
| `--panel` | `#111827` | Node card backgrounds |
| `--panel-hover` | `#1A2438` | Node on hover |
| `--line` | `#1F2D45` | Borders, SVG connector default |
| `--line-active` | `#3B6EA8` | SVG connector after it draws |
| `--text` | `#E6EAF2` | Primary text |
| `--muted` | `#7A869A` | Labels, secondary text |
| `--steel` | `#3B6EA8` | Active state, focus rings, model node accent |
| `--approve` | `#3A9E72` | APPROVE node |
| `--escalate` | `#C49A2A` | ESCALATE node |
| `--reject` | `#B54A44` | REJECT node |
| `--audit` | `#2A5A8A` | Audit ledger node |

Verdict colors are the only saturated elements. Everything else is desaturated and precise.

### Typography

- UI / headings: Inter 400 / 600
- Small uppercase eyebrows: Inter 500, 11px, letter-spacing 0.08em, `--muted`
- Stats, tooltips data: IBM Plex Mono
- Node titles: Inter 600, 14px
- Node subtitles: Inter 400, 12px, `--muted`
- Body / input placeholder: Inter 400, 16px

### Node anatomy (all nodes share this shape)

```
┌─────────────────────────────┐
│  EYEBROW LABEL              │  ← 11px uppercase muted
│  Node Title                 │  ← 14px Inter 600
│  subtitle or detail line    │  ← 12px muted
└─────────────────────────────┘
```

Border-radius: 8px. Border: 1px solid `--line`. No shadows — use border only.  
On hover: border becomes `--line-active`, background becomes `--panel-hover`.  
Active/expanded node: left border 2px `--steel` (or verdict color).

---

## 4. Page layout

### State 1 — Input stage

```
┌────────────────────────────────────────────────────┐
│  Header                                            │
│  "Describe your decision workflow"                 │
│  "We'll show you how GroundSet handles it"         │
├────────────────────────────────────────────────────┤
│                                                    │
│   ┌──────────────────────────────────────────┐     │
│   │  Large textarea                          │     │
│   │  placeholder: "e.g. We process 300 loan │     │
│   │  applications a week. Each takes 40 min  │     │
│   │  because my team reads handwritten        │     │
│   │  ledgers manually..."                    │     │
│   └──────────────────────────────────────────┘     │
│                                                    │
│   Example chips (click to prefill):               │
│   [Micro-loan approvals]  [Prior authorizations]  │
│   [Storefront verification]  [Claims triage]      │
│                                                    │
│              [ Build my workflow → ]              │
│                                                    │
└────────────────────────────────────────────────────┘
```

### State 2 — Flow stage (after submit)

```
┌────────────────────────────────────────────────────┐
│  Header (stays)                                    │
│  ┌────────────────────────────────────┐  [Edit]   │
│  │ user's input text, truncated       │           │
│  └────────────────────────────────────┘           │
├────────────────────────────────────────────────────┤
│                                                    │
│  FlowCanvas — animated diagram builds here        │
│  (see section 5 for full layout)                  │
│                                                    │
├────────────────────────────────────────────────────┤
│  StatsRow                                         │
│  <100ms latency  ·  ~70% manual reduction  ·      │
│  [detected throughput]/week                       │
├────────────────────────────────────────────────────┤
│  [ See this running on your data →               │
│    Book a walkthrough at bpoptima.com ]           │
└────────────────────────────────────────────────────┘
```

Transition from State 1 → State 2:  
The textarea and chips fade out over 200ms. The flow canvas fades in. No jarring jump — feels like one continuous page.

---

## 5. FlowCanvas layout and animation

### Node layout (top to bottom, centered)

```
Row 1 — Evidence nodes (1–2 nodes based on detected doc types)

         [📄 Evidence A]    [🪪 Evidence B]

Row 2 — Model node (1 node, always centered)

              [Groundset-{Model}]

Row 3 — Policy node (1 node, always centered)

              [Policy Engine]
              rule 1 ···
              rule 2 ···
              rule 3 ···

Row 4 — Verdict nodes (always 3)

     [APPROVE]      [ESCALATE]      [REJECT]

Row 5 — Audit node (1 node, always centered)

              [Audit Ledger]
```

SVG connector lines sit behind the nodes in a separate layer.  
Lines connect: Evidence → Model, Model → Policy, Policy → each Verdict, each Verdict → Audit.

### Animation sequence (strict order, do not skip steps)

Each step starts only after the previous one finishes.

| Step | What happens | Duration |
|---|---|---|
| 1 | Evidence node(s) fade + slide in from top | 300ms, stagger 150ms if 2 nodes |
| 2 | Connector line draws from Evidence → Model (stroke-dashoffset) | 400ms |
| 3 | Model node fades in | 250ms |
| 4 | Connector line draws from Model → Policy | 350ms |
| 5 | Policy node appears, then rules tick in one by one | 200ms node + 300ms per rule |
| 6 | Three connector lines draw from Policy → each Verdict (staggered 100ms apart) | 400ms each |
| 7 | Verdict nodes fade in with a very slight upward slide | 250ms, stagger 80ms |
| 8 | Connector lines draw from each Verdict → Audit | 350ms staggered |
| 9 | Audit node fades in | 250ms |
| 10 | StatsRow counts up (number animation) | 600ms |

Total runtime: roughly 6–8 seconds. Long enough to follow, short enough to hold attention.

**Replay:** clicking "Edit" resets everything instantly. Resubmitting the same text produces the identical animation — same node config, same sequence. That is intentional and worth saying in your Loom.

`prefers-reduced-motion`: skip all transitions, render final state immediately.

---

## 6. Node interaction (hover + click)

### Hover behavior (all nodes)
- Border lightens to `--line-active`
- Tooltip appears above/below the node (see tooltip content in section 8)
- Cursor: pointer

### Click behavior

**Evidence nodes** — expand to show a small preview of what the extraction looks like:
```
EXTRACTED FIELDS
monthly_revenue ········ detected
loan_amount ············ detected  
id_verified ············ detected
```
Collapse on second click.

**Model node** — expand to show:
- Model name, base architecture (one line)
- Accuracy or latency stat
- One-line plain English description

**Policy node** — expand to show all 3 rules fully written out with their thresholds. Rules are not editable in this prototype (that's Idea C — mention this in your Loom as the next iteration).

**Verdict nodes** — this is the main interaction. Click any verdict to expand a card below the node:
- APPROVE: shows what happens next — "auto-routed to disbursal queue, no human needed, audit entry written"
- ESCALATE: shows "routed to human review queue with full context and justification attached"
- REJECT: shows "denial issued with reason code and resubmission path — policy clause cited"

Only one verdict can be expanded at a time. Clicking another collapses the previous.

**Audit node** — expand to show 3 lines of a sample audit log in IBM Plex Mono:
```
14:32:01.412  FIELDS_EXTRACTED    confidence=0.96
14:32:01.446  POLICY_APPLIED      rule_3 → PASS
14:32:01.503  LEDGER_COMMIT       entry written, immutable
```

---

## 7. The detector logic (`detector.js`)

This is the brain of the prototype. It takes the raw input string and returns a `workflowConfig` object that `FlowCanvas` uses to know which nodes to render.

```javascript
// detector.js
// Returns a workflowConfig object. All logic is pure JS, no API.

export function detectWorkflow(input) {
  const text = input.toLowerCase();

  // --- Industry ---
  const industry =
    matchAny(text, ['loan', 'nbfc', 'credit', 'ledger', 'disbursal', 'lending', 'microfinance'])
      ? 'financial'
    : matchAny(text, ['insurance', 'claim', 'prior auth', 'referral', 'payer', 'healthcare', 'medical', 'hipaa'])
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
  const model =
    matchAny(text, ['video', 'cctv', 'footage', 'stream']) ? 'Motion'
    : matchAny(text, ['call', 'voice', 'audio', 'recording']) ? 'Audio'
    : matchAny(text, ['handwritten', 'photo', 'image', 'visual', 'storefront']) ? 'Vision'
    : matchAny(text, ['complex', 'underwriting', 'multi', 'policy']) ? 'Logic'
    : 'Speed';

  // --- Throughput (extract first number from text) ---
  const numMatch = text.match(/\d[\d,]*/);
  const throughput = numMatch ? parseInt(numMatch[0].replace(',', '')) : 500;

  // --- Time saved (extract "X minutes/hours" if present) ---
  const timeMatch = text.match(/(\d+)\s*(min|hour|hr)/);
  const manualMinutes = timeMatch ? parseInt(timeMatch[1]) : 30;

  return { industry, docs, model, throughput, manualMinutes };
}

function matchAny(text, keywords) {
  return keywords.some(k => text.includes(k));
}
```

---

## 8. Scenarios config (`scenarios.js`)

Maps each industry to its policy rules, evidence labels, and tooltip copy. Keep all copy plain — no jargon, no marketing adjectives.

```javascript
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
```

---

## 9. ConnectorLine component

Use SVG. Each line is a `<path>` with:
- `stroke`: `--line` initially, transitions to `--line-active` as it draws
- `strokeDasharray`: set to path length on mount
- `strokeDashoffset`: animates from path length → 0 (this is what makes it "draw")
- `fill`: none
- `strokeWidth`: 1.5px
- Vertical lines between centered nodes are straight. Lines from Policy → 3 Verdict nodes are slight curves (use cubic bezier — `M x1 y1 C cx1 cy1 cx2 cy2 x2 y2`)

Get path length dynamically:
```javascript
useEffect(() => {
  if (pathRef.current) {
    const len = pathRef.current.getTotalLength();
    pathRef.current.style.strokeDasharray = len;
    pathRef.current.style.strokeDashoffset = len;
    // trigger draw after delay prop
    setTimeout(() => {
      pathRef.current.style.transition = `stroke-dashoffset ${duration}ms ease, stroke ${duration}ms ease`;
      pathRef.current.style.strokeDashoffset = 0;
      pathRef.current.style.stroke = 'var(--line-active)';
    }, delay);
  }
}, []);
```

---

## 10. Stats row

Appears after Audit node animates in. Three stats, numbers count up from 0:

| Stat | Value | Source |
|---|---|---|
| Estimated latency | <100ms | Always fixed — BPOptima's published spec |
| Manual time saved | calculated: `manualMinutes × throughput / 60` hrs/week | From detector |
| Decisions per week | `throughput` | Extracted from input text |

Count-up animation: increment from 0 to final value over 600ms using `requestAnimationFrame`. Keep it subtle — this is not the hero of the page.

---

## 11. Example chips

Four chips below the textarea. Clicking one fills the textarea and auto-submits after 300ms (small UX nicety — feels responsive):

1. `"We process around 300 MSME loan applications a week. Each takes 40 minutes because my team manually reads handwritten ledgers and cross-checks local IDs."`
2. `"Our insurance team handles 2,000 prior authorization requests weekly. A nurse reads each referral note and manually checks our payer policy — takes 3 days per case."`
3. `"We verify storefronts for merchant onboarding using photos. Staff check each image manually and compare GPS data — about 150 verifications a day."`
4. `"We onboard 500 entities a month for KYC compliance. Each application requires checking identity documents and running watchlist checks manually."`

---

## 12. Mobile layout

Below 768px:

- FlowCanvas switches from the vertical-centered layout to a single-column stacked layout
- Evidence nodes stack vertically instead of side-by-side
- Verdict nodes stack vertically (APPROVE → ESCALATE → REJECT top to bottom) with connector lines going straight down
- Tooltip appears below the node on mobile (not above, to avoid being cut off)
- StatsRow wraps to two lines if needed
- Input textarea: full width, 120px height minimum

The flow must be fully scrollable and readable on a 375px screen. Test this before submitting.

---

## 13. Copy rules

- No marketing adjectives anywhere in the UI
- Tooltip copy is plain English — assume the reader doesn't know what an SLM is
- Node labels are nouns, not slogans: "Policy Engine" not "Smart Rule Enforcement"
- Button says exactly what it does: "Build my workflow" and "Edit"
- Do not write "powered by AI" anywhere — the nodes show which model runs, that's enough
- Footer (verbatim): *"Independent prototype by Richang Chaudhary for the BPOptima FDE assignment. Simulated pipeline, synthetic data. Not affiliated with BP Optima Pte. Ltd."*

---

## 14. What NOT to build

- ❌ No chatbot, no conversational interface
- ❌ No API calls of any kind — everything runs in the browser
- ❌ No Tailwind, no shadcn, no Framer Motion — plain CSS animations only
- ❌ No particle effects, no 3D, no gradient blobs
- ❌ No confetti or celebration animation on verdict
- ❌ No editable policy rules in this prototype (mention in Loom as next iteration)
- ❌ No real BPOptima logo or trademark assets

---

## 15. README.md (write this too)

Include:
- What it is in two sentences
- The thesis line (deterministic demo for a determinism company)
- `npm install && npm run dev`
- Live Vercel link (fill in after deploy)
- Non-affiliation disclaimer

---

## 16. Acceptance criteria

- [ ] Typing any of the 4 example chip texts produces a sensible workflow diagram
- [ ] Typing something outside those industries falls back to `general` config gracefully — no crash, no empty state
- [ ] All nodes are hoverable with tooltips on desktop
- [ ] All nodes are clickable and expand/collapse correctly
- [ ] Connector lines draw themselves in the correct sequence
- [ ] Replay (edit + resubmit same text) produces identical output
- [ ] Reads cleanly at 375px width
- [ ] `npm run build` exits clean, zero console errors
- [ ] `prefers-reduced-motion` skips animation and shows final state

---

## 17. Loom talking points (for your reference)

Use these in the recording — in your own words, not read verbatim:

1. **Open with the problem you noticed on their site** — the pipeline is described, never shown
2. **Show the input stage** — explain why you chose text input over pre-set buttons (personalization signal)
3. **Type one of the chip examples live** — watch the flow build
4. **Hover a node, click a verdict** — show the plain English tooltips are for the CRO, not the CTO
5. **Retype the same text, hit submit** — identical output. Say: *"Same input, same architecture. That's the product in the demo."*
6. **What you'd build next** — real extraction with the actual Groundset API, editable policy rules (Idea C), upload your own document
7. **What you rejected** — a chatbot on a site whose homepage argues against chatbots; parallax and animation for its own sake
