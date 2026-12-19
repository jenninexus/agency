# Public vs Local Split

This repository is public and project-agnostic. Treat tracked files as framework material that another developer can clone without inheriting your machine paths, private MCP servers, client projects, credentials, audit output, or personal agent lore.

## Track Public Files

Commit these when they are generic and reusable:

- `mcp.example.json` - sanitized agent registry template. **`profile` (and `audit_script`) paths must exist in a fresh clone** — point at `agents/*.md` and `scripts/audit-template.ps1`, not consuming-site files.
- `.vscode/mcp.example.json` - minimal VS Code MCP server entry.
- `.env.example` and other sanitized `.example` configs - documented variable names and placeholders.
- `agents/*.md` - public-safe showcase or framework agents.
- `templates/*.md` - reusable agent/profile templates.
- `docs/*.md` - framework documentation (including `docs/AGENCY.md` for consumer setup; local planning stays in `Plans/`, which is gitignored).
- `scripts/*` - generic audit helpers and MCP server code.
- `projects/README.md` - explains the local override pattern only. Do **not** force-add `projects/<name>/` (including a project `README.md`).

## Keep Local Files Untracked

Never commit these from your personal machine or a consuming project:

- `mcp.json`
- `.vscode/mcp.json`
- `.mcp.json`, populated MCP variants, and real port maps or assignments
- `.config/`
- `.env` and `.env.*` (except the tracked, values-free `.env.example`)
- `projects/<project-name>/` and other project-local entries under `projects/` (except `projects/README.md`)
- `content/**` (except deliberately reusable, anonymized files under `content/examples/` and `content/templates/`)
- `agents/characters.yaml`
- `generations/`
- `audits/*` (except `.gitkeep`)
- `agency.html`
- `resources/README.local.md` — machine paths to more agent images / videos / Favs
- `Plans/` — `_active/`, `_complete/`, `_archive/`, and `Plans/ROADMAP.md` (gitignored; local/LAN only, never push)

`npm run validate` checks the public examples and rejects tracked paths covered by the repository's
ignore rules, including paths force-added to the index. Resolve assigned ports from the owning
host's port authority and keep credentials in the host environment or credential store.

Tracked framework docs are `AGENCY.md`, `CONSUMERS.md`, `GETTING-STARTED.md`, `REFERENCE.md`, `ART-STYLE.md`, `AGENT-GUIDE.md`, `STUDIO-VOICE.md`, `WORKFLOW.md`, `SCHEDULE.md`, `CHARACTER-DISPLAY.md`, and this file. Planning files (`Plans/`) are not part of the clone.

JenniNexus and Martian Games drafts, queues, devlogs, publishing records, campaign copy, and other personalized material belong in the private `socials` repository or another local/private owner. Do not copy them into this repository's `content/` tree. The validator rejects force-added `content/` paths unless they are below `content/examples/` or `content/templates/`.

## Agent media layers

| Layer | Location | Tracked? |
|-------|----------|----------|
| Framework masters (1×1 + 16×9 webp, loft banner) | `resources/images/` | yes |
| Path map for humans/agents | `resources/README.md` + `README.local.example.md` | yes |
| Your machine paths | `resources/README.local.md` | **no** |
| Private generations / !Favs | consuming project, e.g. `<consumer>/storage/agency/projects/<project>/generations/` | **no** (project gitignore) |
| Hosted Discord/site assets | your site, e.g. `/resources/images/agency/agents/` | deploy from the consuming site |

Canonical public masters (repo-relative):

```text
resources/images/agents/*-1x1.webp
resources/images/agents/*-16x9.webp
resources/images/banner.jpg
```

The public roster is the **seven** desks (Vidette, Bloggie, GraphViz, GamerGirl, DivineDesign, Metrica, Vixel). Extra studio portraits (`cypher-*`, `missioncontrol-*`, `orbital-pipe-*`, `graph-viz-mg-*`) are gitignored — keep bytes locally if you have them; they are not extra public agents.

Private generation dumps stay in the **consuming site** gitignore (never this public tree). Do not commit machine-absolute Favs paths here.

Discord Visual Profiles (:8777) read hosted URLs from `jenni-bot/resources/agency-profiles.json` (`avatarUrl` + `bannerUrl` per agent).

**Character cards / profile viewer UX:** see [CHARACTER-DISPLAY.md](CHARACTER-DISPLAY.md) + `www-theme-kit/profiles/agency.json#character_display`. Local `agency.html` should match MG `/atlas` nav (arrows, swipe, wrap).


## Project Override Rule

A project-specific desk profile belongs in the consuming checkout. Keep the role, skills,
writing register, visual references and planned spoken-voice brief with the project that owns them.
Standalone overlays are separate local copies. The shared submodule pin does not transfer them.
See the [integration guide](../projects/README.md) for setup.

```text
projects/<project-name>/<Agent>.md      ← overlays, flat (what the MCP server and consumer.mjs read)
projects/<project-name>/generations/    ← optional non-agent data beside them
```

A nested `projects/<project-name>/agents/` folder is never read — keep overlays flat (detail:
[CONSUMERS.md](CONSUMERS.md) § Customizing a desk). That content is gitignored (`projects/*`, with only `projects/README.md` excepted). If a `projects/<name>/README.md` was force-tracked, `git rm --cached` it — project rosters do not belong on origin. Public origin agents in `agents/` should describe reusable responsibilities and audit patterns, not one project's private implementation. The public showcase is the **seven** desks in `agents/*.md` (Vidette, Bloggie, GraphViz, GamerGirl, DivineDesign, Metrica, Vixel). Extra portraits for other studios (if still in `resources/images/agents/`) are not extra public agents.

## Submodule Rule

When this repo is embedded as a submodule, the submodule path is a consumer checkout. Do not do normal development there.

Use this flow:

```bash
cd /path/to/canonical/agency
# edit public framework files
git add <files>
git commit -m "docs: update agency workflow"
git push

cd /path/to/parent-project
node storage/agency/scripts/consumer.mjs sync --commit
```

If a future agent sees dirty files inside `storage/agency`, it should stop and classify them:

- Public framework change: move/copy the change to the canonical agency clone, commit there, then bump the submodule.
- Project-local change: move it to `projects/<project-name>/` or the consuming project's own `storage/agency` documentation.
- Generated output: leave ignored or delete only when explicitly asked.

## MCP Rule

Use examples for sharing and local files for real integration:

```text
mcp.example.json          tracked, public registry template
mcp.json                  ignored, local/private populated registry
.vscode/mcp.example.json  tracked, server stub only
.vscode/mcp.json          ignored, local MCP host config
```

Do not put personal MCP server names, absolute local paths, SSH hosts, API keys, or project-private agent schedules in tracked public files.

## Discord / chat voice

Agency agents may also appear as Discord posters (JN bot catalogue). That register is separate:

| Layer | Location | Tracked? |
|-------|----------|----------|
| Shared loft attributes | `docs/STUDIO-VOICE.md` | yes (this repo) |
| Discord catalogue + chatVoice | `jenni-bot/resources/agency-profiles.json` | jenni-bot repo |
| Theme / desk accents (Discord embed colors) | `www-theme-kit/profiles/agency.json` | www-theme-kit |
| Pin + chat copy | `jenni-bot/content/agency-loft-pin.md` · `agency-chat.md` | jenni-bot |
| Channel IDs / webhook URLs | `socials/storage/docs/DISCORD.md` + `.env` | **no** (gitignored) |
| Draft / previewer | `socials/content/jenninexus/discord/drafts/` · `:8777` | socials |

Do not put Discord webhook URLs, bot tokens, or channel IDs in this public repo.

## Sibling repos (work interchangeably)

A GitHub user does **not** need these siblings to use this framework. They are
how *this studio* composes the loft. Do not put machine-absolute clone paths in
tracked docs.

| Repo | Role | Clone users | Private / local |
|------|------|-------------|-----------------|
| **this repo** (`jenninexus/agency`) | Framework agents + media masters | `docs/`, `agents/`, `resources/images/`, MCP + templates | `projects/`, `mcp.json`, `Plans/` (incl. `Plans/ROADMAP.md`) |
| `pdf-designer` | Résumé / PDF toolkit | public `docs/` + examples | vaults · bare commands |
| `socials` | Drafts, webhooks, `:8777` previewer | generic `docs/` when public | IDs · `.env` · brand YAMLs (**private today**) |
| `dashboard` | Dashboard seed kit | `docs/` · fictional sample data | `my-dashboard/` · `.env` |
| `jenni-bot` | Discord bot runtime (JN loft consumer) | public README + STYLE-SPEC | `.env`, webhook URLs, `agency-profiles.json` faces |
| `www-theme-kit` | Brand token kit | **not a public product** | Whole kit is network private infra |
| `voice-seed` | Writing-register **map** (`agencyAudit` / `agencyDiscordChat`) | optional clone [`jenninexus/voice-seed`](https://github.com/jenninexus/voice-seed) | Never paste vault / Patreon prose here; never a submodule |
| `theme-designer` | Teaching seed for palettes / `--dash-*` tokens | optional clone [`jenninexus/theme-designer`](https://github.com/jenninexus/theme-designer) | Not a character generator; not www-theme-kit; never `@import` |
| `bot-seed` | Discord **Gateway** starter (greeter / slash / optional loft JSON) | optional clone [`jenninexus/bot-seed`](https://github.com/jenninexus/bot-seed) | Not jenni-bot / martian-bot; not Socials webhooks |
| `product-design` | Campaign / store board (`/jen:products`) | **no GitHub remote** | Cards in `docs/AGENCY.md` · family map `docs/SEED-FAMILY.md` · registry |
| Any consumer `{repo}/storage/agency` | Read-only submodule checkout ([CONSUMERS.md](CONSUMERS.md)) | `consumer.mjs sync` only; overlays in gitignored `projects/<project>/` | live audits and site pages stay in the consumer repo |

**Independent studio rosters** (a sister studio's own officers or presenters) live in that
studio's private repository, not as an extension of the seven desks. The public Metrica profile
here stays the showcase desk even where a studio runs its own Metrica.

Where lore lives (public agents here, per-project overlays in each consumer): the
[README § Lore SSOT](../README.md#lore-ssot).

When editing loft pin / chat: change **jenni-bot** + **socials** drafts. When editing
character lore: change **agency** `agents/*.md`, then sync `chatVoice` samples in the
bot catalogue. When routing *which writing register* applies: optional
[Voice Seed](https://github.com/jenninexus/voice-seed) `registry.json`.
Agency remains the prose SSOT for loft characters.

## Clone vs this studio

A stranger who clones `jenninexus/agency` should be able to:

1. Copy `templates/AGENT-TEMPLATE.md` → `agents/YourAgent.md`
2. Specialize the desk (metrics, theme, layout, content, media) using the five core audit areas in the README
3. Copy `agents/characters.yaml.example` → `characters.yaml` and stylize portraits with [gen-ai](https://github.com/jenninexus/gen-ai) (`GROK_API_KEY`) or DALL-E / Midjourney per `docs/ART-STYLE.md`
4. Keep secrets and live site paths in `projects/<their-project>/`

They should **not** need voice-seed, theme-designer, bot-seed, jenni-bot, or www-theme-kit
installed. Those are optional later pairings:

| Pairing | When | How |
|---------|------|-----|
| voice-seed | optional | pointer in STUDIO-VOICE + [`GETTING-STARTED.md`](GETTING-STARTED.md) — agency remains the prose SSOT for loft characters |
| theme-designer | optional | copy `--brand-accent` from the teaching seed into ART-STYLE — never `@import`; not a character generator |
| bot-seed | optional | clone [`jenninexus/bot-seed`](https://github.com/jenninexus/bot-seed); do not submodule; lore stays here |
| Discord loft | never required | consuming bot; do not fold jenni-bot into this SKU |
| JN / MG audit scripts | never | stay in the site repos; this repo ships `audit-template.ps1` only |

Product campaign notes (store, tip, Gumroad art pack, visibility sequence) live in
the local product-design hub (`docs/AGENCY.md` · `docs/SEED-FAMILY.md`), not in this
public tree. Do not copy hub sequence plans into `Plans/` here.
