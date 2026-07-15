import { useState } from 'react';
import Header from './components/Header.jsx';
import InputStage from './components/InputStage.jsx';
import FlowCanvas from './components/FlowCanvas.jsx';
import StatsRow from './components/StatsRow.jsx';
import { detectWorkflow } from './detector.js';

export default function App() {
  const [text, setText] = useState('');
  const [stage, setStage] = useState('input'); // 'input' | 'transitioning' | 'flow'
  const [workflowConfig, setWorkflowConfig] = useState(null);
  const [runId, setRunId] = useState(0);
  const [sequenceDone, setSequenceDone] = useState(false);

  function handleSubmit(rawText) {
    const value = rawText.trim();
    if (!value) return;
    setStage('transitioning');
    setWorkflowConfig(detectWorkflow(value));
    setRunId((id) => id + 1); // forces FlowCanvas to remount so replay is identical even for the same text
    setSequenceDone(false);
    setTimeout(() => setStage('flow'), 200);
  }

  function handleEdit() {
    setStage('input');
    setWorkflowConfig(null);
    setSequenceDone(false);
  }

  return (
    <div className="app">
      <Header />

      {stage !== 'flow' && (
        <InputStage
          value={text}
          onChange={setText}
          onSubmit={handleSubmit}
          fading={stage === 'transitioning'}
        />
      )}

      {stage === 'flow' && (
        <div className="flow-stage">
          <div className="input-summary">
            <div className="input-summary-text">{text}</div>
            <button className="edit-btn" onClick={handleEdit}>
              Edit
            </button>
          </div>
          <FlowCanvas
            key={runId}
            workflowConfig={workflowConfig}
            onSequenceComplete={() => setSequenceDone(true)}
          />

          <StatsRow
            throughput={workflowConfig.throughput}
            manualMinutes={workflowConfig.manualMinutes}
            start={sequenceDone}
          />

          {sequenceDone && (
            <a
              className="cta-link"
              href="https://bpoptima.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              See this running on your data → Book a walkthrough at bpoptima.com
            </a>
          )}
        </div>
      )}

      <footer className="site-footer">
        Independent prototype by Richang Chaudhary for the BPOptima FDE assignment. Simulated
        pipeline, synthetic data. Not affiliated with BP Optima Pte. Ltd.
      </footer>
    </div>
  );
}
