import { useEffect, useRef, useState } from 'react';
import { faq, profile } from '../data/portfolio.js';

const FALLBACK = `I don't have that information in Saradha's portfolio yet. You can contact her directly at ${profile.email} or through the Contact section.`;

function answerFor(text) {
  const t = text.toLowerCase();
  let best = null; let score = 0;
  faq.forEach((item) => {
    const s = item.keys.filter((k) => t.includes(k)).length;
    if (s > score) { score = s; best = item; }
  });
  return score > 0 ? best.a : FALLBACK;
}

export default function FaqAssistant() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([{ from: 'bot', text: "Hi! I'm Saradha's portfolio assistant. Ask me about her skills, projects, internships or achievements." }]);
  const [input, setInput] = useState('');
  const logRef = useRef(null);

  useEffect(() => { if (logRef.current) logRef.current.scrollTop = logRef.current.scrollHeight; }, [messages, open]);
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  const ask = (text) => {
    const q = text.trim();
    if (!q) return;
    setMessages((m) => [...m, { from: 'user', text: q }, { from: 'bot', text: answerFor(q) }]);
    setInput('');
  };

  return (
    <div className="faq-wrap">
      {open && (
        <div className="faq-panel" role="dialog" aria-label="Ask Saradha's Portfolio">
          <div className="faq-head">
            <strong>Ask Saradha&apos;s Portfolio</strong>
            <button className="modal-close faq-close" aria-label="Close assistant" onClick={() => setOpen(false)}>×</button>
          </div>
          <div className="faq-log" ref={logRef} aria-live="polite">
            {messages.map((m, i) => <p key={i} className={`faq-msg faq-${m.from}`}>{m.text}</p>)}
          </div>
          <div className="faq-suggestions">
            {faq.slice(0, 7).map((f) => <button key={f.q} onClick={() => ask(f.q)}>{f.q}</button>)}
          </div>
          <form className="faq-form" onSubmit={(e) => { e.preventDefault(); ask(input); }}>
            <label className="sr-only" htmlFor="faq-input">Ask a question</label>
            <input id="faq-input" value={input} onChange={(e) => setInput(e.target.value)} placeholder="Ask about skills, projects…" />
            <button className="btn btn-primary btn-small" type="submit">Ask</button>
          </form>
        </div>
      )}
      <button className="faq-toggle" aria-expanded={open} onClick={() => setOpen(!open)}>
        {open ? 'Close assistant' : "Ask Saradha's Portfolio"}
      </button>
    </div>
  );
}
