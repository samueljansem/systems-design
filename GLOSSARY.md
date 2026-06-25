# Systems Design Glossary

The canonical language for this workspace. Every lesson, reference, and quiz uses these terms. Grows as concepts are taught and demonstrated; definitions are revised in place as understanding deepens.

## Scaling

**Horizontal scaling**:
Adding more machines that share the load behind a load balancer. The path to millions of users.
_Avoid_: scaling out (acceptable alias), adding power

**Vertical scaling**:
Making one machine bigger (more CPU/RAM). Simple, but hard-ceilinged and still a single point of failure.
_Avoid_: scaling up

**Load balancer**:
A component that spreads incoming requests across many web servers and hides the failure of any one.
_Avoid_: reverse proxy (related, not synonymous)

**Stateless (web tier)**:
A server holding no per-user session, so any server can serve any request. The prerequisite for horizontal scaling.
_Avoid_: sessionless

**Single point of failure (SPOF)**:
A component whose failure takes the whole system down. Redundancy removes it.

**Read-heavy / write-heavy**:
A workload dominated by reads (cured by *copies*) or by writes (cured by *splits*).

## Read path (copies)

**Replication**:
Keeping copies of the same data on multiple nodes; typically one primary takes writes while replicas serve reads and stand by for failover.
_Avoid_: mirroring, backup

**Read replica**:
A read-only copy of the database that serves reads to relieve the primary.
_Avoid_: slave (deprecated), secondary

**Cache**:
A faster, smaller copy of data kept close to the work — to serve hot reads and deduplicate expensive computation.

**Cache-aside**:
The default caching pattern: the app checks the cache, on a miss reads the DB and fills the cache, and invalidates the key on writes.
_Avoid_: lazy loading (acceptable alias)

**TTL (time-to-live)**:
An expiry set on a cached key that bounds how stale it can get.

**Cache invalidation**:
Removing or refreshing a cached key because the underlying data changed — a *correctness* concern. Distinct from eviction.
_Avoid_: cache busting

**Eviction**:
Removing a cached key because the cache is full — a *memory-pressure* concern. Default policy is LRU (least recently used).
_Avoid_: expiry (that is TTL)

**CDN (content delivery network)**:
Edge servers that cache static content near users to cut latency.

## Replication & consistency

**Leader (primary)**:
The single node that accepts writes in single-leader replication and streams changes to followers.
_Avoid_: master

**Follower (replica)**:
A node that applies the leader's replication log and serves reads; a read replica.
_Avoid_: slave, secondary

**Asynchronous replication**:
The leader acknowledges a write immediately and copies to followers in the background — fast, but acked writes can be lost on failover. The default.

**Synchronous replication**:
The leader waits for a follower to confirm before acknowledging the client — durable, but a slow follower blocks all writes.

**Replication lag**:
The delay between a write reaching the leader and becoming visible on a follower. The source of the three read anomalies.

**Read-your-writes consistency**:
A guarantee that a user always sees their own most recent write.
_Avoid_: read-after-write (acceptable alias)

**Monotonic reads**:
A guarantee that successive reads never move backward in time (never newer-then-older).

**Consistent prefix reads**:
A guarantee that writes are observed in the order they happened (preserves causal order).

**Failover**:
Promoting a follower to leader when the leader fails, and redirecting writes to it.

**Split brain**:
A failure in which two nodes both believe they are leader and both accept writes; prevented by majority-quorum election plus an epoch/generation number.

## Write path (splits)

**Sharding**:
Splitting data across multiple database nodes by a shard key, to scale writes and storage beyond one node.
_Avoid_: horizontal partitioning (formal synonym), partitioning (use interchangeably here)

**Shard key (partition key)**:
The attribute that decides which node a row lives on. A good one has high cardinality, even access, and query locality; a poor one creates hot spots.

**Range partitioning**:
Sharding by contiguous key ranges. Enables efficient range scans but skews when keys are sequential (timestamps, auto-IDs).

**Hash partitioning**:
Sharding by the hash of the key, spreading load evenly but losing efficient range scans. Here hashing *distributes* a key — it does not *generate* one.

**Hot spot**:
A single shard or key that receives a disproportionate share of traffic (skew), defeating the point of sharding.

**Consistent hashing**:
Mapping keys and nodes onto one ring so a key is owned by the next node clockwise; adding/removing a node moves only ~1/N of keys instead of nearly all.

**Virtual node**:
One physical node placed at many positions on the consistent-hashing ring, so load spreads evenly rather than depending on lucky placement.

**Message queue**:
A buffer that decouples producers from consumers, letting slow or spiky work be processed asynchronously by workers.
_Avoid_: broker (broader term)

**Eventual consistency**:
A guarantee that copies converge to the same value over time, though a read may see a stale value in the meantime.
_Avoid_: weak consistency

## Encoding, hashing & redirects

**Encoding**:
A reversible, key-less change of data representation (e.g. base62, hex). Preserves the information; creates no uniqueness of its own.

**Hashing**:
A one-way, deterministic map from any-size input to a fixed-size digest (SHA-256, MD5). Same input → same output, but different inputs can collide.

**Collision**:
Two different inputs producing the same output (key or digest). Inevitable when mapping many inputs into fewer outputs (pigeonhole principle).

**Random ID generation**:
Producing a key from a secure random source — unguessable and not reversible, with uniqueness only probabilistic (so check-and-retry on collision).

**Encryption**:
A reversible transformation that requires a secret key; its purpose is confidentiality, not shortening. Unlike encoding, which needs no key.

**Base62**:
Encoding a key with the 62 URL-safe symbols a–z, A–Z, 0–9. Preferred over base64, whose extra `+` and `/` aren't URL-safe.

**Key Generation Service (KGS)**:
A service that pre-generates unique short keys offline and hands them out on request, guaranteeing collision-free keys.

**301 redirect (permanent)**:
A redirect the browser caches, so repeat visits skip the service — less load, but no analytics on those repeats.

**302 redirect (temporary)**:
A redirect that routes every visit through the service — enables click analytics, at the cost of more traffic.

## Estimation

**QPS (queries per second)**:
The throughput measure interviews reason in. Average ≈ daily ops ÷ ~100,000 (seconds/day); peak ≈ ×2–10.

## Async & queues

**Idempotency**:
A consumer producing the same result whether it processes a message once or many times — the antidote to at-least-once delivery (track processed IDs, skip duplicates).

**At-least-once delivery**:
The default queue guarantee: a message is delivered one or more times (never lost, possibly duplicated). "Exactly-once" in practice = at-least-once + idempotency.

**Back-pressure**:
The condition where producers outpace consumers and the queue grows unbounded; handled by bounding length, alerting on lag, and scaling consumers.

## Geo-distribution & consistency

**Multi-leader replication**:
A write leader per region, giving fast local writes but cross-region write conflicts to resolve.

**Leaderless replication**:
Any replica accepts reads and writes (Dynamo/Cassandra); consistency is tuned with quorums.

**Quorum (R + W > N)**:
With N replicas, writing to W and reading from R; if R + W > N the read and write sets overlap, so a read always sees the latest write.

**CAP theorem**:
During a network partition you must choose consistency or availability — not both.

**PACELC**:
Extends CAP: if Partition, choose A or C; Else, trade Latency vs Consistency on every request — the everyday multi-region tradeoff.

## Interview process

**Functional requirements**:
What users can do — "users should be able to…" statements; the core features.

**Non-functional requirements**:
Qualities the system must have — "the system should be… (available / low-latency / read-heavy)". These steer which scaling tools you reach for.
