import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import { useTranslation } from "react-i18next";
import { FiArrowUp, FiMessageCircle, FiX } from "react-icons/fi";
import { Link } from "react-router";
import "./HomeAssistant.css";

type Message = {
  id: number;
  text: string;
  sender: "user" | "assistant";
  showContactLink?: boolean;
};

const keywords: Record<string, Record<string, string[]>> = {
  services: {
    fa: ["خدمات", "معماری", "داخلی", "طراحی", "سرویس"],
    en: ["service", "services", "architecture", "interior", "design"],
    de: ["leistung", "leistungen", "architektur", "innenarchitektur", "design"],
  },
  projects: {
    fa: ["پروژه", "نمونه", "کارها", "آثار"],
    en: ["project", "projects", "portfolio", "work", "villa"],
    de: ["projekt", "projekte", "portfolio", "arbeiten", "villa"],
  },
  contact: {
    fa: ["تماس", "ارتباط", "ایمیل", "تلفن", "شماره", "همکاری"],
    en: ["contact", "email", "phone", "collaborate", "hire"],
    de: ["kontakt", "e-mail", "telefon", "zusammenarbeit"],
  },
  location: {
    fa: ["کجا", "موقعیت", "آدرس", "مازندران", "ایران"],
    en: ["where", "location", "address", "mazandaran", "iran"],
    de: ["wo", "standort", "adresse", "mazandaran", "iran"],
  },
  about: {
    fa: ["درباره", "استودیو", "معمار", "غزاله", "رویکرد"],
    en: ["about", "studio", "architect", "ghazaleh", "approach"],
    de: ["über", "studio", "architektin", "ghazaleh", "ansatz"],
  },
};

const HomeAssistant = () => {
  const { t, i18n } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const conversationRef = useRef<HTMLDivElement>(null);
  const nextMessageId = useRef(0);
  const language = (i18n.resolvedLanguage ?? i18n.language).split("-")[0];
  const supportedLanguage = language === "fa" || language === "de" ? language : "en";

  useEffect(() => {
    conversationRef.current?.scrollTo({ top: conversationRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  const getAnswer = (question: string) => {
    const normalizedQuestion = question.toLocaleLowerCase();
    const intent = Object.entries(keywords).find(([, translations]) =>
      translations[supportedLanguage].some((keyword) => normalizedQuestion.includes(keyword)),
    )?.[0];

    if (intent === "contact") return { text: t("assistant.answers.contact"), showContactLink: true };
    if (intent) return { text: t(`assistant.answers.${intent}`), showContactLink: false };
    return { text: t("assistant.answers.fallback"), showContactLink: false };
  };

  const sendMessage = (questionOverride?: string) => {
    const question = (questionOverride ?? input).trim();
    if (!question) return;

    const answer = getAnswer(question);
    setMessages((currentMessages) => [
      ...currentMessages,
      { id: nextMessageId.current++, text: question, sender: "user" },
      { id: nextMessageId.current++, text: answer.text, sender: "assistant", showContactLink: answer.showContactLink },
    ]);
    setInput("");
  };

  return (
    <div className="home-assistant">
      {isOpen && (
        <section className="assistant-panel" aria-label={t("assistant.title")}>
          <header className="assistant-header">
            <div className="assistant-avatar" aria-hidden="true"><span>GA</span></div>
            <div className="assistant-heading">
              <strong>{t("assistant.title")}</strong>
              <span><i />{t("assistant.status")}</span>
            </div>
            <button className="assistant-close" type="button" onClick={() => setIsOpen(false)} aria-label={t("assistant.close")}>
              <FiX aria-hidden="true" />
            </button>
          </header>

          <div className="assistant-conversation" ref={conversationRef} aria-live="polite">
            <div className="assistant-message assistant-message-bot">{t("assistant.greeting")}</div>
            {messages.map((message) => (
              <div className={`assistant-message assistant-message-${message.sender}`} key={message.id}>
                {message.text}
                {message.showContactLink && <Link to="/contact" onClick={() => setIsOpen(false)}>{t("assistant.contactLink")}</Link>}
              </div>
            ))}
            {messages.length === 0 && (
              <div className="assistant-suggestions">
                {(["projects", "services", "contact"] as const).map((topic) => (
                  <button key={topic} type="button" onClick={() => sendMessage(t(`assistant.suggestions.${topic}`))}>
                    {t(`assistant.suggestions.${topic}`)}
                  </button>
                ))}
              </div>
            )}
          </div>

          <form className="assistant-form" onSubmit={(event: FormEvent<HTMLFormElement>) => { event.preventDefault(); sendMessage(); }}>
            <input
              aria-label={t("assistant.placeholder")}
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder={t("assistant.placeholder")}
            />
            <button type="submit" disabled={!input.trim()} aria-label={t("assistant.send")}>
              <FiArrowUp aria-hidden="true" />
            </button>
          </form>
        </section>
      )}
      <button
        className={`assistant-launcher${isOpen ? " is-open" : ""}`}
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        aria-label={isOpen ? t("assistant.close") : t("assistant.open")}
        aria-expanded={isOpen}
      >
        {isOpen ? <FiX aria-hidden="true" /> : <FiMessageCircle aria-hidden="true" />}
        {!isOpen && <span className="assistant-launcher-pulse" aria-hidden="true" />}
      </button>
    </div>
  );
};

export default HomeAssistant;
