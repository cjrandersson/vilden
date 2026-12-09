# Sibyl corpus

Purpose: identify emerging public-interest opportunities and produce findings
that another person or system can inspect, challenge, and implement.

## Evidence model

- Signal = observation, source URL, locator, date, collection method, coverage.
- Claim = one checkable proposition, scope, supporting signal IDs, contrary
  evidence, status, and the observation that would change the status.
- Origin = the underlying document, event, dataset, or measurement. Several
  reports can share one origin. Keep independent observations distinguishable.
- Decision = beneficiary, available action, baseline, success criterion,
  failure criterion, and unresolved dependency.

## Operating principles

1. Use attention to discover leads. Assess credibility through provenance,
   independence, and direct support. Also inspect a low-visibility source
   close to the affected people. Record which populations the search misses.
2. Keep the index separate from the evidence. Follow a handbook entry to the
   original case. Record an inaccessible source as unavailable and narrow any
   conclusion that depends on it.
3. Translate opportunity claims into observable outcomes. Identify who gains,
   who does the recurring work, and who pays to maintain it. Revenue can
   support delivery. Public benefit requires its own measure.
4. Separate the research record, worker workspace, execution backend, and
   delivery channel. Preserve claim IDs and citations when crossing boundaries.
   Add a worker only when its output can change a decision or expose an error.
5. Specify portability at three levels: readable artifact, replaceable runtime,
   viable target machine. Test each independently. Record reuse terms before
   proposing third-party code as an implementation dependency.
6. Validate at the level where the claim can fail. A schema checks structure.
   A source checks attribution. A comprehension task checks what a reader
   understood. Passing one check leaves the others open.
7. Give consequential relationships a subject, verb, object, and source.
   Keep the relationship stable across prose, diagram, and interface.
   Use typography for hierarchy and reserve visual emphasis for a named purpose.

## Regression example

Given: a committee decides a matter using a consultation report.
Valid: committee —decides→ matter; report —informs→ decision.
Reject: report —decides→ matter, even if its PDF link works.
Reader check: ask “How was the decision made?” Score both the actor and the
report's role against the original record. Use the same question for text
and diagram readers.

## Source index

Discovery: github.com/mvanhorn/last30days-skill
Curation: github.com/trimstray/the-book-of-secret-knowledge
Opportunity cases: github.com/XiaomingX/ai-money-maker-handbook
Inference: github.com/magnitudedev/magnitude
Coordination: github.com/ruvnet/ruflo
Workspaces: github.com/nightly-labs/openbot
Delivery: github.com/langbot-app/LangBot
Semantic visualization: github.com/tt-a1i/archify
Visual rules: github.com/VoltAgent/awesome-design-md

Basis: maintainer documentation reviewed 2026-12-09. These are mutable
repository references. Pin the relevant revision for implementation or replay.
