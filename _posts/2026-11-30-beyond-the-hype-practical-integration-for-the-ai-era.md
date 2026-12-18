---
title: "Beyond the Hype: Practical Integration for the AI Era"
seo_title: "Beyond the Hype: Practical Integration for the AI Era"
description: "Why your AI strategy is really an integration strategy"
tags: [Agentic AI, Enterprise Integration, API Management, Event-Driven Architecture, Hybrid Cloud, Digital Sovereignty, Model Context Protocol, Application Modernization, Enterprise Architecture]
image: /cdn-cgi/image/width=1200,height=630,fit=cover,quality=80,format=jpeg/assets/img/blog/igor-omilaev-2026-11-30-beyond-the-hype-practical-integration-for-the-ai-era.jpg
---

*Why your AI strategy is really an integration strategy*

I recently spoke with a customer whose core platform was built in 2019. By most standards, that isn't legacy. It works, it's stable, and the business depends on it every day. Even so, they wanted to modernize, and their first instinct was a rewrite.

As we talked, it became clear the codebase wasn't really the problem. Their AI ambitions were. The system was designed before anyone expected AI agents to read its data, trigger its workflows or act on behalf of users. Its capabilities sat behind point-to-point connections, its data moved in overnight batches, and nothing was described in a way an AI could discover or safely use.

That conversation captures something I see across many organizations. Most enterprise AI programs don't stall because the model isn't good enough. They stall because the AI can't reach what it needs. An AI model or agent can only reason over the data it's given and can only act through the systems it's allowed to use. In most organizations, that data and those systems are spread across core applications, legacy platforms, cloud services, partner networks and real-time data streams, each with its own access rules.

So the real question isn't "which model should we use?" It's **"what can our AI safely reach, and who controls that access?"** That's an integration question, and it's where AI value is won or lost.

## Four forces reshaping the enterprise

### 1. AI is moving from answering to acting

The first wave of enterprise AI was mostly read-only: chatbots answering questions from documents. AI agents are different. They take actions, such as updating a record, raising an order or triggering a workflow, across multiple systems.

That raises the stakes. To act safely, AI agents need three things:

- **Reusable business services:** core functions like "check order status" or "update customer address" are packaged as well-defined APIs that agents can find and call.
- **Real-time context:** decisions based on yesterday's data aren't good enough. Live business events, such as a payment received or a shipment delayed, need to reach AI as they happen.
- **Runtime control:** every action an agent takes needs the same identity checks, permissions, audit trail and cost tracking as any other user or application.

### 2. Hybrid is the new normal

Applications and data now live across on-premises data centers, multiple public clouds, SaaS platforms and partner ecosystems. The challenge is no longer capability. **It's complexity.**

Integration has to work the same way everywhere. That means connecting any environment, running consistently whether deployed on-premises, in the cloud or as a managed service, and giving one view of security, performance and reliability end to end.

### 3. Sovereignty is now a board-level issue

Regulations on where data is stored and processed are tightening around the world, and regulators and customers increasingly want proof of control, not promises. Architecture decisions that used to sit with IT are now strategic business decisions.

Sovereignty works on three layers:

- **Data sovereignty:** keep sensitive data within the required jurisdiction while still connecting globally.
- **Operational sovereignty:** control what crosses each boundary, keep a full audit trail of every exchange, and run on infrastructure you choose.
- **Technology sovereignty:** build on open standards and portable platforms, so you're never locked into a single vendor or cloud.

### 4. The integration estate is fragmented

Large organizations often run hundreds or even thousands of applications, connected by a patchwork of integration tools, API gateways, file transfer systems and messaging platforms owned by different teams. Each has its own catalog, rules and monitoring. Adding yet another point tool only makes it worse.

What's needed is a **unified approach** that brings applications, APIs, messaging, events, files and partner (B2B) integration under one model. It should connect what already exists rather than forcing a rip-and-replace.

## A practical capability model: Build, Connect, Operate, Govern

AI-ready integration comes down to four capabilities. They aren't sequential steps. Security and governance run through all of them.

### Build: faster delivery with AI assistance

Integration teams face growing demand with the same or fewer people. AI assistants can now help design integrations, map data between systems, generate tests and write documentation, which shortens delivery cycles.

The important guardrail is that AI speeds up the work without bypassing quality. AI-generated integrations still go through the same review, testing and release processes as everything else.

Just as important is **discoverability**. A shared catalog of APIs, events and integration assets, with clear owners and usage rules, stops teams from rebuilding what already exists. It also gives AI agents a trusted menu of what they're allowed to use.

### Connect: extend integration to your business network

Your business doesn't stop at your own walls. Partners, suppliers, customers and regulators exchange documents and files with you every day. Modern integration should provide:

- **Faster partner onboarding:** bring new trading partners on board quickly using standard document formats.
- **Secure file movement:** transfer large and sensitive files with full tracking and automatic recovery if a transfer fails.
- **Partner APIs:** publish APIs to partners through self-service portals with clear usage plans.

### Operate: keep critical transactions and data flowing

Two things matter most in production.

**Reliable transaction delivery.** For payments, orders and settlements, every message must arrive exactly once, with no losses and no duplicates, even when systems fail or scale. Enterprise messaging provides this guarantee and remains the backbone of mission-critical operations.

**Governed real-time events.** Many organizations use event streaming platforms such as Apache Kafka to share real-time business events. Without governance, these streams turn into hidden, undocumented dependencies. Treating events as managed, cataloged business assets, with clear owners, defined formats and controlled access, makes them a safe and valuable source of live context for AI.

### Govern: one policy model for APIs and AI

**Federated API management.** Most enterprises run several API gateways across clouds and business units, and forcing everything into one rarely works. A federated approach gives one enterprise-wide inventory and consistent baseline security while letting teams keep their own tools and pace.

**Governed AI access.** AI agents increasingly use a standard called the Model Context Protocol (MCP) to discover and call business tools. The risk is that teams build their own direct connections from AI to core systems, creating a shadow layer with no central security, audit or cost control.

The better approach is simple: **AI agents should access business systems through the same governed gateways as every other application.** That gives you:

- **Clear identity:** knowing which agent is acting, and on behalf of which user.
- **Least-privilege access:** read-only by default, with sensitive actions requiring explicit permission or human approval.
- **Usage and cost limits:** controlling how much each agent or application consumes.
- **Full traceability:** following every AI request through to every system it touched.

The goal isn't to expose everything to AI. **It's to expose the right data and actions through trusted interfaces, with policy and operational control.**

## The architecture at a glance

Taken together, these capabilities form a simple layered architecture. Every consumer, whether an AI agent, an application or a partner, reaches business systems through the same governed path.

<a class="diagram only-light" href="/assets/img/blog/2026-11-30-integration-architecture-light.png"><img src="/assets/img/blog/2026-11-30-integration-architecture-light.png" alt="Layered integration architecture. AI agents and assistants, digital channels and apps, and partners all enter through the API and AI gateway in the governance and access layer, alongside the catalog of APIs, events and tools and the policy, identity and audit services. Below it, the integration layer provides APIs and integration flows, event streaming, enterprise messaging, and B2B and file transfer, which connect to the systems of record: core and legacy applications, SaaS platforms and data platforms. A cross-cutting column of central control plane, security and observability manages the governance and integration layers." loading="lazy"></a>
<a class="diagram only-dark" href="/assets/img/blog/2026-11-30-integration-architecture-dark.png"><img src="/assets/img/blog/2026-11-30-integration-architecture-dark.png" alt="Layered integration architecture. AI agents and assistants, digital channels and apps, and partners all enter through the API and AI gateway in the governance and access layer, alongside the catalog of APIs, events and tools and the policy, identity and audit services. Below it, the integration layer provides APIs and integration flows, event streaming, enterprise messaging, and B2B and file transfer, which connect to the systems of record: core and legacy applications, SaaS platforms and data platforms. A cross-cutting column of central control plane, security and observability manages the governance and integration layers." loading="lazy"></a>

Reading it from top to bottom:

- **Consumers:** AI agents, digital channels and partners all use business capabilities, and they're treated the same way. No consumer gets a private back door into core systems.
- **Governance and access layer:** this is the single front door. The gateway checks identity and permissions, the catalog shows what can be used, and every interaction is logged and metered. This is where AI agent access is controlled.
- **Integration layer:** this layer does the actual work. APIs and integration flows expose business services, event streaming provides real-time context, enterprise messaging guarantees critical transactions, and B2B and file transfer connect the wider business network.
- **Systems of record:** the applications and data the business already trusts, including platforms like the 2019 system from the opening. They stay in place and are exposed through the layers above rather than rewritten.
- **Cross-cutting services:** a central control plane manages policies, security and monitoring across every layer, wherever each part is deployed.

The key design choice is that **AI doesn't get a separate architecture.** It plugs into the same governed foundation as everything else, so adding new agents doesn't add new risk.

## Built for flexibility, ready for sovereignty

The architecture above describes *what* the layers do. Just as important is *where* they run. To meet hybrid and sovereignty requirements together, integration should run on **portable, container-based platforms**, so the same integration can be deployed on-premises, in a sovereign cloud or on any major public cloud without being rebuilt.

A few design principles make this work:

- **Central control, local execution:** policies and visibility are managed centrally, while sensitive data is processed and stays where it needs to be.
- **Automated, repeatable deployment:** integrations and policies are deployed the same way in every environment, which improves consistency and auditability.
- **Zero-trust security:** every connection is authenticated and encrypted, and nothing leaves a boundary unless policy allows it.
- **Open standards:** these preserve your freedom to change vendors, clouds or platforms over time.

The result is cloud agility without giving up control.

## Modernize at your own pace

Becoming AI-ready doesn't require a big-bang replacement of your integration landscape. A practical path:

1. **Wrap before you rewrite:** put modern APIs and event interfaces in front of existing systems. AI agents and new applications use the interface, and the backend can be modernized later without disruption.
2. **Modernize domain by domain:** move integrations to modern platforms in stages, prioritized by business value.
3. **Connect first, consolidate later:** bring existing tools under one catalog and policy model before deciding what to retire.
4. **Deploy and buy on your terms:** use managed services where speed matters and self-managed deployment where control matters, with commercial models that fit how you operate.

This was exactly the advice for the customer I mentioned at the start. Their 2019 platform didn't need to be replaced to become AI-ready. It needed to be exposed through governed APIs and events, so AI could use what the business already trusted. The rewrite could wait, or might never be needed.

Done well, integration modernization isn't just an IT project. It becomes the foundation for faster partner onboarding, greater reuse, higher availability and a clear path to new AI use cases.

## The bottom line

The AI hype cycle will keep producing new models, new agents and new acronyms. The organizations that pull ahead won't be the ones with the most pilots. They'll be the ones that have:

- **Built** core business capabilities into governed, reusable services
- **Connected** their partners and business network securely
- **Operated** reliable transactions and trusted real-time events
- **Governed** all AI activity through one layer of security and control
- Deployed it all on a **flexible, sovereignty-ready foundation**

AI is only as powerful as what it can access, and integration decides that access.

---

*The views in this post are my own.*