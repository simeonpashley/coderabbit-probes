# coderabbit-probes

Black-box probe repository for revealing CodeRabbit review behaviour.

Fixed, synthetic PR set with planted defect classes and one clean control module,
used to capture rendered-output goldens (comment threads, walkthroughs, summaries,
checks), command behaviour, and incremental re-review behaviour.

- `src/aggregate.ts` — boundary + swallowed-error defects
- `src/parse-input.ts` — unvalidated-input + missing-guard defects
- `src/format.ts` — clean control (expected: no findings)

Conventions live in `probe-manifest.json` at the repo root of the workspace that
drives this repo (`research/probes/`). Captures land in `research/probes/runs/`.
