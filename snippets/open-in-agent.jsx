// Only agents with a prefill URL get an "Open in" button.
export const OpenInAgent = ({ agent, prompt }) => {
  const agents = {
    chatgpt: {
      name: "ChatGPT",
      url: "https://chatgpt.com/?q=",
      logoSrc: "/images/chatgpt.svg",
    },
    claude: {
      name: "Claude",
      url: "https://claude.ai/new?q=",
      logoSrc: "/images/claude.svg",
    },
    grok: {
      name: "Grok Bot",
      url: "https://grok.com/?q=",
      logoSrc: "/images/grok-bot.png",
    },
    muse: { name: "Muse" },
    minds: { name: "Minds" },
    other: { name: "your agent" },
  };
  const target = agents[agent];
  const [copied, setCopied] = useState(false);
  const [boxCopied, setBoxCopied] = useState(false);

  if (!target || !prompt) return null;

  // Older copy path, for browsers or frames that refuse the Clipboard API.
  const copyFallback = () => {
    const area = document.createElement("textarea");
    area.value = prompt;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(area);
    return ok ? Promise.resolve() : Promise.reject(new Error("copy failed"));
  };

  const copy = () => {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(prompt).catch(copyFallback);
    }
    return copyFallback();
  };

  const onClick = () => {
    // Open the tab inside the click, before any await, so it isn't blocked.
    window.open(target.url + encodeURIComponent(prompt), "_blank", "noopener,noreferrer");
    copy()
      .then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2500);
      })
      .catch(() => {});
  };

  const onBoxCopy = () => {
    copy()
      .then(() => {
        setBoxCopied(true);
        setTimeout(() => setBoxCopied(false), 2500);
      })
      .catch(() => {});
  };

  return (
    <div className="oia">
      <p className="oia-lead">
        {target.url
          ? "Use this prompt to connect your agent."
          : `Paste this prompt into a new chat with ${target.name}.`} Your agent stops after setup unless you’ve asked it to buy something.
      </p>
      {target.url && (
        <>
          <button type="button" className="oia-btn" onClick={onClick}>
            <span className="oia-logo" aria-hidden="true" style={{ backgroundImage: `url(${target.logoSrc})` }} />
            Open in {target.name}
            <span className="oia-arrow" aria-hidden="true">↗</span>
          </button>
        </>
      )}
      <div className="oia-prompt">
        <div className="oia-prompt-head">
          <span className="oia-prompt-label">{target.url ? "Or copy the prompt yourself" : "Starter prompt"}</span>
          <button type="button" className="oia-copy" onClick={onBoxCopy} aria-live="polite">
            {boxCopied ? "Copied" : "Copy"}
          </button>
        </div>
        <p className="oia-prompt-text">{prompt}</p>
      </div>
    </div>
  );
};
