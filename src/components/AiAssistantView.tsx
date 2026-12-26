import React, { useEffect, useRef, useState } from 'react';
import { buildFallbackAiReply } from '../data/demoData';
import type { Language } from '../types';
import { Icon } from './Icon';

interface ChatMessage {
  id: string;
  role: 'assistant' | 'user';
  mode?: string;
  lang: Language;
  text: string;
}

interface AiAssistantViewProps {
  onNotify: (title: string, message?: string, type?: 'success' | 'error') => void;
}

export const AiAssistantView: React.FC<AiAssistantViewProps> = ({ onNotify }) => {
  const [lang, setLang] = useState<Language>('en');
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'm1',
      role: 'assistant',
      mode: 'Gemini Live + Fallback',
      lang: 'en',
      text: `Welcome to KisanLink AI Assistant. I can help you draft professional crop descriptions, organize listing details, understand Pakistani mandi terms (Maund, F.A.Q., moisture grading), and learn general post-harvest storage hygiene in English or Urdu.\n\nGuardrail Notice: I do not invent live market prices or guarantee crop disease diagnoses.`,
    },
  ]);

  const endRef = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const handleLangSwitch = (nextLang: Language) => {
    setLang(nextLang);
    setMessages((prev) => [
      ...prev,
      {
        id: `sys_${Date.now()}`,
        role: 'assistant',
        mode: 'Bilingual Ready',
        lang: nextLang,
        text:
          nextLang === 'ur'
            ? 'زبان اردو میں تبدیل کر دی گئی ہے۔ اب آپ فصل کی تفصیل لکھنے، منڈی کی اصطلاحات سمجھنے یا کٹائی کے بعد ذخیرہ اندوزی کے اصولوں کے بارے میں سوال پوچھ سکتے ہیں۔'
            : 'Language switched to English. Ask me to draft a crop description, explain agricultural marketplace terms, or share general post-harvest storage practices.',
      },
    ]);
  };

  const quickPrompts =
    lang === 'ur'
      ? [
          'گندم کی فروخت کے لیے پیشہ ورانہ تفصیل لکھنے میں مدد کریں',
          'من (Maund) اور گریڈ A معیار کی اصطلاحات آسان اردو میں سمجھائیں',
          'کٹائی کے بعد چاول اور گندم کو محفوظ ذخیرہ کرنے کے بنیادی طریقے بتائیں',
          'فصل کی فہرست (Listing) کو منظم کرنے کی چیک لسٹ دیں',
        ]
      : [
          'Write a professional listing description for Basmati rice in Lahore',
          'Explain Pakistani agricultural marketplace terms like Maund and F.A.Q.',
          'How should I organize my crop listing details before publishing?',
          'Explain basic post-harvest storage practices for wheat and grains',
        ];

  const sendPrompt = async (customText?: string) => {
    const promptText = (customText ?? input).trim();
    if (!promptText || loading) return;
    setInput('');

    const userMsg: ChatMessage = {
      id: `u_${Date.now()}`,
      role: 'user',
      lang,
      text: promptText,
    };
    setMessages((prev) => [...prev, userMsg]);
    setLoading(true);

    try {
      const resp = await fetch('/api/ai-assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: promptText, lang }),
      });

      const data = await resp.json().catch(() => ({}));

      if (!resp.ok || !data?.reply) {
        throw new Error(data?.error || `HTTP ${resp.status}`);
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `a_${Date.now()}`,
          role: 'assistant',
          mode: 'Gemini Live',
          lang,
          text: data.reply,
        },
      ]);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Service unavailable';
      onNotify(
        'Gemini API Unavailable — Fallback Active',
        `Live AI returned (${errorMessage}). Showing sample offline guidance instead.`,
        'error'
      );
      const fallbackText = buildFallbackAiReply(promptText, lang);
      setMessages((prev) => [
        ...prev,
        {
          id: `a_${Date.now()}`,
          role: 'assistant',
          mode: 'Sample Fallback (API Unavailable)',
          lang,
          text: fallbackText,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 animate-fade-up">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emeraldRich">
            <Icon name="sparkles" className="w-3.5 h-3.5" />
            Powered by Gemini + Offline Demo Fallback
          </span>
          <h1 className="font-display font-extrabold text-3xl text-forest mt-1">
            KisanLink AI Agriculture Assistant
          </h1>
          <p className="text-sm text-charcoal/70 mt-1">
            Listing copywriter, mandi terminology guide, and post-harvest storage assistant in English &amp; اردو.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="inline-flex items-center p-1 rounded-xl bg-white/85 border border-forest/15">
            <button
              onClick={() => handleLangSwitch('en')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                lang === 'en' ? 'bg-forest text-limeElectric' : 'text-forest'
              }`}
            >
              English
            </button>
            <button
              onClick={() => handleLangSwitch('ur')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold font-urdu transition ${
                lang === 'ur' ? 'bg-forest text-limeElectric' : 'text-forest'
              }`}
            >
              اردو
            </button>
          </div>
        </div>
      </div>

      <div className="mb-5 rounded-2xl bg-forest text-cream px-4 py-3 flex items-start gap-3 text-xs">
        <Icon name="shield" className="w-4 h-4 text-limeElectric shrink-0 mt-0.5" />
        <p className="text-cream/90 leading-relaxed">
          <strong>Responsible AI Guardrails:</strong> This assistant does <strong>not</strong> invent live mandi market prices, guarantee crop disease diagnoses, or state unverified agricultural advice as fact. For live rates check local market committees, and for plant health consult certified Agriculture Extension officers.
        </p>
      </div>

      <div className="rounded-3xl bg-white/85 border border-forest/10 shadow-elevated overflow-hidden flex flex-col">
        <div className="p-4 bg-sageSoft/50 border-b border-forest/10">
          <p className="text-[11px] font-bold uppercase tracking-wider text-forest/70 mb-2">
            {lang === 'ur' ? 'فوری سوالات (Quick Prompts)' : 'Quick Guidance Prompts'}
          </p>
          <div className="flex flex-wrap gap-2">
            {quickPrompts.map((qp, idx) => (
              <button
                key={idx}
                onClick={() => sendPrompt(qp)}
                dir={lang === 'ur' ? 'rtl' : 'ltr'}
                className={`px-3 py-1.5 rounded-xl bg-white border border-forest/10 hover:border-emeraldRich text-xs font-medium text-forest transition ${
                  lang === 'ur' ? 'font-urdu' : ''
                }`}
              >
                {qp}
              </button>
            ))}
          </div>
        </div>

        <div className="p-5 space-y-4 h-[400px] overflow-y-auto bg-cream/40">
          {messages.map((m) => {
            const isUser = m.role === 'user';
            const isRtl = m.lang === 'ur';
            return (
              <div key={m.id} className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
                <div
                  dir={isRtl ? 'rtl' : 'ltr'}
                  className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-line ${
                    isRtl ? 'font-urdu text-right' : ''
                  } ${
                    isUser
                      ? 'bg-forest text-cream rounded-br-sm'
                      : 'bg-white border border-forest/10 text-charcoal rounded-bl-sm shadow-sm'
                  }`}
                >
                  {!isUser && m.mode && (
                    <div className="mb-1.5 flex items-center gap-1.5" dir="ltr">
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-sageSoft text-forest">
                        {m.mode}
                      </span>
                    </div>
                  )}
                  {m.text}
                </div>
              </div>
            );
          })}

          {loading && (
            <div className="flex justify-start">
              <div className="rounded-2xl bg-white border border-forest/10 px-4 py-3 text-xs text-charcoal/70 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emeraldRich animate-bounce" />
                <span>Preparing structured response...</span>
              </div>
            </div>
          )}
          <div ref={endRef} />
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            sendPrompt();
          }}
          className="p-4 bg-white border-t border-forest/10 flex gap-2.5"
        >
          <input
            type="text"
            dir={lang === 'ur' ? 'rtl' : 'ltr'}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={
              lang === 'ur'
                ? 'اپنا سوال اردو یا انگریزی میں لکھیں...'
                : 'Ask about crop descriptions, marketplace terms, or post-harvest storage...'
            }
            className={`flex-1 px-4 py-3 rounded-xl bg-cream border border-forest/15 text-sm focus:outline-none focus:ring-2 focus:ring-emeraldRich ${
              lang === 'ur' ? 'font-urdu' : ''
            }`}
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="px-5 py-3 rounded-xl bg-forest text-limeElectric font-bold text-sm hover:bg-emeraldRich disabled:opacity-50 transition inline-flex items-center gap-2"
          >
            <Icon name="send" className="w-4 h-4" />
            <span className="hidden sm:inline">Send</span>
          </button>
        </form>
      </div>
    </div>
  );
};
