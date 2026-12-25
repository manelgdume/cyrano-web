import type { ReactNode } from "react";
import { REPO_URL } from "../site";
import { TextLink } from "./frame";

const QUESTIONS: { id?: string; question: string; answer: ReactNode }[] = [
  {
    id: "privacy",
    question: "Where does my code go?",
    answer:
      "Only to the services you use: your model provider, the plugins you install and your git remotes. Sessions and settings stay on your computer, and your keys in its keychain. There is no account and no telemetry.",
  },
  {
    question: "What does it cost?",
    answer:
      "Cyrano is free. You pay your model provider directly, with your own key, and the app shows what each session, provider and model spends. With Ollama or LM Studio the models run on your machine.",
  },
  {
    question: "Which models can I use?",
    answer:
      "Anthropic, OpenAI, Google, xAI, DeepSeek, OpenRouter, Ollama, LM Studio, or any OpenAI-compatible server. Each session can use a different one.",
  },
  {
    question: "Can I leave an agent working alone?",
    answer: (
      <>
        Yes, but it’s up to you how much you allow. Edits, commands and plugin tools wait for your permission until you
        choose “Always allow”. There is no sandbox: whatever you approve runs with your own permissions. Read{" "}
        <TextLink href={`${REPO_URL}/blob/main/SECURITY.md`}>what protects you and what doesn’t</TextLink> first.
      </>
    ),
  },
  {
    question: "Why not just open several terminals?",
    answer:
      "You can. Here each agent gets its own git worktree without you setting it up, one list tells you who is working, who needs permission and who has finished, and you review and commit in the same window.",
  },
  {
    question: "Which systems does it run on?",
    answer:
      "Windows, macOS and Linux. It is in early development, on Windows: on the other two, the only thing checked is that it starts.",
  },
  {
    question: "Why the name? And why the Moon?",
    answer:
      "In the play, Cyrano de Bergerac writes the love letters that another man signs. The real Cyrano also wrote a voyage to the Moon, in the 17th century.",
  },
];

export function Faq() {
  return (
    <section id="faq" className="page grid gap-10 py-28 lg:grid-cols-[1fr_1.4fr] lg:gap-16 lg:py-40">
      <h2 className="self-start text-section font-medium lg:sticky lg:top-24">
        Before <br className="max-lg:hidden" />
        you sign
      </h2>
      <div className="border-t border-strong">
        {QUESTIONS.map(({ id, question, answer }, index) => (
          <details key={question} id={id} open={index === 0} className="reveal group border-b border-strong">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-title font-medium transition-colors hover:text-white [&::-webkit-details-marker]:hidden">
              {question}
              <svg
                viewBox="0 0 16 16"
                aria-hidden
                className="size-4 shrink-0 fill-subtle transition-transform duration-300 group-open:rotate-45"
              >
                <path d="M7 0h2v7h7v2H9v7H7V9H0V7h7z" />
              </svg>
            </summary>
            <p className="max-w-[38rem] pr-10 pb-6 text-subtle">{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
