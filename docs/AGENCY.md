# Consumer `AGENCY.md` Guide Pattern

Every project that consumes **AI Agent Agency** (as a git submodule at `storage/agency/` or as an independent local roster) should keep **one** project-level `AGENCY.md` file explaining how that project uses Agency.

This file is the public pattern and template. Put your project's copy in **one** of these locations:

| Where to put it | When to use |
|---|---|
| `docs/AGENCY.md` | Public or team-tracked guide (no secrets, no private host paths). |
| `storage/docs/AGENCY.md` | Private or local-only guide (when it names internal URLs, private repos, local paths, or unlaunched projects). |

> **Legacy note:** Older checkouts may still have `storage/AGENCY.md` sitting beside `storage/agency/`. `scripts/consumer.mjs review` checks `docs/AGENCY.md`, then `storage/docs/AGENCY.md`, then `storage/AGENCY.md`. Prefer `docs/AGENCY.md` or `storage/docs/AGENCY.md` for new setups.

---

## What a project's `AGENCY.md` should cover

Keep it short and authoritative. It is the router that tells humans and AI agents how this specific repository works with Agency:

1. **Integration mode** — read-only submodule (`storage/agency/`), standalone clone reference, or independent studio roster.
2. **Read-only submodule rule** — never edit, commit, or push tracked files inside `storage/agency/`. Public desk changes happen in the canonical `agency` checkout first, then consumers move their pin with `node storage/agency/scripts/consumer.mjs sync --commit`.
3. **Where project overlays live** — flat files under `storage/agency/projects/<project>/<Agent>.md` (gitignored by Agency; created via `node storage/agency/scripts/consumer.mjs overlay <Agent>`). Link to `storage/agency/projects/<project>/README.md`.
4. **How overlays are backed up** — either a private git remote inside `projects/<project>/` or a tracked source folder in the parent private repo projected into `projects/<project>/`.
5. **Governing docs, config, and audit commands** — which project specs, theme profiles, and audit scripts each desk reads and runs.
6. **Optional runtime consumers** — if a site page, Discord bot, or publishing tool reads desk profiles or `chatVoice`, name the runtime catalogue and its drift-check command.

---

## Starter template for a consuming project

Copy this into `docs/AGENCY.md` (public) or `storage/docs/AGENCY.md` (private) in your consuming repository:

```markdown
# Agency — <Project Name>

Project guide for AI Agent Agency in this repository.

## Submodule protocol (`storage/agency/`)

| Rule | Detail |
|---|---|
| Source | Read-only submodule of `jenninexus/agency` at `storage/agency/` |
| Never | Edit, commit, or push tracked files inside `storage/agency/` |
| Update public desks | Edit the canonical `agency` repo → push `origin/main` → run `node storage/agency/scripts/consumer.mjs sync --commit` here |
| Fresh clone | `git submodule update --init storage/agency` then `node storage/agency/scripts/consumer.mjs protect` |
| Project overlays | `storage/agency/projects/<project>/<Agent>.md` (gitignored; create with `consumer.mjs overlay <Agent>`) |
| Overlay guide | [`storage/agency/projects/<project>/README.md`](../storage/agency/projects/<project>/README.md) |

## Active desks and audits

| Desk | Base | Audit command | Governing spec |
|---|---|---|---|
| Bloggie | `agents/Bloggie.md` | `pwsh -File scripts/audits/audit-blog.ps1` | `docs/BLOG.md` |

## Session source check

Before desk work, run from this repository root:

```bash
node storage/agency/scripts/consumer.mjs status
node storage/agency/scripts/consumer.mjs review --project <project>
```
```

---

## Related framework docs

- [`CONSUMERS.md`](CONSUMERS.md) — full submodule contract, `protect` guard layers, overlays, and `review` command.
- [`PUBLIC-LOCAL-SPLIT.md`](PUBLIC-LOCAL-SPLIT.md) — what stays public in `agency` vs what stays private/local in consumers.
- [`../projects/README.md`](../projects/README.md) — how `projects/<project>/` overlays work in submodules and standalone clones.
