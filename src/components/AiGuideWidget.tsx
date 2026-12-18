import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Bot, Info, Send, Sparkles, X } from 'lucide-react';
import { BRAND_CONTACT } from '../data/treatments';
import type { LanguageCode } from '../data/translations';
import { AI_GUIDE_SUGGESTED_QUESTIONS, answerTravelFaq } from '../utils/aiGuide';

interface AiGuideMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  source?: 'gemini' | 'faq';
}

interface AiGuideWidgetProps {
  isOpen: boolean;
  onClose: () => void;
  language: LanguageCode;
}

function renderMessageText(text: string) {
  const lines = text.split('\n');
  return (
    <div className="space-y-1.5">
      {lines.map((line, lineIdx) => {
        const trimmed = line.trim();
        if (!trimmed) return null;
        const isBullet = /^[-*•]\s+/.test(trimmed);
        const content = isBullet ? trimmed.replace(/^[-*•]\s+/, '') : trimmed;
        const parts = content.split(/(\*\*[^*]+\*\*)/g);
        const nodes = parts.map((part, partIdx) =>
          part.startsWith('**') && part.endsWith('**') && part.length > 4 ? (
            <strong key={partIdx} className="font-semibold text-slate-900">
              {part.slice(2, -2)}
            </strong>
          ) : (
            <span key={partIdx}>{part}</span>
          )
        );
        return isBullet ? (
          <p key={lineIdx} className="flex gap-2">
            <span className="mt-0.5 text-[#0F766E]" aria-hidden="true">
              •
            </span>
            <span className="flex-1">{nodes}</span>
          </p>
        ) : (
          <p key={lineIdx}>{nodes}</p>
        );
      })}
    </div>
  );
}

export function AiGuideWidget({ isOpen, onClose, language }: AiGuideWidgetProps) {
  const [messages, setMessages] = useState<AiGuideMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      text: `Hello! Ask me general questions about Indian e-Medical Visas, which medical reports to send, typical stay durations, or airport & translator support across our 5 hospital hubs.`,
      source: 'faq',
    },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading, isOpen]);

  if (!isOpen) {
    return null;
  }

  const submitQuestion = async (rawQuestion: string) => {
    const trimmed = rawQuestion.trim();
    if (!trimmed || isLoading) return;

    setErrorMessage('');
    const userMsg: AiGuideMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/ai-guide', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: trimmed, language }),
      });

      const payload = (await response.json().catch(() => ({}))) as {
        answer?: string;
        code?: string;
        error?: string;
      };

      if (response.ok && payload.answer) {
        setMessages((prev) => [
          ...prev,
          {
            id: `assistant-${Date.now()}`,
            role: 'assistant',
            text: payload.answer!,
            source: 'gemini',
          },
        ]);
        return;
      }

      // Fall back to Travel FAQ Guide only when server Gemini key isn't configured or static-only mode
      if (
        (response.status === 503 && payload.code === 'AI_NOT_CONFIGURED') ||
        response.status === 404
      ) {
        const faqAnswer = answerTravelFaq(trimmed, language);
        setMessages((prev) => [
          ...prev,
          {
            id: `assistant-${Date.now()}`,
            role: 'assistant',
            text: faqAnswer,
            source: 'faq',
          },
        ]);
        return;
      }

      setErrorMessage(
        payload.error || 'Unable to reach the AI Guide right now. Please try again or chat on WhatsApp.'
      );
    } catch {
      // Static deployment or offline mode fallback
      const faqAnswer = answerTravelFaq(trimmed, language);
      setMessages((prev) => [
        ...prev,
        {
          id: `assistant-${Date.now()}`,
          role: 'assistant',
          text: faqAnswer,
          source: 'faq',
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleFormSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    void submitQuestion(input);
  };

  return (
    <section
      role="dialog"
      aria-modal="false"
      aria-labelledby="ai-guide-title"
      className="fixed inset-x-3 bottom-3 z-50 flex max-h-[82vh] flex-col overflow-hidden rounded-xl border border-slate-300 bg-white shadow-2xl sm:inset-x-auto sm:right-4 sm:bottom-4 sm:w-[400px] rtl:sm:right-auto rtl:sm:left-4"
    >
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-200 bg-[#0F766E] px-4 py-3 text-white">
        <div className="flex items-center gap-2.5">
          <Bot className="h-5 w-5 shrink-0" aria-hidden="true" />
          <div>
            <h2 id="ai-guide-title" className="text-sm font-bold leading-tight">
              MedBridge AI Guide
            </h2>
            <p className="text-[11px] text-white/85">Medical Visa &amp; Travel Assistant</p>
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close MedBridge AI Guide"
          className="inline-flex items-center justify-center rounded-lg p-1.5 text-white/90 hover:bg-white/15 hover:text-white min-h-[36px] min-w-[36px]"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Required Non-Medical Disclaimer */}
      <div className="flex items-start gap-2 border-b border-slate-200 bg-slate-50 px-4 py-2.5 text-[11px] leading-snug text-slate-600">
        <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0F766E]" aria-hidden="true" />
        <span>
          Provides general travel &amp; process info only — not medical diagnosis or clinical
          advice.
        </span>
      </div>

      {/* Messages */}
      <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto p-4 text-sm">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
          >
            <div
              className={`max-w-[88%] rounded-xl px-3.5 py-2.5 leading-relaxed ${
                msg.role === 'user'
                  ? 'bg-[#0F766E] text-white'
                  : 'border border-slate-200 bg-[#F8FAFC] text-slate-800'
              }`}
            >
              {msg.role === 'assistant' ? (
                renderMessageText(msg.text)
              ) : (
                <p className="whitespace-pre-line">{msg.text}</p>
              )}
              {msg.role === 'assistant' && msg.source === 'faq' && msg.id !== 'welcome' && (
                <p className="mt-1.5 flex items-center gap-1 text-[10px] font-medium text-slate-500">
                  <Sparkles className="h-3 w-3 text-[#0F766E]" aria-hidden="true" />
                  <span>Travel FAQ Mode · Live coordinator: {BRAND_CONTACT.phoneDisplay}</span>
                </p>
              )}
            </div>
          </div>
        ))}

        {isLoading && (
          <div className="flex items-start">
            <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5 text-xs text-slate-500">
              Checking travel guidelines...
            </div>
          </div>
        )}

        {errorMessage && (
          <div
            role="alert"
            className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-700"
          >
            {errorMessage}
          </div>
        )}

        {/* Quick prompts */}
        {messages.length <= 2 && (
          <div className="space-y-1.5 pt-1">
            <p className="text-[11px] font-semibold text-slate-500">Common questions:</p>
            <div className="flex flex-col gap-1.5">
              {AI_GUIDE_SUGGESTED_QUESTIONS.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => void submitQuestion(q)}
                  disabled={isLoading}
                  className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-left text-xs font-medium text-slate-700 hover:border-[#0F766E] hover:text-[#0F766E] transition-colors"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Input */}
      <form
        onSubmit={handleFormSubmit}
        className="flex items-center gap-2 border-t border-slate-200 bg-white p-3"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask about medical visa, reports, or stay..."
          aria-label="Ask MedBridge AI Guide"
          className="flex-1 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0F766E] focus:outline-none focus:ring-2 focus:ring-[#0F766E]/20 min-h-[42px]"
        />
        <button
          type="submit"
          disabled={isLoading || !input.trim()}
          aria-label="Send question"
          className="inline-flex items-center justify-center rounded-lg bg-[#0F766E] px-3.5 py-2 text-white hover:bg-[#0D645E] disabled:cursor-not-allowed disabled:opacity-50 min-h-[42px] min-w-[42px]"
        >
          <Send className="h-4 w-4" aria-hidden="true" />
        </button>
      </form>
    </section>
  );
}
