---
title: "Post-Quantum Cryptography: Where to Start and What to Do in the Next 12 Months"
seo_title: "Post-Quantum Cryptography: Where to Start in the Next Year"
description: "Wondering where to start with post-quantum cryptography? Follow this 12-month PQC and crypto-agility roadmap for CISOs, PKI admins, and app developers."
tags: [Post-Quantum Cryptography, Cryptography, Security Architecture, PKI, Crypto-Agility, Enterprise Architecture]
image: /cdn-cgi/image/width=1200,height=630,fit=cover,quality=80,format=jpeg/assets/img/blog/2026-12-18-post-quantum-cryptography-where-to-start-12-month-plan.jpg
---

In my previous post, I wrote about digital sovereignty: the need for organizations and nations to keep legal, operational and physical control over their data and infrastructure.

You cannot have true digital sovereignty without quantum resilience.

Hosting data inside sovereign borders or a private cloud means very little if an adversary with a quantum computer can pick the cryptographic locks that protect it. Relying entirely on proprietary, opaque third-party vendors for your encryption makes it worse. It creates a hidden dependency that undermines your autonomy the moment a global algorithm deprecation lands.

For years, post-quantum cryptography (PQC) was something for physicists and long-range R&D teams. That is no longer true. NIST published its first standards (FIPS 203, 204, and 205) in 2024, and its final transition plan deprecates RSA and elliptic-curve cryptography after 2030 and disallows them after 2035. PQC is now a sovereignty and engineering problem with dates attached.

Many organizations are responding the way they respond to most compliance deadlines: as a one-time rip-and-replace project. I think that is a mistake. The harder problem is crypto-agility: building systems that can swap algorithms without another decade-long migration, so your organization owns its cryptographic future.

## The threat is already here

If you are new to this: modern encryption relies on math problems, such as splitting a huge number into its prime factors, that would take classical supercomputers millennia to solve. A cryptographically relevant quantum computer (CRQC) could solve them in days.

If you run security, you do not have to wait for a CRQC to exist to lose control of your sovereign data. Governments warn that adversaries are running "Harvest Now, Decrypt Later" (HNDL) attacks: they intercept and store encrypted data today so they can decrypt it once quantum hardware matures.

If your organization protects intellectual property, healthcare records, financial data, or national infrastructure with a shelf life longer than five to ten years, your sovereignty over that data is already at risk.

## Three perspectives, one shared architecture

### 1. For CISOs: move from discovery to risk-based prioritization

You cannot govern what you cannot see. Before buying new tools, build cryptographic visibility with a Cryptographic Bill of Materials (CBOM), a list of every place your organization uses cryptography. Short-lived authentication tokens do not need immediate PQC upgrades. Long-lived sensitive data, recorded TLS traffic and root-of-trust infrastructure do.

Digital sovereignty also means knowing who holds your keys, and what their roadmap is. Procurement teams should start asking third-party SaaS and cloud vendors for PQC roadmaps, hybrid readiness and sovereign key management guarantees now.

### 2. For PKI admins: prepare for larger payloads and hybrid modes

Moving from classical algorithms like RSA-2048 or ECDSA to lattice-based standards like ML-KEM (key encapsulation) and ML-DSA (digital signatures) creates real operational friction. PQC public keys and signatures are much larger than their classical counterparts, so expect bigger X.509 certificates, bigger TLS handshakes, and possible packet fragmentation on legacy network appliances.

Hybrid modes help. For key exchange, combining a classical algorithm with a PQC one is the standard way to get quantum resistance without breaking backward compatibility. For certificates the approach is still settling, so test both ML-DSA and hybrid chains in a sandbox before committing.

### 3. For app developers: stop hardcoding cryptography

If you are an application developer, your biggest contribution to PQC readiness is separating cryptographic logic from business logic. You do not need to learn lattice mathematics. Stop hardcoding algorithm names, key lengths and cipher suites into application code. Use abstracted cryptographic providers and updated TLS libraries, such as OpenSSL 3.5+ or BoringSSL, so you can change cipher suites through configuration instead of rewriting code.

Larger keys also cost more memory and a little more handshake latency. Start benchmarking ML-KEM-768 and ML-DSA in staging now, so you find hardcoded buffer limits before production does.

## Your 12-Month PQC Execution Roadmap

Here is a pragmatic, four-quarter blueprint to move your organization from zero visibility to active PQC pilot deployments.

<a class="diagram only-light" href="/assets/img/blog/2026-12-18-pqc-roadmap-light.svg"><img src="/assets/img/blog/2026-12-18-pqc-roadmap-light.svg" alt="12-month PQC execution roadmap as a grid of quarters by role. Months 1 to 3, govern and discover: the CISO forms a cross-team PQC group and adds PQC roadmap asks to vendor contracts; PKI admins inventory certificates, root CAs and HSMs and confirm HSM firmware paths to ML-DSA; app developers add crypto scanners to CI/CD, flag hard-coded RSA/ECC and draft the CBOM. Months 4 to 6, triage and design: rank assets by data shelf life (Mosca) into a migration backlog; stand up a PQC sandbox CA with ML-DSA test chains and test lifecycle automation; move priority apps behind a crypto abstraction and upgrade to OpenSSL 3.5+. Months 7 to 9, test and benchmark: check fit with NIST, CNSA 2.0 and local rules and lock the Year 2 budget; run hybrid TLS 1.3 through firewalls, load balancers and WAFs to find fragmentation; benchmark ML-KEM-768 memory, CPU, handshake latency and buffer limits. Months 10 to 12, pilot in production (highlighted): publish a PQC readiness scorecard and brief the board on reduced HNDL exposure; pilot post-quantum certificates on an internal channel such as a service mesh or VPN; rotate an algorithm in a pilot by configuration alone, with no redeploy." loading="lazy"></a>
<a class="diagram only-dark" href="/assets/img/blog/2026-12-18-pqc-roadmap-dark.svg"><img src="/assets/img/blog/2026-12-18-pqc-roadmap-dark.svg" alt="12-month PQC execution roadmap as a grid of quarters by role. Months 1 to 3, govern and discover: the CISO forms a cross-team PQC group and adds PQC roadmap asks to vendor contracts; PKI admins inventory certificates, root CAs and HSMs and confirm HSM firmware paths to ML-DSA; app developers add crypto scanners to CI/CD, flag hard-coded RSA/ECC and draft the CBOM. Months 4 to 6, triage and design: rank assets by data shelf life (Mosca) into a migration backlog; stand up a PQC sandbox CA with ML-DSA test chains and test lifecycle automation; move priority apps behind a crypto abstraction and upgrade to OpenSSL 3.5+. Months 7 to 9, test and benchmark: check fit with NIST, CNSA 2.0 and local rules and lock the Year 2 budget; run hybrid TLS 1.3 through firewalls, load balancers and WAFs to find fragmentation; benchmark ML-KEM-768 memory, CPU, handshake latency and buffer limits. Months 10 to 12, pilot in production (highlighted): publish a PQC readiness scorecard and brief the board on reduced HNDL exposure; pilot post-quantum certificates on an internal channel such as a service mesh or VPN; rotate an algorithm in a pilot by configuration alone, with no redeploy." loading="lazy"></a>

The full detail for each quarter follows, but the shape is simple: discover, triage, test, then pilot. By month 12, one production system should be able to swap an algorithm by configuration alone.

### Months 1-3: governance and cryptographic discovery

- **CISO:** Set up a cross-functional PQC working group (Security, Infrastructure, AppSec and Procurement) and update vendor questionnaires to ask for PQC roadmaps.
- **PKI Admins:** Inventory all internal and external certificates, root CAs and hardware security modules (HSMs), and check firmware upgrade paths for ML-KEM and ML-DSA.
- **App developers:** Add automated cryptographic discovery scanners to CI/CD pipelines to flag hardcoded RSA and ECC calls and produce a first CBOM.

### Months 4-6: risk triage and architecture design

- **CISO:** Use Mosca's theorem (X + Y > Z) to rank assets by data shelf life and exposure to HNDL attacks, and turn the result into a prioritized migration backlog. In plain terms, if data must stay secret for X years and migration takes Y years, you are exposed whenever X + Y exceeds Z, the years until a quantum computer can break today's encryption.
- **PKI Admins:** Stand up a dedicated PQC sandbox CA that can issue ML-DSA and hybrid X.509 test certificates, and test certificate lifecycle management (CLM) tools at scale.
- **App developers:** Refactor high-priority applications to use abstracted cryptographic interfaces, and upgrade core TLS libraries (OpenSSL 3.5+, BoringSSL, or current JDK and Go crypto packages).

### Months 7-9: sandbox testing and performance benchmarking

- **CISO:** Review pilot risk assessments, check compliance alignment (NIST, CNSA 2.0 or regional sovereign mandates) and finalize Year 2 budget requests.
- **PKI Admins:** Test hybrid TLS 1.3 handshakes across firewalls, load balancers and WAFs to find MTU fragmentation or legacy appliance incompatibilities.
- **App developers:** Benchmark memory, CPU overhead and handshake latency with ML-KEM-768 in staging, to catch buffer limits and overflows before production.

### Months 10-12: controlled production pilots

- **CISO:** Publish an internal PQC readiness scorecard and brief the board on measurable reductions in HNDL exposure.
- **PKI Admins:** Deploy post-quantum or hybrid certificates on one low-risk, high-value internal channel, such as a service-to-service mesh or an internal VPN.
- **App developers:** Turn on configurable crypto-agility policies in production pilots, to prove that algorithms can be rotated through configuration without redeploying code.

## The bigger picture: crypto-agility as true autonomy

Digital sovereignty is ultimately about control: making sure no external actor, jurisdiction or technological disruption can compromise your core assets. Past cryptographic migrations have taken 10 to 20 years to complete across global infrastructure. By the time organizations finish moving to today's NIST standards, new mathematical breakthroughs or regional cryptographic standards will likely call for the next change.

The organizations that come out strongest won't be the ones that checked a compliance box by 2030. They will be the ones that automated certificate lifecycles and kept a live CBOM, so that swapping an algorithm is a routine configuration change instead of a crisis.

If you do one thing this quarter, find out where your cryptography lives and who controls your keys. Everything else depends on that.

---

*The views in this post are my own.*