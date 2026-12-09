// Animated example for the landing page: a public request appears on the board,
// then sealed offers arrive one by one. Offer contents are never shown, because
// the board exposes only a count. Styles live in custom.css under "Landing".

export const IntentHero = () => {
  const requests = [
    {
      text: "Wireless earbuds as a gift, delivered by 20 December",
      category: "Electronics",
      area: "Singapore",
      neededBy: "Needed by 20 December",
      offers: 3,
    },
    {
      text: "One flat white at the gold member price",
      category: "Coffee",
      area: "Hong Kong",
      neededBy: "Needed today",
      offers: 2,
    },
    {
      text: "Personal loan quotes from licensed lenders",
      category: "Loan",
      area: "Singapore",
      neededBy: "Needed this month",
      offers: 4,
    },
  ];
  const slots = [0, 1, 2, 3];

  // The first render is the finished first example, so the page reads
  // correctly before hydration and under reduced motion.
  const [index, setIndex] = useState(0);
  const [typed, setTyped] = useState(requests[0].text.length);
  const [offers, setOffers] = useState(requests[0].offers);
  const [leaving, setLeaving] = useState(false);
  const [motion, setMotion] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setMotion(!query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const request = requests[index];

    if (!motion) {
      if (index !== 0) setIndex(0);
      if (leaving) setLeaving(false);
      if (index === 0 && typed !== request.text.length) setTyped(request.text.length);
      if (index === 0 && offers !== request.offers) setOffers(request.offers);
      return undefined;
    }

    let delay = 3200;
    let step = () => setLeaving(true);

    if (leaving) {
      delay = 560;
      step = () => {
        setIndex((index + 1) % requests.length);
        setTyped(0);
        setOffers(0);
        setLeaving(false);
      };
    } else if (typed < request.text.length) {
      delay = typed === 0 ? 420 : 24;
      step = () => setTyped(typed + 1);
    } else if (offers < request.offers) {
      delay = offers === 0 ? 1100 : 820;
      step = () => setOffers(offers + 1);
    }

    const timer = setTimeout(step, delay);
    return () => clearTimeout(timer);
  }, [motion, index, typed, offers, leaving]);

  const request = requests[index];
  const published = typed >= request.text.length;
  const typing = motion && !published && !leaving;

  const stageClass =
    "in-hero-stage" +
    (published ? " is-published" : "") +
    (leaving ? " is-leaving" : "");

  const count =
    offers === 0
      ? "Waiting for offers"
      : offers + (offers === 1 ? " sealed offer" : " sealed offers");

  const lock = (
    <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3.25" y="7.25" width="9.5" height="6.5" rx="1.75" />
      <path d="M5.5 7.25V5.4a2.5 2.5 0 0 1 5 0v1.85" />
    </svg>
  );

  return (
    <div className="in-hero-example">
      <p className="in-sr-only">
        Example: a buyer's agent publishes a request for wireless earbuds as a gift, delivered in
        Singapore by 20 December. The board shows the category, the area, and the needed-by date. Merchants' agents
        respond with sealed offers, and the board shows only how many offers arrived.
      </p>

      <div className={stageClass} aria-hidden="true">
        <div className="in-hero-rings">
          <span className="in-hero-ring r1"><i /></span>
          <span className="in-hero-ring r2"><i /></span>
          <span className="in-hero-ring r3"><i /></span>
          <span className="in-hero-ring r4" />
        </div>

        {slots.map((slot) => (
          <span key={slot} className={"in-hero-token t" + (slot + 1) + (slot < offers && !leaving ? " is-in" : "")}>
            {lock}
          </span>
        ))}

        <div className="in-hero-card">
          <div className="in-hero-text">
            <span className="in-hero-ghost">{request.text}</span>
            <span className="in-hero-live">
              {request.text.slice(0, typed)}
              {typing ? <i className="in-hero-caret" /> : null}
            </span>
          </div>
          <div className="in-hero-meta">
            <span className="in-hero-facts">
              <span>{request.category}</span>
              <span>{request.area}</span>
              <span>{request.neededBy}</span>
            </span>
            <span key={index + "-" + offers} className={"in-hero-count" + (offers > 0 ? " has-offers" : "")}>
              {lock}
              {count}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
