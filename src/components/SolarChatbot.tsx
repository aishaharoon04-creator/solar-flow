import { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Bot,
  Loader2,
  Send,
  Sparkles,
  User,
} from 'lucide-react';
import { sendChatbotMessage } from '../lib/solarApi';

interface ChatMessage {
  id: string;
  role: 'assistant' | 'user';
  content: string;
  isTyping?: boolean;
}

interface SolarChatbotProps {
  onBookRoofVisit: () => void;
  focusTrigger: number;
}

const WELCOME_MESSAGE =
  'Hi! Welcome to SolarFlow AI. I can help you understand solar panels, roof requirements, electricity consumption, solar systems, and more.';

const STARTER_PROMPTS = [
  'My roof is 25x20 ft, how many panels fit?',
  'How many panels do I need for 2 inverter ACs?',
  'Hybrid vs On-Grid for load shedding?',
];

export default function SolarChatbot({ onBookRoofVisit, focusTrigger }: SolarChatbotProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content: WELCOME_MESSAGE,
    },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [hasAiReply, setHasAiReply] = useState(false);
  const [typedText, setTypedText] = useState<Record<string, string>>({});

  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (focusTrigger > 0) {
      inputRef.current?.focus({ preventScroll: true });
    }
  }, [focusTrigger]);

  useEffect(() => {
    const el = scrollContainerRef.current;
    if (el) {
      el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' });
    }
  }, [messages, isLoading, typedText]);

  const animateReply = (msgId: string, fullText: string) => {
    let index = 0;
    const step = Math.max(2, Math.ceil(fullText.length / 45));
    const timer = window.setInterval(() => {
      index += step;
      if (index >= fullText.length) {
        setTypedText((prev) => ({ ...prev, [msgId]: fullText }));
        setMessages((prev) =>
          prev.map((m) => (m.id === msgId ? { ...m, isTyping: false } : m))
        );
        window.clearInterval(timer);
      } else {
        setTypedText((prev) => ({ ...prev, [msgId]: fullText.slice(0, index) }));
      }
    }, 18);
  };

  const handleSend = async (overrideMessage?: string) => {
    const text = (overrideMessage ?? input).trim();
    if (!text || isLoading) return;

    setErrorMsg(null);
    if (!overrideMessage) {
      setInput('');
    }

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: text,
    };

    setMessages((prev) => [...prev, userMsg]);
    setIsLoading(true);

    try {
      const response = await sendChatbotMessage(text);
      const replyId = `ai-${Date.now()}`;
      const aiMsg: ChatMessage = {
        id: replyId,
        role: 'assistant',
        content: response.reply,
        isTyping: true,
      };
      setMessages((prev) => [...prev, aiMsg]);
      setHasAiReply(true);
      animateReply(replyId, response.reply);
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : 'Unable to connect to the SolarFlow AI Assistant right now.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="assistant" className="py-16 lg:py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Editorial Column */}
          <div className="lg:col-span-5">
            <p className="text-xs sm:text-sm font-semibold tracking-[0.12em] text-[#355C78]">
              AI Solar Guidance
            </p>
            <h2 className="mt-3 font-display font-bold text-3xl sm:text-4xl lg:text-[42px] leading-[1.12] tracking-tight text-[#182C38] [text-wrap:balance]">
              Ask Anything About Solar.
            </h2>
            <p className="mt-4 text-base text-[#586770] leading-relaxed">
              Explore panel sizing for your roof, inverter AC loads, hybrid battery backup, or net-metering guidance in seconds through our live SolarFlow intelligence engine.
            </p>

            {/* Starter Prompts */}
            <div className="mt-8">
              <p className="text-xs font-semibold tracking-wide text-[#355C78] mb-3">
                Popular questions to start
              </p>
              <div className="flex flex-col gap-2.5">
                {STARTER_PROMPTS.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    disabled={isLoading}
                    onClick={() => handleSend(prompt)}
                    className="group text-left px-4 py-3.5 rounded-2xl bg-[#FFFFFF] border border-[#182C38]/10 hover:border-[#355C78]/40 hover:bg-[#B9D9F2]/20 transition-all duration-200 flex items-center justify-between gap-3 disabled:opacity-50 cursor-pointer"
                  >
                    <span className="text-sm font-medium text-[#182C38]">{prompt}</span>
                    <ArrowRight
                      className="w-4 h-4 text-[#355C78] shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Live Chat Window */}
          <div className="lg:col-span-7">
            <div className="rounded-[28px] bg-[#FFFFFF] border border-[#182C38]/10 shadow-[0_24px_56px_-22px_rgba(24,44,56,0.16)] overflow-hidden">
              {/* Chat Header */}
              <div className="px-6 py-4 bg-gradient-to-r from-[#182C38] to-[#355C78] text-[#FFFFFF] flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#E9B65C]/20 border border-[#F6C477]/45 flex items-center justify-center">
                    <Sparkles className="w-5 h-5 text-[#F6C477]" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-display font-semibold text-base text-[#FFFFFF]">
                      SolarFlow AI Assistant
                    </h3>
                    <p className="text-xs text-[#B9D9F2]">
                      AI Assistant Online · Live Solar Advisory
                    </p>
                  </div>
                </div>
              </div>

              {/* Conversation History */}
              <div
                ref={scrollContainerRef}
                aria-live="polite"
                className="p-5 sm:p-6 h-[380px] sm:h-[420px] overflow-y-auto space-y-4 bg-[#F5F3EB]/65"
              >
                {messages.map((msg) => {
                  const isUser = msg.role === 'user';
                  const displayedContent =
                    msg.isTyping && typedText[msg.id] !== undefined
                      ? typedText[msg.id]
                      : msg.content;

                  return (
                    <div
                      key={msg.id}
                      className={`flex items-start gap-3 ${isUser ? 'justify-end' : 'justify-start'}`}
                    >
                      {!isUser && (
                        <div className="w-8 h-8 rounded-xl bg-[#355C78] text-[#F6C477] flex items-center justify-center shrink-0 mt-0.5">
                          <Bot className="w-4 h-4" aria-hidden="true" />
                        </div>
                      )}

                      <div
                        className={`max-w-[82%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap ${
                          isUser
                            ? 'bg-[#355C78] text-[#FFFFFF] rounded-tr-sm shadow-sm'
                            : 'bg-[#FFFFFF] text-[#182C38] border border-[#182C38]/8 rounded-tl-sm shadow-sm'
                        }`}
                      >
                        {displayedContent}
                      </div>

                      {isUser && (
                        <div className="w-8 h-8 rounded-xl bg-[#E9B65C] text-[#182C38] flex items-center justify-center shrink-0 mt-0.5">
                          <User className="w-4 h-4" aria-hidden="true" />
                        </div>
                      )}
                    </div>
                  );
                })}

                {isLoading && (
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-xl bg-[#355C78] text-[#F6C477] flex items-center justify-center shrink-0">
                      <Bot className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <div className="bg-[#FFFFFF] border border-[#182C38]/8 rounded-2xl rounded-tl-sm px-4 py-3 flex items-center gap-2.5 text-sm text-[#586770] shadow-sm">
                      <Loader2 className="w-4 h-4 animate-spin text-[#355C78]" aria-hidden="true" />
                      <span>Analyzing your solar question…</span>
                    </div>
                  </div>
                )}

                {errorMsg && (
                  <div
                    role="alert"
                    className="rounded-2xl bg-[#FFFFFF] border border-[#355C78]/25 p-4 flex items-start gap-3 text-sm text-[#182C38]"
                  >
                    <AlertCircle className="w-5 h-5 text-[#355C78] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-[#182C38]">Connection issue</p>
                      <p className="text-[#586770] mt-0.5">{errorMsg}</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Post-Response Engineer CTA Banner */}
              {hasAiReply && (
                <div className="px-5 sm:px-6 py-3.5 bg-[#B9D9F2]/35 border-t border-[#355C78]/12 flex flex-wrap items-center justify-between gap-3">
                  <span className="text-sm font-medium text-[#182C38]">
                    Need a professional assessment?
                  </span>
                  <button
                    type="button"
                    onClick={onBookRoofVisit}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold clay-button-gold transition-all cursor-pointer whitespace-nowrap"
                  >
                    <span>Book Engineer Roof Visit</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              )}

              {/* Input Form */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSend();
                }}
                className="p-4 sm:p-5 bg-[#FFFFFF] border-t border-[#182C38]/8 flex items-center gap-3"
              >
                <label htmlFor="solar-chat-input" className="sr-only">
                  Ask a solar question
                </label>
                <input
                  id="solar-chat-input"
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about panels, roof area, AC load, or hybrid systems…"
                  disabled={isLoading}
                  className="flex-1 min-w-0 px-4 py-3 rounded-xl bg-[#F5F3EB] border border-[#182C38]/12 text-sm text-[#182C38] placeholder:text-[#73818A] focus:outline-none focus:border-[#355C78] focus:ring-2 focus:ring-[#B9D9F2]/70 transition-all"
                />
                <button
                  type="submit"
                  disabled={isLoading || input.trim().length === 0}
                  aria-label="Send message"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold clay-button-deep disabled:opacity-45 disabled:cursor-not-allowed transition-all shrink-0 cursor-pointer"
                >
                  <span className="hidden sm:inline">Send</span>
                  <Send className="w-4 h-4" aria-hidden="true" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
