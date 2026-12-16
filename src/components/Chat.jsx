import { useEffect, useRef, useState } from 'react';
import { assistant } from '../data/site';
import Icon from './Icon';

function answer(question) {
  const lower = question.toLowerCase();
  let match = null;
  let score = 0;
  assistant.topics.forEach((topic) => topic.triggers.forEach((trigger) => {
    if (lower.includes(trigger) && trigger.length > score) { match = topic.answer; score = trigger.length; }
  }));
  return match || assistant.fallback;
}

export default function Chat() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([{ from: 'bot', text: assistant.greeting }]);
  const log = useRef(null);

  useEffect(() => { if (log.current) log.current.scrollTop = log.current.scrollHeight; }, [messages, open]);
  useEffect(() => {
    if (!open) return undefined;
    const close = (event) => { if (event.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, [open]);

  const send = (value) => {
    const question = value.trim();
    if (!question) return;
    setMessages((current) => [...current, { from: 'user', text: question }, { from: 'bot', text: answer(question) }]);
    setInput('');
  };

  return (
    <div className="chat">
      {open && <div className="chat__panel" role="dialog" aria-label={assistant.title}>
        <div className="chat__header"><div><strong className="chat__title">{assistant.title}</strong><span className="chat__subtitle">{assistant.subtitle}</span></div><button type="button" className="chat__close" onClick={() => setOpen(false)} aria-label="Close assistant">×</button></div>
        <div className="chat__log" ref={log} aria-live="polite">{messages.map((message, index) => <p key={index} className={`chat__msg chat__msg--${message.from}`}>{message.text}</p>)}{messages.length === 1 && <div className="chat__suggestions">{assistant.suggestions.map((suggestion) => <button type="button" key={suggestion} onClick={() => send(suggestion)}>{suggestion}</button>)}</div>}</div>
        <form className="chat__form" onSubmit={(event) => { event.preventDefault(); send(input); }}><label htmlFor="chat-input" className="sr-only">Your question</label><input id="chat-input" type="text" value={input} onChange={(event) => setInput(event.target.value)} placeholder="Ask about our services…" autoComplete="off"/><button type="submit" className="btn btn--primary chat__send">Send</button></form>
        <a href="#contact" className="chat__contact" onClick={() => setOpen(false)}>Share your project with our team<Icon name="arrow-right" size={14}/></a>
      </div>}
      <button type="button" className={`chat__toggle${open ? ' chat__toggle--open' : ''}`} onClick={() => setOpen((value) => !value)} aria-expanded={open} aria-label={open ? 'Close assistant' : 'Open assistant'}>{open ? '×' : <><Icon name="chat" size={17}/> Ask GXF</>}</button>
    </div>
  );
}
