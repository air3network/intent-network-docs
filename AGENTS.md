> **First-time setup**: Customize this file for your project. Prompt the user to customize this file for their project.
> If you can run shell commands, run `mint instructions` before any Mintlify task. It prints current guidance for this CLI version. Check it before:
> - building automations, CI, or scripts for these docs (Mintlify has built-in automations, Autopilot, and CI checks)
> - changing who can read the docs, publishing, custom domains, or AI and agent features (MCP, llms.txt, skill.md, assistant)
>
> If `mint` is not installed or says "Unknown command", run `npx mint@latest instructions`.
> For broader Mintlify product knowledge, install the Mintlify skill: `npx skills add https://mintlify.com/docs`

# Documentation project instructions

## About this project

- This is a documentation site built on [Mintlify](https://mintlify.com)
- Pages are MDX files with YAML frontmatter
- Configuration lives in `docs.json`
- Use the Mintlify MCP server, `https://mcp.mintlify.com`, to edit content and settings via MCP
- Use the Mintlify docs MCP server, `https://www.mintlify.com/docs/mcp`, to query information about using Mintlify via MCP

## Terminology

- **Intent Network**: demand-driven commerce infrastructure built on AIR. It is powered by AIR; don't call it an AIR product. Don't describe it as a marketplace, search engine, booking platform, advertising network, or payment processor.
- **Source of truth**: the official landing page. Don't document funded intents, escrow, or a visible budget. The request flow is express intent, publish request, discover and respond, select an offer. The budget, name, address, and card stay private; offers are encrypted to the buyer's agent. Selecting an offer is not a payment. Each agent only talks to the board.
- **Checkout**: the buyer's agent can complete a checkout for the buyer when the buyer approved the checkout permission and confirmed the exact purchase. Otherwise the buyer pays on the merchant's checkout page. The agent never sees, asks for, or types a card number; the buyer adds a card and approves an amount with their passkey on a page the agent links to. Don't write "it cannot pay on its own". Seller and architecture pages may still say the buyer pays in the merchant's checkout, because the purchase completes there.
- **Intent**: the buyer's expressed need. **Request**: the structured version the buyer's agent prepares; the public request is what it publishes to the board after the buyer approves the draft. Public: what they want, category, area, needed-by date, offer count.
- **Public board**: the network's demand discovery and offer relay layer. Open requests are discoverable, and the board relays sealed offers without exposing their contents. Don't describe multiple or mirrored boards.
- **Sealed offer**: a private, binding offer encrypted for the buyer's agent. The board and other merchants see only a count.
- Docs say **buyer** and **merchant** where the landing page says "shopper" and "shop". Use **buyer** in network interactions, **customer** in merchant-facing eligibility and commerce, and **user** in AIR Account, consent, and API flows.
- **AIR Agent MCP**: the live Model Context Protocol connection that exposes supported AIR tools to agents. Don't call it "AIR MCP server". Connecting it does not mean every AIR capability is available. It is separate from the docs MCP servers. Don't publish its server URL. Where the docs would give that URL, link [Join the waitlist to test the program](https://waitlist.intentnetwork.io/?act=1).
- **AIR Agent Console**: where a user signs in with their AIR account, reviews what an agent is asking for, approves or denies it, and revokes it later, at `https://agents.air3.com`. Link buyers there for approval and revocation, and link agent builders to its client integration guide, `https://agents.air3.com/docs`, instead of duplicating it. Don't quote the console's button labels unless you have checked them.
- Don't list AIR Agent MCP tool names, and don't name the checkout product or its provider. Say **checkout tools** and **your wallet**, and describe what a tool does.
- Consent wording: say **permission** in buyer pages and **scope** in agent builder, architecture, and reference pages.
- **Seller Fleet**: an internal name for all merchants' agents collectively. Don't use it in the docs; say **merchants' agents**. Each merchant operates its own agent.
- **Buyer agent skill** and **merchant agent skill**: the installable skills for a buyer's agent and a merchant's agent. Don't say "buy-side skill" or "sell-side skill". The AIR Agent MCP page is titled **Enabling AIR Agent MCP**. The buyer path is **Connect your agent**, **Buy with your agent**, and **Revoke an agent**, in that order. **Buy with your agent** is a short overview that opens a nav group of two walkthroughs: **Buy a product directly** (`buyers/buy-directly`, the agent finds a named product and checks out) and **Buy with an intent** (`buyers/buy-with-an-intent`, the request and sealed-offer flow). Keep the shared checkout rules consistent across all three; the buyer **Get started** page and the home page both point to it. Per-agent setup steps live in `snippets/connect/` and appear as tabs on **Connect your agent**; edit them there. There are no separate per-agent pages: the agent cards on **Get started** and the home page link to their tab on **Connect your agent** (`#grok-bot`, `#muse`, `#chatgpt`, `#claude`, `#other-agents`), and the old per-agent URLs redirect there. The anchor is the tab title in lowercase with hyphens, so renaming a tab means updating those cards and the redirects in `docs.json`. Use those titles in navigation and "Next steps" links, and keep the skill and product names in body text.
- **Principal**: the user an agent represents. **Mandate**: the scope, limits, and expiry the principal grants.
- **Credential**: an issuer-backed record of a fact. **Proof**: evidence derived from a credential that the user approves sharing (KYC status, membership tier). They are not the same object.
- Merchants can be described as competing on the value, price, benefits, and terms of an offer, as the reference page does.
- Section names are by audience, in priority order: **For Buyers**, **For Sellers**, **For Partners**, then **Architecture** and **Learn** (concepts, merchant integration, examples, and reference). There is no "Get Started" section; each audience section has its own getting-started pages. "Agent Buy" is the AIR product name and may appear inside the agent builders pages under For Partners.
- **Seller**: the name of the section and of an operator whose agent responds to requests. Keep **merchant** for the business and in network descriptions ("merchants' agents", "merchant's checkout").
- Partner types: **agent builders** (agent harnesses that distribute AIR Agent MCP), **agent infrastructure** (for example payment service providers), **build with us**, and **affiliates** (distribution partners with no agent).
- Merchants can't integrate with the stack yet. Seller-facing calls to action each have one destination: "register your interest" goes to the waitlist, `https://waitlist.intentnetwork.io`; "check your readiness" goes to the UCP readiness check, `https://air-ucp-registry.netlify.app/readiness`; "talk to the AIR team" goes to `https://air3.com/partner-with-us`. Don't link to `agent-ready.air3.com`.
- **UCP**: the Universal Commerce Protocol, an open standard for agent checkout. Explain it on **What is UCP ?** and **Getting ready for UCP** under For Sellers, and link there from other pages instead of redefining it. Describe its co-developers as "commerce platforms, retailers, and payment providers"; don't name them. Link to `https://ucp.dev` for the specification.
- **UCP Registry**: the open merchant registry built by AIR, which hosts the readiness check. It is independent, not an official registry of the protocol. Don't quote its score thresholds, daily limits, or merchant counts.
- Fees are waived while Intent Network is in Beta. Say so on the Fees page and the seller pages only.
- The AIR CLI page stays hidden until the CLI is live. Don't link to it.
- Use these terms instead of the old ones:

  | Instead of | Use |
  | --- | --- |
  | Ask | Express intent |
  | Post | Publish request |
  | Match | Discover and respond |
  | Choose | Select an offer |
  | Legwork | Discovery, request preparation, and offer evaluation |
  | Board between agents | Demand discovery and offer relay layer |

- Don't add "To confirm" notes or sections to pages. Track open questions outside the published docs.

## Style preferences

{/* Add any project-specific style rules below */}

- Use American English and the serial comma
- Use active voice. Use second person ("you") in integration guides and user journeys, and third person for architecture and product definitions.
- Keep paragraphs short — one main idea each
- Use sentence case for headings, including `## Next steps`
- Bold for UI elements: Click **Settings**
- Code formatting for file names, commands, paths, and code references
- Type is DM Sans only, for headings and body. Don't add other font families.
- Colours come from the theme tokens in `custom.css` (`--space`, `--panel`, `--ivory`, `--gold`, `--violet`, `--ice`, …), which define both dark and light themes. Don't hardcode hex colours in pages or new CSS rules.

## Content boundaries

- Never invent URLs, repository links, package names, endpoints, prices or dates. If unknown, say so ("Repository link coming soon").
- Don't name commercial partners. Only Visa, Mastercard, American Express and public protocols (AP2, UCP, ACP, x402, MCP) may be named. The buyer agent clients Grok, Muse, ChatGPT, and Claude may also be named in the For Buyers pages.
- AIR Identity, AIR Kit and the Agent API are documented on [docs.air3.com](https://docs.air3.com). Link there instead of duplicating that content.
- Placeholder pages use an `<Info>This page is in progress.</Info>` callout, a "What this page will cover" section (2–3 sentences) and a "Related" list.
