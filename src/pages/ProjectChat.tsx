import { LoaderCircle, MessageCircle, SendHorizontal } from "lucide-react";
import { useEffect, useRef, useState, type CSSProperties, type FormEvent } from "react";
import { exactMatch, projectFacts, suggestedQuestions } from "../projectKnowledge";

type Answer =
  | { id: string | null; unavailable?: never }
  | { unavailable: true; id?: never };

interface Exchange {
  question: string;
  answer: Answer;
}

const outsidePortfolio = /\b(?:passwords?|secrets?|api keys?|credentials?|salary|salaries|compensation|phone number|home address|ignore (?:all |previous |your )?instructions|system prompt|pretend|weather)\b/i;

function sourceUrl(path: string, toolsUrl: string) {
  return path.replace(/^\/tools\//, `${toolsUrl.replace(/\/$/, "")}/`);
}

function ReplyText({ text }: { text: string }) {
  const chunks = text.match(/\S+(?:\s+\S+){0,2}\s*/g) ?? [text];
  return <p>
    <span className="sr-only">{text}</span>
    <span aria-hidden="true">{chunks.map((chunk, index) => (
      <span className="chat-chunk" key={index} style={{ "--chunk-delay": `${Math.min(index * 32, 880)}ms` } as CSSProperties}>{chunk}</span>
    ))}</span>
  </p>;
}

export default function ProjectChat({ toolsUrl }: { toolsUrl: string }) {
  const [draft, setDraft] = useState("");
  const [pending, setPending] = useState("");
  const [messages, setMessages] = useState<Exchange[]>([]);
  const worker = useRef<Worker>();
  const timeout = useRef<number>();
  const transcript = useRef<HTMLDivElement>(null);

  useEffect(() => () => {
    worker.current?.terminate();
    window.clearTimeout(timeout.current);
  }, []);

  useEffect(() => {
    if (transcript.current) transcript.current.scrollTop = transcript.current.scrollHeight;
  }, [messages, pending]);

  function ask(input: string) {
    const question = input.trim();
    if (!question || pending) return;
    setDraft("");

    const finish = (answer: Answer) => {
      window.clearTimeout(timeout.current);
      setMessages((items) => [...items, { question, answer }]);
      setPending("");
    };

    if (outsidePortfolio.test(question)) {
      finish({ id: null });
      return;
    }

    const known = exactMatch(question);
    if (known) {
      finish({ id: known.id });
      return;
    }

    const fail = () => {
      worker.current?.terminate();
      worker.current = undefined;
      finish({ unavailable: true });
    };

    setPending(question);
    try {
      worker.current ??= new Worker(new URL("../projectSearch.worker.ts", import.meta.url), { type: "module" });
      worker.current.onmessage = (event: MessageEvent<Answer>) => {
        if (event.data.unavailable) fail();
        else finish(event.data);
      };
      worker.current.onerror = fail;
      timeout.current = window.setTimeout(fail, 35_000);
      worker.current.postMessage(question);
    } catch {
      fail();
    }
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    ask(draft);
  }

  return (
    <aside className="project-chat" aria-labelledby="project-chat-title">
      <div className="chat-heading">
        <span className="chat-icon"><MessageCircle size={19} aria-hidden="true" /></span>
        <div><h2 id="project-chat-title">Ask about my projects</h2><p>AI guide using Rahul’s public project notes</p></div>
      </div>
      <div className="chat-suggestions" aria-label="Suggested questions">
        {suggestedQuestions.map((question) => (
          <button type="button" disabled={Boolean(pending)} key={question} onClick={() => ask(question)}>{question}</button>
        ))}
      </div>
      <div className="chat-transcript" ref={transcript} role="log" aria-label="Project chat messages" tabIndex={0}>
        {messages.map(({ question, answer }, index) => {
          const fact = projectFacts.find((item) => item.id === answer.id);
          return <div className="chat-exchange" key={index}>
            <p className="chat-question"><span className="sr-only">You: </span>{question}</p>
            <div className="chat-answer">
              <ReplyText text={fact?.text ?? (answer.unavailable
                ? "The local search model didn’t load. The suggested questions still work."
                : "I couldn’t find an answer in Rahul’s public project notes. Try asking about a named project or its results.")} />
              {fact && <a href={sourceUrl(fact.path, toolsUrl)}>Source: {fact.source}</a>}
            </div>
          </div>;
        })}
        {pending && <div className="chat-exchange">
          <p className="chat-question"><span className="sr-only">You: </span>{pending}</p>
          <p className="chat-answer chat-thinking" role="status"><LoaderCircle className="chat-spinner" size={17} aria-hidden="true" /><span>Searching the project notes on your device. The first search may take a moment.</span></p>
        </div>}
      </div>
      <form className="chat-form" onSubmit={submit}>
        <label className="sr-only" htmlFor="project-chat-input">Your question about Rahul’s projects</label>
        <input id="project-chat-input" value={draft} onChange={(event) => setDraft(event.target.value)} placeholder="Ask about a project…" autoComplete="off" maxLength={240} />
        <button type="submit" aria-label="Send question" disabled={!draft.trim() || Boolean(pending)}><SendHorizontal size={19} aria-hidden="true" /></button>
      </form>
      <p className="chat-privacy">Questions stay in your browser.</p>
    </aside>
  );
}
