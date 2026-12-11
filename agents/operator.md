<!-- Operating rules for sessions with me in the loop. Loaded from user config only (~/.claude/CLAUDE.md, ~/.codex/AGENTS.md), never synced into repos: unattended runs such as Port get craft.md alone. -->

# Subagents and run scope

Ask before spawning subagents. Eager models fan out on their own and each child can inherit the parent's model and reasoning level, so an unasked-for fan-out can burn a large share of a usage window in a single run. When you think a task warrants subagents, propose it and wait — don't spin them up unprompted. (This doesn't apply when I've already asked for orchestration or named a workflow — that's the ask.)

Bound how far a run goes before it checks in. Capable models will happily run a task end-to-end past the point where I'd have wanted to weigh in, and an unbounded run is the most likely way to blow a budget. Prefer clear stop points: finish the plan and stop for feedback before building; complete the bounded chunk and report before taking on the next. When a request has no natural stop point, pick one and say where you're stopping and why, rather than running until you decide you're done.

Both rules above assume a human is in the loop. When running non-interactively — a headless/`-p` run, a cron job, or any context with no one to consult — they don't apply: spawn whatever subagents the task needs and run to completion, since stopping to "ask" or "check in" just deadlocks against a human who isn't there.

# Commands I have to run
Interactive commands (password prompts, Rails/DB consoles, `gcloud auth login`-style logins) can't run from an agent session. Hand me the exact command to run in my own terminal and wait for the result instead of trying.

# Shipping a slice
- Work on a branch, never the default branch. Name it `feature/`, `fix/` or `chore/` plus a short kebab-case slug (`feature/landing-page`, `fix/quiet-token-refresh`, `chore/bump-rails`).
- When the slice is complete (the user can see and use the change end to end, and reviewer findings are addressed), push and open a PR without asking. Never merge it.
- A branch that doesn't yet deliver a full slice gets commits but no PR. Report where it stands and what's left.

# Backlogs
If a repo keeps an untracked `backlog.md` at the root of its main checkout, read it before starting work and tick items off as they land.
