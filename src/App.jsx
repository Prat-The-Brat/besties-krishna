import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import './index.css';

// ─── ACT 1 DATA ───────────────────────────────────────────────
const bootLines = [
  { type: 'info', prefix: '[INIT]', text: 'Loading friendship.sys ...' },
  { type: 'ok', prefix: '[ OK ]', text: 'Trust protocols: online.' },
  { type: 'ok', prefix: '[ OK ]', text: 'Communication channels: open.' },
  { type: 'warn', prefix: '[WARN]', text: 'Suspicious outbound data detected: unverified rumour packet...' },
  { type: 'err', prefix: '[FAIL]', text: 'ERROR: gossip.exe executed without source verification.' },
  { type: 'err', prefix: '[FAIL]', text: 'CRITICAL: krishna.usr made decisions based on corrupt data payload.' },
  { type: 'err', prefix: '[FAIL]', text: 'friendship.sys — integrity breach. rollback required.' },
  { type: 'info', prefix: '[INFO]', text: 'Initiating Emergency Apology Protocol v2.6 ...' },
];

// ─── ACT 2 DATA ───────────────────────────────────────────────
const errorLogs = [
  {
    code: 'ERR_0x001',
    msg: 'gossip.exe launched without running verify_source() or think_twice().',
    sub: 'Unverified rumour treated as fact. Confidence: 0%. Broadcast: 100%.',
  },
  {
    code: 'ERR_0x002',
    msg: 'Payload forwarded to krishna.usr who made real decisions based on corrupt data.',
    sub: 'Downstream impact: HIGH. My fault level: MAXIMUM.',
  },
  {
    code: 'ERR_0x003',
    msg: 'filter_nonsense() and talk_to_source() were both available. Neither was called.',
    sub: 'Chose gossip over basic bro-due-diligence. Inexcusable.',
  },
  {
    code: 'ERR_0x004',
    msg: 'Friendship trust index dropped to critical levels. Data integrity: compromised.',
    sub: 'Root cause: operator ran mouth.exe without verifying input. Fix needed ASAP.',
  },
];

// ─── PAGE TRANSITIONS ─────────────────────────────────────────
const fade = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { duration: 0.8 } },
  exit: { opacity: 0, transition: { duration: 0.6 } },
};

export default function App() {
  const [act, setAct] = useState(1);
  const [visibleLines, setVisibleLines] = useState(0);
  const [noPos, setNoPos] = useState({ x: 0, y: 0, fixed: false });

  // Act 1: reveal boot lines one by one
  useEffect(() => {
    if (act !== 1) return;
    if (visibleLines < bootLines.length) {
      const t = setTimeout(() => setVisibleLines(v => v + 1), 800);
      return () => clearTimeout(t);
    }
    // All lines shown — advance after a pause
    const t = setTimeout(() => setAct(2), 1800);
    return () => clearTimeout(t);
  }, [act, visibleLines]);

  const moveNoBtn = () => {
    const x = Math.random() * (window.innerWidth - 160);
    const y = Math.random() * (window.innerHeight - 60);
    setNoPos({ x, y, fixed: true });
  };

  const handleAccept = () => {
    setAct(5);
    // Subtle white-only confetti burst
    confetti({ particleCount: 120, spread: 100, origin: { y: 0.6 }, colors: ['#ffffff', '#aaaaaa', '#00ff9d'] });
    setTimeout(() => confetti({ particleCount: 80, spread: 120, origin: { y: 0.5 }, colors: ['#ffffff', '#00f2ff'] }), 600);
  };

  return (
    <div className="app">
      <div className="scanlines" />

      <AnimatePresence mode="wait">

        {/* ══════ ACT 1: BOOT SEQUENCE ══════ */}
        {act === 1 && (
          <motion.div key="act1" className="boot-terminal" {...fade}>
            {bootLines.slice(0, visibleLines).map((line, i) => (
              <motion.div
                key={i}
                className="boot-line"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3 }}
              >
                <span className="boot-prefix">{line.prefix}</span>
                <span className={line.type}>{line.text}</span>
              </motion.div>
            ))}
            {visibleLines <= bootLines.length && (
              <div className="boot-line" style={{ marginTop: 8 }}>
                <span className="cursor" />
              </div>
            )}
          </motion.div>
        )}

        {/* ══════ ACT 2: ERROR LOGS ══════ */}
        {act === 2 && (
          <motion.div key="act2" className="error-panel" {...fade}>
            <div className="panel-header">
              <div className="dot" />
              <span>friendship.sys — critical error dump</span>
              <span style={{ marginLeft: 'auto' }}>4 errors found</span>
            </div>

            {errorLogs.map((e, i) => (
              <motion.div
                key={i}
                className="error-entry"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.4, duration: 0.5 }}
              >
                <div className="err-code">{e.code}</div>
                <div>
                  <div className="err-msg">{e.msg}</div>
                  <div className="err-sub">{e.sub}</div>
                </div>
              </motion.div>
            ))}

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: errorLogs.length * 0.4 + 0.5 }}
              style={{ textAlign: 'right', marginTop: 32 }}
            >
              <button className="continue-btn" onClick={() => setAct(3)}>
                → Run Apology.exe
              </button>
            </motion.div>
          </motion.div>
        )}

        {/* ══════ ACT 3: BIG SORRY ══════ */}
        {act === 3 && (
          <motion.div key="act3" className="glitch-screen" {...fade}>
            <motion.p
              className="sorry-label"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              SYSTEM_OVERRIDE — apology.exe executing
            </motion.p>

            <motion.h1
              className="glitch-text"
              data-text="I AM SORRY"
              initial={{ scale: 0.7, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 80, damping: 12, delay: 0.6 }}
            >
              I AM SORRY
            </motion.h1>

            <motion.p
              className="sorry-sub"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2 }}
            >
              for real this time, bro.
            </motion.p>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2.2 }}
              style={{ marginTop: 36 }}
            >
              <button className="continue-btn" onClick={() => setAct(4)}>
                → Next: Patch Request
              </button>
            </motion.div>
          </motion.div>
        )}

        {/* ══════ ACT 4: SINCERE PATCH ══════ */}
        {act === 4 && (
          <motion.div key="act4" className="patch-container" {...fade}>
            <motion.p className="patch-tag" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
              PATCH_REQUEST / friendship.sys@latest
            </motion.p>

            <motion.h1
              className="patch-title"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              Bro,<br />do we good?
            </motion.h1>

            <motion.p
              className="patch-body"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
            >
              I passed on something I had no business passing on. <strong>Didn't verify it. Didn't think about the impact.</strong><br />
              — and that's on me, fully.<br /><br />
              This patch ships with: <strong>fact-check.enabled = true</strong>, gossip.exe <strong>uninstalled</strong>,<br />
              and a promise to be a better bro. <br /><br />
              Your call.
            </motion.p>

            <motion.div
              className="patch-buttons"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
            >
              <button className="btn-accept" onClick={handleAccept}>
                ✓ Apply Patch
              </button>

              <motion.button
                className="btn-deny"
                onMouseEnter={moveNoBtn}
                onTouchStart={e => { e.preventDefault(); moveNoBtn(); }}
                style={noPos.fixed ? {
                  position: 'fixed',
                  left: noPos.x,
                  top: noPos.y,
                  zIndex: 9999,
                } : {}}
              >
                ✕ Reject
              </motion.button>
            </motion.div>
          </motion.div>
        )}

        {/* ══════ ACT 5: SUCCESS ══════ */}
        {act === 5 && (
          <motion.div key="act5" className="success-screen" {...fade}>
            <motion.p
              className="success-code"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              STATUS: 200 OK — PATCH APPLIED SUCCESSFULLY
            </motion.p>

            <motion.h1
              className="success-title"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 80, delay: 0.4 }}
            >
              Respect, bro.
            </motion.h1>

            <motion.p
              className="success-msg"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9 }}
            >
              <strong>friendship.sys</strong> restored.<br />
              gossip.exe: permanently uninstalled.<br />
              verify_source(): <strong>set as default.</strong><br /><br />
              Won't happen again. Let's link up.
            </motion.p>

            <motion.p
              className="pulse-line"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.5 }}
            >
              ● UPTIME: ∞ — SIGNAL STRENGTH: FULL
            </motion.p>
          </motion.div>
        )}

      </AnimatePresence>
    </div>
  );
}
