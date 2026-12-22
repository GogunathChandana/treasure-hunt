import React, { useState } from 'react';
import { Cpu, CheckCircle2, ArrowRight, Sparkles, Terminal } from 'lucide-react';

export default function Level4DigitalLab({
  progress,
  onSolveStep,
  onCompleteLevel,
  onWrongAttempt,
  onNextLevel,
}) {
  const [binaryInput, setBinaryInput] = useState('');
  const [logicInput, setLogicInput] = useState('');
  const [feedback, setFeedback] = useState(null);

  const handleBinarySubmit = (e) => {
    e.preventDefault();
    if (binaryInput.trim().toUpperCase() === 'KEY') {
      onSolveStep('binarySolved');
      setFeedback({
        type: 'success',
        text: 'Binary transmission decoded: "KEY"! Now crack the Quantum Logic Password.',
      });
    } else {
      onWrongAttempt();
      setFeedback({
        type: 'error',
        text: 'Decryption failed. Use the ASCII Binary Reference Table in the lab!',
      });
    }
  };

  const handleLogicSubmit = (e) => {
    e.preventDefault();
    if (logicInput.trim() === '5') {
      setFeedback({
        type: 'success',
        text: 'Access Granted! You obtained the Digital Access Card and Vault Digit 5!',
      });
      onCompleteLevel(4);
    } else {
      onWrongAttempt();
      setFeedback({
        type: 'error',
        text: 'Invalid Node Password. Check the binary value of 0101!',
      });
    }
  };

  return (
    <div className="glass-card" style={{ padding: '1.35rem', display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '0.5rem', alignItems: 'center' }}>
        <div>
          <span style={{ fontSize: '0.78rem', fontWeight: 700, color: '#22d3ee', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
            Level 4 • Binary & Logic Lab
          </span>
          <h2 className="font-display" style={{ fontSize: '1.5rem', fontWeight: 800, color: '#fde047' }}>
            The Digital Secret
          </h2>
        </div>
        <div
          style={{
            padding: '0.4rem 0.85rem',
            borderRadius: '999px',
            background: progress.solved ? 'rgba(16, 185, 129, 0.2)' : 'rgba(6, 182, 212, 0.18)',
            border: `1px solid ${progress.solved ? '#34d399' : '#22d3ee'}`,
            fontSize: '0.84rem',
            fontWeight: 700,
            color: progress.solved ? '#a7f3d0' : '#67e8f9',
          }}
        >
          Firewalls Breached: {(progress.binarySolved ? 1 : 0) + (progress.solved ? 1 : 0)} / 2
        </div>
      </div>

      {/* Futuristic Lab Terminal Banner */}
      <div
        className="scene-canvas"
        style={{
          padding: '1.15rem',
          background: 'linear-gradient(135deg, #061428 0%, #170d3b 100%)',
          display: 'flex',
          flexDirection: 'column',
          gap: '0.75rem',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#22d3ee', fontWeight: 700, fontSize: '0.9rem' }}>
          <Terminal size={18} />
          <span>QUANTUM LAB TERMINAL // ASCII BINARY REFERENCE</span>
        </div>
        <div
          className="font-mono"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(135px, 1fr))',
            gap: '0.5rem',
            fontSize: '0.8rem',
            color: '#a5f3fc',
          }}
        >
          <div style={{ padding: '0.4rem 0.6rem', background: 'rgba(6, 182, 212, 0.12)', borderRadius: '8px' }}>
            E = 01000101
          </div>
          <div style={{ padding: '0.4rem 0.6rem', background: 'rgba(6, 182, 212, 0.12)', borderRadius: '8px' }}>
            K = 01001011
          </div>
          <div style={{ padding: '0.4rem 0.6rem', background: 'rgba(6, 182, 212, 0.12)', borderRadius: '8px' }}>
            X = 01011000
          </div>
          <div style={{ padding: '0.4rem 0.6rem', background: 'rgba(6, 182, 212, 0.12)', borderRadius: '8px' }}>
            Y = 01011001
          </div>
        </div>
      </div>

      {feedback && (
        <div className={`feedback-banner feedback-${feedback.type}`}>
          <Sparkles size={17} style={{ flexShrink: 0 }} />
          <span>{feedback.text}</span>
        </div>
      )}

      {/* Challenge 1: Binary Decoding */}
      <form
        onSubmit={handleBinarySubmit}
        style={{
          padding: '1rem 1.15rem',
          borderRadius: '14px',
          background: 'rgba(15, 23, 42, 0.65)',
          border: `1px solid ${progress.binarySolved ? 'rgba(52, 211, 153, 0.5)' : 'rgba(34, 211, 238, 0.35)'}`,
          display: 'flex',
          flexDirection: 'column',
          gap: '0.65rem',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontWeight: 700, color: '#22d3ee' }}>Firewall 1: Binary Decoding</span>
          {progress.binarySolved && <CheckCircle2 size={18} color="#34d399" />}
        </div>
        <p style={{ fontSize: '0.9rem', color: '#e2e8f0' }}>
          Decode this 3-letter binary message:{' '}
          <span className="font-mono" style={{ color: '#fde047', fontWeight: 700 }}>
            01001011 01000101 01011001
          </span>
        </p>
        {!progress.binarySolved && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
            <input
              type="text"
              className="game-input"
              style={{ flex: 1, minWidth: 180 }}
              placeholder="Decoded 3-letter word..."
              value={binaryInput}
              onChange={(e) => setBinaryInput(e.target.value)}
            />
            <button type="submit" className="btn-primary">
              Decrypt Binary
            </button>
          </div>
        )}
      </form>

      {/* Challenge 2: Logic Gate Password */}
      {!progress.solved ? (
        <form
          onSubmit={handleLogicSubmit}
          style={{
            padding: '1rem 1.15rem',
            borderRadius: '14px',
            background: 'rgba(15, 23, 42, 0.65)',
            border: '1px solid rgba(168, 85, 247, 0.42)',
            opacity: progress.binarySolved ? 1 : 0.55,
            display: 'flex',
            flexDirection: 'column',
            gap: '0.65rem',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 700, color: '#c084fc' }}>
            <Cpu size={17} />
            <span>Firewall 2: Logic Gate & Password Challenge</span>
          </div>
          <ul style={{ fontSize: '0.88rem', color: '#cbd5e1', paddingLeft: '1.2rem', lineHeight: 1.6 }}>
            <li>The Vault Node ID is a single odd digit between 2 and 8.</li>
            <li>It is greater than 3 and is NOT 7.</li>
            <li>In 4-bit binary, it is written as <span className="font-mono" style={{ color: '#22d3ee' }}>0101</span>.</li>
          </ul>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
            <input
              type="text"
              className="game-input"
              style={{ flex: 1, minWidth: 180 }}
              placeholder="Enter Vault Node digit..."
              disabled={!progress.binarySolved}
              value={logicInput}
              onChange={(e) => setLogicInput(e.target.value)}
            />
            <button type="submit" className="btn-primary" disabled={!progress.binarySolved}>
              Claim Access Card
            </button>
          </div>
        </form>
      ) : (
        <div
          style={{
            padding: '1rem 1.15rem',
            borderRadius: '14px',
            background: 'rgba(16, 185, 129, 0.16)',
            border: '1px solid rgba(52, 211, 153, 0.5)',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '0.75rem',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', color: '#a7f3d0', fontWeight: 700 }}>
            <CheckCircle2 size={20} />
            <span>Level 4 Complete! Digital Access Card (Digit: 5) added to Inventory.</span>
          </div>
          <button type="button" className="btn-primary" onClick={onNextLevel}>
            Final Level: The Hidden Treasure <ArrowRight size={18} />
          </button>
        </div>
      )}
    </div>
  );
}
