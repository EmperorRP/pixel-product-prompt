import { useEffect, useRef, useState } from "react";
import { Rss } from "lucide-react";

const source = import.meta.env.VITE_KIT_FORM_SRC;
const uid = import.meta.env.VITE_KIT_FORM_UID;
const configured = Boolean(source && uid);
const preview = !configured && ["localhost", "127.0.0.1", "[::1]"].includes(location.hostname);

function KitForm() {
  const host = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");

  useEffect(() => {
    const container = host.current!;
    let timeout: number;
    const script = document.createElement("script");
    script.src = source;
    script.dataset.uid = uid;
    script.async = true;
    script.onerror = () => setStatus("error");
    const observer = new MutationObserver(() => {
      const fields = container.querySelector("form .formkit-fields");
      if (!fields) return;
      // Kit can publish a button-only template. Prefer its field if one is added later.
      if (!fields.querySelector('input[type="email"], input[name="email_address"]')) {
        const wrapper = document.createElement("div");
        wrapper.className = "formkit-field";
        const input = document.createElement("input");
        input.className = "formkit-input";
        input.type = "email";
        input.name = "email_address";
        input.autocomplete = "email";
        input.placeholder = "you@example.com";
        input.setAttribute("aria-label", "Email address");
        input.required = true;
        wrapper.append(input);
        fields.prepend(wrapper);
      }
      if (fields.querySelector("button")) {
        clearTimeout(timeout);
        setStatus("ready");
        observer.disconnect();
      }
    });
    function load() {
      observer.observe(container, { subtree: true, childList: true });
      timeout = window.setTimeout(() => setStatus("error"), 12000);
      container.append(script);
    }
    const viewport = "IntersectionObserver" in window ? new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) {
        viewport?.disconnect();
        load();
      }
    }, { rootMargin: "320px" }) : null;
    if (viewport) viewport.observe(container);
    else load();
    return () => {
      viewport?.disconnect();
      observer.disconnect();
      clearTimeout(timeout);
      script.onerror = null;
      container.replaceChildren();
    };
  }, []);

  return <div className="signup">
    <div ref={host} />
    {status !== "ready" && <p role="status">{status === "error"
      ? "Email signup couldn’t load. Try refreshing or use the RSS feed."
      : "Loading email signup…"}</p>}
  </div>;
}

export default function Subscribe() {
  return <aside className="subscribe" aria-label="Blog subscriptions" data-reveal>
    <div>
      <h2>Get new posts</h2>
      <p>{configured || preview
        ? "I’ll email you when I write about a build or experiment. Unsubscribe anytime."
        : "Follow my builds and experiments in your feed reader."}</p>
      <a className="project-link" href="/feed.xml"><Rss size={14} aria-hidden="true" /> RSS feed</a>
    </div>
    {configured && <KitForm />}
    {preview && <div className="signup">
      <div className="signup-row">
        <input type="email" disabled aria-label="Email address" placeholder="you@example.com" />
        <button type="button" className="button" disabled>Subscribe</button>
      </div>
      <small>Preview only · Email signup isn’t connected yet.</small>
    </div>}
  </aside>;
}
