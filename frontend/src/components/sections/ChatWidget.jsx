import { useState, useRef, useEffect, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { useI18n } from "../../i18n";
import { useChatWidget } from "../../context/ChatWidgetContext";
import { sendChatMessage } from "../../services/ragApi";
import { chatFaq, matchQuestion, normalize } from "../../data/chatFaq";
import "./ChatWidget.css";

function ChatIcon() {
  return (
    <svg viewBox="0 0 24 24" width="26" height="26" fill="none" aria-hidden="true">
      <path
        d="M4 12c0-4.42 3.58-8 8-8s8 3.58 8 8-3.58 8-8 8c-1.1 0-2.15-.22-3.1-.63L4 20l1.02-4.6C4.37 14.24 4 13.15 4 12Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="8.5" cy="12" r="1" fill="currentColor" />
      <circle cx="12" cy="12" r="1" fill="currentColor" />
      <circle cx="15.5" cy="12" r="1" fill="currentColor" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden="true">
      <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

// El asistente avanzado (RAG) solo se usa si hay un backend configurado.
const HAS_RAG = Boolean(import.meta.env.VITE_RAG_API_URL);
const TYPING_DELAY = 450;
const GREETING = /^(hola|holi|hi|hello|hey|buenas|buenos dias|buenas tardes|buenas noches|good morning|good afternoon)\b/;
const THANKS = /\b(gracias|thanks|thank you|thx)\b/;

function RestartIcon() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" aria-hidden="true">
      <path d="M4 12a8 8 0 1 0 2.34-5.66M4 4v4h4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function ChatWidget() {
  const { t, lang } = useI18n();
  const { open, setOpen } = useChatWidget();
  const navigate = useNavigate();
  const faq = useMemo(() => chatFaq[lang] || chatFaq.es, [lang]);

  const welcome = () => [{ role: "assistant", content: t.aiChat.welcomeMessage, next: faq.start }];
  const [messages, setMessages] = useState(welcome);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const scrollRef = useRef(null);
  const timerRef = useRef(null);

  const restart = () => {
    clearTimeout(timerRef.current);
    setLoading(false);
    setError(null);
    setMessages(welcome());
  };

  // Si cambia el idioma, reiniciamos la conversación en el idioma nuevo.
  useEffect(() => {
    restart();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang]);

  useEffect(() => () => clearTimeout(timerRef.current), []);

  // En pantallas angostas el botón flotante tapaba los botones del overview:
  // solo mientras pasan por debajo de él, el botón del chat se esconde.
  const [tucked, setTucked] = useState(false);
  useEffect(() => {
    const target = document.querySelector(".ov__actions");
    const mq = window.matchMedia("(max-width: 900px)");
    if (!target || !("IntersectionObserver" in window)) return undefined;
    // Solo cuenta la franja inferior de la pantalla, donde vive el botón flotante
    let visible = false;
    let io = null;
    const sync = () => setTucked(mq.matches && visible);
    const watch = () => {
      io?.disconnect();
      const band = 96;
      io = new IntersectionObserver(([en]) => { visible = en.isIntersecting; sync(); }, {
        rootMargin: `-${Math.max(0, window.innerHeight - band)}px 0px 0px 0px`,
      });
      io.observe(target);
    };
    watch();
    window.addEventListener("resize", watch);
    mq.addEventListener?.("change", sync);
    return () => { io?.disconnect(); window.removeEventListener("resize", watch); mq.removeEventListener?.("change", sync); };
  }, []);

  useEffect(() => {
    if (open) {
      scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
    }
  }, [messages, loading, open]);

  // Respuesta con un pequeño retraso para que la conversación se sienta natural.
  const reply = (message) => {
    setLoading(true);
    timerRef.current = setTimeout(() => {
      setMessages((prev) => [...prev, message]);
      setLoading(false);
    }, TYPING_DELAY);
  };

  const answerNode = (id) => {
    const node = faq.nodes[id];
    if (!node) return;
    reply({ role: "assistant", content: node.a, next: node.next, action: node.action });
  };

  // Clic en una pregunta sugerida.
  const askNode = (id) => {
    if (loading) return;
    if (id === "__menu") {
      setMessages((prev) => [...prev, { role: "user", content: t.aiChat.menuLabel }]);
      reply({ role: "assistant", content: t.aiChat.welcomeMessage, next: faq.start });
      return;
    }
    const node = faq.nodes[id];
    if (!node) return;
    setError(null);
    setMessages((prev) => [...prev, { role: "user", content: node.q }]);
    answerNode(id);
  };

  // Pregunta escrita libremente.
  const handleSubmit = async (e) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed || loading) return;

    const nextMessages = [...messages, { role: "user", content: trimmed }];
    setMessages(nextMessages);
    setInput("");
    setError(null);

    const plain = normalize(trimmed);
    if (THANKS.test(plain)) {
      reply({ role: "assistant", content: t.aiChat.thanksMessage, next: ["contacto", "cv", "__menu"] });
      return;
    }
    if (GREETING.test(plain) && plain.split(" ").length <= 3) {
      reply({ role: "assistant", content: t.aiChat.welcomeMessage, next: faq.start });
      return;
    }

    const matched = matchQuestion(faq, trimmed);
    if (matched) {
      answerNode(matched);
      return;
    }

    if (HAS_RAG) {
      setLoading(true);
      try {
        const history = nextMessages.map(({ role, content }) => ({ role, content }));
        const { answer } = await sendChatMessage(trimmed, history);
        setMessages((prev) => [...prev, { role: "assistant", content: answer, next: faq.start }]);
      } catch {
        setError(t.aiChat.errorMessage);
        setMessages((prev) => [...prev, { role: "assistant", content: t.aiChat.fallbackMessage, next: faq.start }]);
      } finally {
        setLoading(false);
      }
      return;
    }

    reply({ role: "assistant", content: t.aiChat.fallbackMessage, next: faq.start });
  };

  const handleAction = (action) => {
    if (action.external) return; // el <a> se encarga
    setOpen(false);
    navigate(action.href);
    window.scrollTo({ top: 0 });
  };

  const lastIndex = messages.length - 1;
  const last = messages[lastIndex];
  const suggestions = !loading && last?.role === "assistant" ? last.next || [] : [];
  const showMenuChip = suggestions.length > 0 && suggestions !== faq.start;

  return (
    <div className={`chat-widget${tucked && !open ? " chat-widget--tucked" : ""}`}>
      {open && (
        <div className="chat-widget__panel" role="dialog" aria-label={t.aiChat.panelHeader}>
          <div className="chat-widget__header">
            <span className="chat-widget__title">
              <span className="chat-widget__status" aria-hidden="true" />
              {t.aiChat.panelHeader}
            </span>
            <div className="chat-widget__header-actions">
              <button className="chat-widget__icon-btn" onClick={restart} aria-label={t.aiChat.restartLabel} title={t.aiChat.restartLabel}>
                <RestartIcon />
              </button>
              <button className="chat-widget__icon-btn" onClick={() => setOpen(false)} aria-label={t.aiChat.closeLabel}>
                <CloseIcon />
              </button>
            </div>
          </div>

          <div className="chat-widget__messages" ref={scrollRef} aria-live="polite">
            {messages.map((message, i) => (
              <div className={`chat-widget__row chat-widget__row--${message.role}`} key={`${message.role}-${i}`}>
                <div className={`chat-widget__bubble chat-widget__bubble--${message.role}`}>{message.content}</div>
                {message.action && (
                  <a
                    className="chat-widget__action"
                    href={message.action.href}
                    target={message.action.external && !message.action.href.startsWith("mailto:") ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    onClick={(e) => {
                      if (!message.action.external) {
                        e.preventDefault();
                        handleAction(message.action);
                      }
                    }}
                  >
                    {message.action.label} →
                  </a>
                )}
                {i === lastIndex && suggestions.length > 0 && (
                  <div className="chat-widget__chips" role="group" aria-label={t.aiChat.suggestionsLabel}>
                    {suggestions.filter((id) => id !== "__menu").map((id) =>
                      faq.nodes[id] ? (
                        <button key={id} className="chat-widget__chip" onClick={() => askNode(id)}>
                          {faq.nodes[id].q}
                        </button>
                      ) : null
                    )}
                    {showMenuChip && (
                      <button className="chat-widget__chip chat-widget__chip--ghost" onClick={() => askNode("__menu")}>
                        ↺ {t.aiChat.menuLabel}
                      </button>
                    )}
                  </div>
                )}
              </div>
            ))}
            {loading && (
              <div className="chat-widget__bubble chat-widget__bubble--assistant chat-widget__bubble--typing">
                <span />
                <span />
                <span />
              </div>
            )}
          </div>

          {error && <p className="chat-widget__error">{error}</p>}

          <form className="chat-widget__form" onSubmit={handleSubmit}>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={t.aiChat.placeholder}
              aria-label={t.aiChat.placeholder}
              autoFocus
            />
            <button type="submit" disabled={loading || !input.trim()}>
              {t.aiChat.sendLabel}
            </button>
          </form>
        </div>
      )}

      <button
        className="chat-widget__fab"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? t.aiChat.closeLabel : t.aiChat.openButton}
        aria-expanded={open}
      >
        {open ? <CloseIcon /> : <ChatIcon />}
      </button>
    </div>
  );
}
