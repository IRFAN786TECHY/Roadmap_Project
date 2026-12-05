import React, { useState, useRef, useEffect } from 'react';
import { Bot, Send, X, MessageSquare, Sparkles } from 'lucide-react';
import { api } from '../api/client';

const QUICK_PROMPTS = [
  'How should I approach today’s topic?',
  'Give me a STAR HR answer template',
  'How do I write ATS resume bullets?',
  'Tips for coding & aptitude rounds',
];

export default function CareerBuddyWidget({ roadmap }) {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [sending, setSending] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content:
        'Hi! I am CareerBuddy, your placement mentor. Ask me anything about your roadmap, coding rounds, aptitude prep, resume bullets, or HR interviews.',
    },
  ]);

  const scrollRef = useRef(null);

  useEffect(() => {
    if (open && scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, open]);

  const currentDay = roadmap?.days?.find((d) => !d.is_completed) || roadmap?.days?.[0];

  const sendMessage = async (textToSend) => {
    const text = (textToSend ?? input).trim();
    if (!text || sending) return;

    const userMsg = { role: 'user', content: text };
    const nextMessages = [...messages, userMsg];
    setMessages(nextMessages);
    if (textToSend === undefined) setInput('');
    setSending(true);

    try {
      const res = await api.chatCareerBuddy({
        message: text,
        domain: roadmap?.domain || 'Software Engineer',
        skill_level: roadmap?.skill_level || 'Intermediate',
        current_day: currentDay?.day_number || null,
        current_topic: currentDay?.topic || null,
        history: nextMessages.slice(-6),
      });
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', content: res.reply || 'Stay focused on daily practice!' },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content:
            'CareerBuddy could not reach the server right now. Check that the backend is running on http://localhost:8000 and try again.',
        },
      ]);
    } finally {
      setSending(false);
    }
  };

  return (
    <>
      {/* Floating Launcher */}
      {!open && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open CareerBuddy chatbot"
          className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full border border-[#303030] bg-white px-4 py-3 text-xs font-bold text-black shadow-2xl transition-transform hover:scale-105 hover:bg-neutral-200"
        >
          <Bot className="h-4 w-4" />
          <span>CareerBuddy</span>
        </button>
      )}

      {/* Chat Drawer */}
      {open && (
        <div
          className="fixed bottom-5 right-5 z-50 flex h-[480px] w-[360px] max-w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-3xl border border-[#303030] bg-[#181818] shadow-2xl"
          role="dialog"
          aria-label="CareerBuddy Chatbot"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-[#303030] bg-[#111111] px-4 py-3.5">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-white text-black">
                <Bot className="h-4 w-4" />
              </div>
              <div>
                <div className="text-xs font-bold text-white flex items-center gap-1.5">
                  CareerBuddy
                  <span className="rounded bg-[#222222] border border-[#303030] px-1.5 py-0.5 text-[9px] font-medium text-neutral-300">
                    Mentor
                  </span>
                </div>
                <div className="text-[10px] text-neutral-400">
                  {roadmap?.domain ? `${roadmap.domain} Track` : 'Placement Assistant'}
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="rounded-lg p-1.5 text-neutral-400 hover:bg-[#222222] hover:text-white"
              aria-label="Close CareerBuddy"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Messages */}
          <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto p-4 bg-black/40">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] whitespace-pre-line rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed ${
                    m.role === 'user'
                      ? 'bg-white text-black font-medium'
                      : 'border border-[#303030] bg-[#111111] text-neutral-200'
                  }`}
                >
                  {m.content}
                </div>
              </div>
            ))}
            {sending && (
              <div className="flex justify-start">
                <div className="rounded-2xl border border-[#303030] bg-[#111111] px-3.5 py-2 text-xs text-neutral-400">
                  Thinking...
                </div>
              </div>
            )}
          </div>

          {/* Quick prompts */}
          <div className="flex gap-1.5 overflow-x-auto border-t border-[#303030] bg-[#141414] px-3 py-2">
            {QUICK_PROMPTS.map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => sendMessage(q)}
                className="shrink-0 rounded-full border border-[#303030] bg-[#181818] px-2.5 py-1 text-[10px] text-neutral-300 hover:border-white hover:text-white"
              >
                <Sparkles className="mr-1 inline h-2.5 w-2.5" />
                {q}
              </button>
            ))}
          </div>

          {/* Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage();
            }}
            className="flex items-center gap-2 border-t border-[#303030] bg-[#111111] p-3"
          >
            <MessageSquare className="h-4 w-4 shrink-0 text-neutral-500" />
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask CareerBuddy..."
              className="flex-1 bg-transparent text-xs text-white placeholder-neutral-500 outline-none"
            />
            <button
              type="submit"
              disabled={!input.trim() || sending}
              className="rounded-xl bg-white p-2 text-black hover:bg-neutral-200 disabled:opacity-40"
              aria-label="Send message"
            >
              <Send className="h-3.5 w-3.5" />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
