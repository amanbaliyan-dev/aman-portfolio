import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Calendar, MessageCircle, Sparkles, Star, Send } from 'lucide-react';
import AnimatedBackground from '../ui/AnimatedBackground';
import MagneticButton from '../ui/MagneticButton';
import { SITE, waLink } from '../../lib/config';

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.7, delay: 0.1 * i, ease: [0.22, 1, 0.36, 1] },
  }),
};

const SUGGESTIONS = [
  "Can you build an ATS Resume Analyzer?",
  "How to optimize SEO & Core Web Vitals?",
  "Can you integrate custom AI chatbots?",
  "How can we book a discovery call?",
];

const AI_KNOWLEDGE = {
  resume: "Absolutely! Aman specializes in building AI-powered resume analyzers. He integrates LLMs (like GPT-4o or Gemini 1.5 Pro) to extract details from PDF resumes, compare them against target job descriptions, calculate semantic matching scores, identify missing keywords, and suggest layout improvements. It's a great tool to pass ATS filters!",
  ats: "Absolutely! Aman specializes in building AI-powered resume analyzers. He integrates LLMs (like GPT-4o or Gemini 1.5 Pro) to extract details from PDF resumes, compare them against target job descriptions, calculate semantic matching scores, identify missing keywords, and suggest layout improvements. It's a great tool to pass ATS filters!",
  seo: "For SEO and web performance, Aman focuses on hitting a 95+ score on Core Web Vitals. By using Static Site Generation (SSG) or Server-Side Rendering (SSR) via Next.js, optimizing media into modern WebP/SVG formats, applying asynchronous script loading, and adding structured JSON-LD schemas, he ensures perfect indexability and super-fast response times.",
  vitals: "For SEO and web performance, Aman focuses on hitting a 95+ score on Core Web Vitals. By using Static Site Generation (SSG) or Server-Side Rendering (SSR) via Next.js, optimizing media into modern WebP/SVG formats, applying asynchronous script loading, and adding structured JSON-LD schemas, he ensures perfect indexability and super-fast response times.",
  performance: "For SEO and web performance, Aman focuses on hitting a 95+ score on Core Web Vitals. By using Static Site Generation (SSG) or Server-Side Rendering (SSR) via Next.js, optimizing media into modern WebP/SVG formats, applying asynchronous script loading, and adding structured JSON-LD schemas, he ensures perfect indexability and super-fast response times.",
  chatbot: "Yes! Aman builds custom AI chatbots and agentic automations using Retrieval-Augmented Generation (RAG). He stores catalog data or documents in vector databases (like Pinecone or Supabase) and creates context-rich chat interfaces utilizing Gemini or OpenAI API integrations to automate customer support and boost lead generation.",
  chatbots: "Yes! Aman builds custom AI chatbots and agentic automations using Retrieval-Augmented Generation (RAG). He stores catalog data or documents in vector databases (like Pinecone or Supabase) and creates context-rich chat interfaces utilizing Gemini or OpenAI API integrations to automate customer support and boost lead generation.",
  rag: "Yes! Aman builds custom AI chatbots and agentic automations using Retrieval-Augmented Generation (RAG). He stores catalog data or documents in vector databases (like Pinecone or Supabase) and creates context-rich chat interfaces utilizing Gemini or OpenAI API integrations to automate customer support and boost lead generation.",
  book: "You can book a 30-minute discovery call directly on his Calendly page! Click the 'Book a Discovery Call' button in the Hero section, or navigate to the contact form at the bottom of the page to submit a project inquiry.",
  discovery: "You can book a 30-minute discovery call directly on his Calendly page! Click the 'Book a Discovery Call' button in the Hero section, or navigate to the contact form at the bottom of the page to submit a project inquiry.",
  call: "You can book a 30-minute discovery call directly on his Calendly page! Click the 'Book a Discovery Call' button in the Hero section, or navigate to the contact form at the bottom of the page to submit a project inquiry.",
  experience: "Aman is a Delhi-based Full-Stack AI Developer with over 5 years of experience. He has completed 40+ projects ranging from complex SaaS web applications and data dashboards to modern AI-driven automations. His preferred tech stack is Next.js, React, Node.js, TailwindCSS, and PostgreSQL/MongoDB.",
  skills: "Aman is highly skilled in React.js, Next.js, Node.js, Express, TailwindCSS, PostgreSQL, MongoDB, OpenAI API, Gemini API, Pinecone, and AWS. He designs systems with a focus on premium animations, responsive UI, scalability, and robust API endpoints.",
  contact: "To start a project, you can reach out in three ways: book a 30-min discovery call via Calendly, send a direct message on WhatsApp (click the 'Chat on WhatsApp' button or floating widget), or fill out the contact form below!"
};

const DEFAULT_ANSWER = "That sounds like a fantastic project! Aman is a Full-Stack AI Developer who specializes in crafting custom web applications, integrating advanced LLM features, and scaling digital systems. To get in-depth details about this project idea, let's chat directly on WhatsApp or book a discovery call using the contact links below! 🚀";

export default function Hero() {
  const [messages, setMessages] = useState([
    { id: 1, side: 'ai', text: "Hi! I'm Aman's AI assistant. Ask me anything about his full-stack skills, custom AI solutions, SEO strategies, or how he can build your next product! 🚀" }
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [isStreaming, setIsStreaming] = useState(false);
  const [streamingText, setStreamingText] = useState("");
  
  const chatEndRef = useRef(null);
  const streamIntervalRef = useRef(null);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping, isStreaming, streamingText]);

  useEffect(() => {
    return () => {
      if (streamIntervalRef.current) {
        clearInterval(streamIntervalRef.current);
      }
    };
  }, []);

  const handleSend = (textToSend) => {
    if (!textToSend.trim() || isTyping || isStreaming) return;

    // 1. Add user message
    setMessages((prev) => [...prev, { id: Date.now(), side: 'user', text: textToSend }]);
    setInputValue("");
    setIsTyping(true);

    // 2. Select Response
    const lowerText = textToSend.toLowerCase();
    let selectedAnswer = DEFAULT_ANSWER;
    for (const [key, value] of Object.entries(AI_KNOWLEDGE)) {
      if (lowerText.includes(key)) {
        selectedAnswer = value;
        break;
      }
    }

    // 3. Simulate processing time
    setTimeout(() => {
      setIsTyping(false);
      setIsStreaming(true);

      const words = selectedAnswer.split(" ");
      let currentStr = "";
      let wordIndex = 0;

      if (streamIntervalRef.current) {
        clearInterval(streamIntervalRef.current);
      }

      streamIntervalRef.current = setInterval(() => {
        if (wordIndex < words.length) {
          currentStr += (wordIndex === 0 ? "" : " ") + words[wordIndex];
          setStreamingText(currentStr);
          wordIndex++;
        } else {
          clearInterval(streamIntervalRef.current);
          setMessages((prev) => [...prev, { id: Date.now(), side: 'ai', text: selectedAnswer }]);
          setStreamingText("");
          setIsStreaming(false);
        }
      }, 40);
    }, 1000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    handleSend(inputValue);
  };

  return (
    <section id="top" className="relative isolate min-h-[100svh] pt-32 pb-20 sm:pt-36">
      <AnimatedBackground />

      <div className="container-x relative">
        <div className="mx-auto max-w-4xl text-center">
          <motion.div variants={fadeUp} initial="hidden" animate="show" custom={0} className="flex justify-center">
            <span className="eyebrow">
              <Sparkles size={12} /> AI-Powered Development · Delhi, India
            </span>
          </motion.div>

          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={1}
            className="mt-6 text-balance text-4xl sm:text-6xl lg:text-7xl font-bold leading-[1.05] tracking-tight"
          >
            Building{' '}
            <span className="gradient-text">AI-Powered Digital Experiences</span>{' '}
            <span className="block sm:inline">That Drive Growth.</span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={2}
            className="mx-auto mt-6 max-w-2xl text-balance text-base sm:text-lg text-zinc-600 dark:text-zinc-300"
          >
            I help startups, businesses, and brands build scalable web applications,
            AI-powered solutions, and conversion-focused digital experiences.
          </motion.p>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={3}
            className="mt-9 flex flex-wrap items-center justify-center gap-3"
          >
            <MagneticButton href={SITE.calendlyUrl} target="_blank" rel="noreferrer" className="btn-primary">
              <Calendar size={16} /> Book a Discovery Call
            </MagneticButton>
            <MagneticButton href={waLink()} target="_blank" rel="noreferrer" className="btn-whatsapp">
              <MessageCircle size={16} /> Chat on WhatsApp
            </MagneticButton>
            <MagneticButton href="#work" className="btn-ghost">
              View My Work <ArrowRight size={16} />
            </MagneticButton>
          </motion.div>

          {/* Trust strip */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={4}
            className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm text-zinc-500 dark:text-zinc-400"
          >
            <div className="flex items-center gap-2">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inset-0 animate-ping rounded-full bg-emerald-500/70"/>
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500"/>
              </span>
              {SITE.availability}
            </div>
            <div className="hidden sm:flex items-center gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={14} className="fill-amber-400 text-amber-400"/>
              ))}
              <span className="ml-1">Trusted across 5+ industries</span>
            </div>
            <div className="hidden md:block">{SITE.yearsExperience} years · Enterprise & startup</div>
          </motion.div>
        </div>

        {/* Floating "AI workspace" card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto mt-16 max-w-5xl"
        >
          <div className="glass-card ring-spot overflow-hidden rounded-3xl">
            {/* Window chrome */}
            <div className="flex items-center justify-between border-b border-zinc-200/60 dark:border-white/10 px-4 py-3">
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-rose-400/80" />
                <span className="h-3 w-3 rounded-full bg-amber-400/80" />
                <span className="h-3 w-3 rounded-full bg-emerald-400/80" />
              </div>
              <div className="font-mono text-xs text-zinc-500 dark:text-zinc-400">aman.dev — AI workspace</div>
              <div className="text-xs text-zinc-400">⌘K</div>
            </div>

            <div className="grid gap-4 p-5 md:grid-cols-3">
              {/* Chat */}
              <div className="md:col-span-2 rounded-2xl border border-zinc-200/60 dark:border-white/10 p-4 flex flex-col justify-between h-[380px]">
                <div className="text-xs text-zinc-500 dark:text-zinc-400 pb-2 border-b border-zinc-200/60 dark:border-white/10 shrink-0">
                  AI Assistant
                </div>

                {/* Messages list */}
                <div className="flex-1 overflow-y-auto my-3 space-y-3 pr-1 text-sm scrollbar-thin">
                  {messages.map((m) => (
                    <Bubble key={m.id} side={m.side}>
                      {m.text}
                    </Bubble>
                  ))}
                  {isTyping && (
                    <Bubble side="ai" typing />
                  )}
                  {isStreaming && (
                    <Bubble side="ai">
                      {streamingText}
                    </Bubble>
                  )}
                  <div ref={chatEndRef} />
                </div>

                {/* Suggestions and Input */}
                <div className="shrink-0 pt-2 border-t border-zinc-200/60 dark:border-white/10">
                  {/* Suggestions */}
                  {!isTyping && !isStreaming && (
                    <div className="flex flex-wrap gap-1.5 mb-2.5 max-h-[80px] overflow-y-auto scrollbar-none">
                      {SUGGESTIONS.map((s, idx) => (
                        <button
                          key={idx}
                          disabled={isTyping || isStreaming}
                          onClick={() => handleSend(s)}
                          className="rounded-full border border-zinc-200/80 dark:border-white/10 bg-white/40 dark:bg-white/[0.03] px-2.5 py-1 text-left text-[10px] font-medium text-zinc-600 dark:text-zinc-300 hover:border-brand-500/40 hover:bg-brand-500/5 dark:hover:bg-brand-500/10 transition-colors cursor-pointer"
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  )}

                  {/* Input form */}
                  <form onSubmit={handleSubmit} className="flex gap-2 items-center">
                    <input
                      type="text"
                      value={inputValue}
                      onChange={(e) => setInputValue(e.target.value)}
                      placeholder={isTyping || isStreaming ? "Awaiting response..." : "Ask Aman's AI..."}
                      disabled={isTyping || isStreaming}
                      className="flex-1 rounded-xl border border-zinc-200/80 dark:border-white/10 bg-white/40 dark:bg-white/[0.03] px-3.5 py-2 text-xs text-zinc-800 dark:text-zinc-100 placeholder-zinc-400 focus:outline-none focus:border-brand-500/50 focus:ring-1 focus:ring-brand-500/30 disabled:opacity-60"
                    />
                    <button
                      type="submit"
                      disabled={isTyping || isStreaming || !inputValue.trim()}
                      className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-brand-500 to-accent-500 text-white shadow-glow hover:brightness-105 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <Send size={12} />
                    </button>
                  </form>
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-3 md:grid-cols-1">
                <Stat label="Years" value="5+" />
                <Stat label="Projects" value="40+" />
                <Stat label="Industries" value="5+" />
                <Stat label="Avg. CWV" value="95+" />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Bubble({ side, children, typing }) {
  const isUser = side === 'user';
  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div
        className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed ${
          isUser
            ? 'bg-gradient-to-br from-brand-500 to-accent-500 text-white'
            : 'bg-zinc-100/80 dark:bg-white/5 text-zinc-800 dark:text-zinc-100 border border-zinc-200/40 dark:border-white/5'
        }`}
      >
        {children}
        {typing && (
          <span className="ml-1 inline-flex gap-1 align-middle">
            <Dot delay={0} /><Dot delay={0.15} /><Dot delay={0.3} />
          </span>
        )}
      </div>
    </div>
  );
}

function Dot({ delay = 0 }) {
  return (
    <motion.span
      className="h-1.5 w-1.5 rounded-full bg-current opacity-60"
      animate={{ opacity: [0.2, 1, 0.2], y: [0, -2, 0] }}
      transition={{ duration: 1, repeat: Infinity, delay }}
    />
  );
}

function Stat({ label, value }) {
  return (
    <div className="rounded-xl border border-zinc-200/60 dark:border-white/10 px-4 py-3 flex flex-col justify-center">
      <div className="text-2xl font-display font-bold gradient-text">{value}</div>
      <div className="text-xs uppercase tracking-wider text-zinc-500 dark:text-zinc-400">{label}</div>
    </div>
  );
}
