# Systems Design Resources

Curated, high-trust sources for systems design **interview** prep. Knowledge in lessons is drawn from here, not from memory.

## Knowledge

- [Book: _Designing Data-Intensive Applications_ — Martin Kleppmann (O'Reilly)](https://www.oreilly.com/library/view/designing-data-intensive-applications/9781491903063/)
  The single best book for distributed-systems fundamentals: replication (single-leader / multi-leader / leaderless), partitioning (sharding) & hot spots, transactions, consistency. Use for: any "why does this tradeoff exist" depth question. Dense — read the chapter that matches the lesson, not cover-to-cover.

- [Course/Book: _System Design Interview_ Vol. 1 & 2 — Alex Xu (ByteByteGo)](https://bytebytego.com/courses/system-design-interview/scale-from-zero-to-millions-of-users)
  The canonical interview-shaped resource. Chapter 1 ("Scale From Zero to Millions of Users") is the backbone of the whole field. Use for: the scaling ladder, back-of-envelope estimation, and worked designs (URL shortener, news feed, chat, etc.). Visual and pattern-oriented.

- [Site: _System Design in a Hurry_ — Hello Interview](https://www.hellointerview.com/learn/system-design/in-a-hurry/introduction)
  Built by ex-Meta/Amazon hiring managers; tuned to how interviews are actually scored in 2026. Use for: the delivery framework (how to structure the 45 minutes), the "core concepts" cheat-sheets, and what interviewers reward vs penalize. Has AI mock-interview practice.

- [Repo: _The System Design Primer_ — Donne Martin (GitHub)](https://github.com/donnemartin/system-design-primer)
  Free, comprehensive, heavily-linked open-source study guide with flashcards and worked exercises. Use for: a broad index of every component (load balancing, CDN, caching strategies, SQL vs NoSQL) with links out to the original engineering blog posts.

- [Latency reference: "Latency Numbers Every Programmer Should Know" — Jeff Dean / interactive by Colin Scott](https://colin-scott.github.io/personal_website/research/interactive_latency.html)
  Use for: back-of-envelope estimation. Memorize the order-of-magnitude numbers (L1 cache ~1ns, RAM ~100ns, SSD ~100µs, network round-trip within a region ~0.5ms, cross-continent ~150ms).

- [Site: Hello Interview — "Caching for System Design Interviews"](https://www.hellointerview.com/learn/system-design/core-concepts/caching)
  Interview-shaped treatment of caching: patterns, invalidation, eviction, and the stampede — framed by what interviewers actually probe. Use for: Lesson 2 (caching) and any read-heavy design.

- [Whitepaper: AWS — "Database Caching Strategies Using Redis"](https://docs.aws.amazon.com/whitepapers/latest/database-caching-strategies-using-redis/caching-patterns.html)
  Authoritative reference on cache-aside / read-through / write-through / write-back and their tradeoffs. Use for: precise pattern definitions.

- [Free notes: timilearning — "DDIA Chapter 5: Replication"](https://timilearning.com/posts/ddia/part-two/chapter-5/)
  Faithful, free chapter-by-chapter summary of DDIA's replication chapter. Use for: a no-paywall first pass before/instead of the book on single-leader replication, lag anomalies, and failover.

- [Worked design: Alex Xu — "Design a URL Shortener" (System Design Interview Vol. 1, ch. 8)](https://bytebytego.com/courses/system-design-interview/design-a-url-shortener)
  Canonical interview walkthrough of the URL-shortener problem: estimation, base62 key generation, and the architecture. Use for: case-study practice and key-generation tradeoffs.

- [Worked design: Hello Interview — "Design a URL Shortener Like Bitly"](https://www.hellointerview.com/learn/system-design/problem-breakdowns/bitly)
  A second, delivery-focused take on the same problem. Use for: how to sequence the answer and what depth interviewers reward.

## Wisdom (Communities)

- [r/ExperiencedDevs](https://www.reddit.com/r/ExperiencedDevs/) and [r/cscareerquestions](https://www.reddit.com/r/cscareerquestions/)
  Use for: real interview debriefs, "what they actually asked at Company X," and feedback on whether your reasoning would fly.
- [Hello Interview — Guided Practice (AI mock interviews)](https://www.hellointerview.com/practice/overview)
  Use for: a tight feedback loop — practice delivering a design out loud and get scored. Closest thing to a real rep before the real thing.
- [Exponent / Pramp-style peer mock interviews](https://www.tryexponent.com/practice)
  Use for: live peer mocks once the fundamentals are in place — wisdom comes from being challenged in real time.

## Gaps
- No source yet vetted specifically for **multi-region / geo-distribution** depth beyond DDIA's replication chapters — find a focused talk or blog (e.g. AWS/Google SRE writeups, "active-active" case studies) when that lesson arrives.
- Community preference not yet stated by the user (online vs peer mocks vs none) — confirm before pushing a specific community.
