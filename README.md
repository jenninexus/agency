<div align="center">

![AI Agent Agency](resources/images/banner.jpg)

# AI Agent Agency ✨

### *Your Virtual Development Team in a High-Rise Penthouse Studio*

[![Framework](https://img.shields.io/badge/Framework-AI%20Agent%20Agency-6b3db5?style=flat-square&labelColor=1a1a2e)](.)
[![License](https://img.shields.io/badge/License-MIT-176079?style=flat-square&labelColor=1a1a2e)](LICENSE)
[![Agents](https://img.shields.io/badge/Agents-Template-9a3652?style=flat-square&labelColor=1a1a2e)](mcp.example.json)

**Enterprise-quality consistency. Zero labor cost. No white backgrounds.**

[Getting Started](#-quick-start) | [Agent Roster](#-agent-roster) | [Configuration](#-configuration) | [Documentation](#-documentation)

</div>

---

## What Is This?

The **AI Agent Agency** is a framework for organizing AI-assisted development around **specialized agent personas**. Instead of one general-purpose AI assistant, you build a team of specialists—each with defined roles, distinct personalities, file ownership, and automated audit protocols.

Think of it as staffing a virtual game studio where every agent has a desk in your penthouse suite, and they *never* approve white backgrounds.

### Where this framework is used

Clone it to build your own team, or carry it inside a project as a **read-only submodule** with that
project's customizations kept beside it. The seven desks in [`agents/`](agents/) are the showcase team
from JenniNexus Studio. Studios with their own characters keep that roster in their own private repo
instead of adding desks here. Contract: [`docs/CONSUMERS.md`](docs/CONSUMERS.md).

> **Using Agency inside another repo?** Cheat sheet: [`docs/CONSUMERS.md`](docs/CONSUMERS.md#cheat-sheet-the-only-commands-you-need)
> — `status`, `sync --commit`, `overlay <Agent>`, `protect`. Customize a desk without forking it:
> `node storage/agency/scripts/consumer.mjs overlay Bloggie`.

### Lore SSOT

**This README section is the one lore pointer other repos link to.**

- **This public repo holds the default/public agents only:** the seven desks in [`agents/*.md`](agents/)
  plus the shared loft attributes in [`docs/STUDIO-VOICE.md`](docs/STUDIO-VOICE.md). Personality,
  role, audit pattern and `### Discord chatVoice (community register)` for those seven are edited
  here and nowhere else.
- **Consumers are read-only.** A project that carries this repo as a submodule never edits or pushes
  inside it. It customizes in the gitignored overlay folder `projects/<project>/` of its checkout and
  moves its pin with [`scripts/consumer.mjs`](scripts/consumer.mjs) `sync`. An overlay names the
  public agent it extends (for example "extends public `agents/Bloggie.md`") and adds only that
  project's paths, audits, scores and lore.
- **Never fork a whole copy of the lore.** An independent roster is that studio's own lore, owned in
  its own repository, and never copied back here.
- Runtime catalogues (Discord faces, `chatVoice` samples in a bot's JSON) are consumers of this lore,
  not second sources. Writing-register routing is the optional
  [Voice Seed](https://github.com/jenninexus/voice-seed) `registry.json`.

**Voice Seed is optional.** Agency is the loft-character prose SSOT. Clone
[Voice Seed](https://github.com/jenninexus/voice-seed) beside this repo only if
you want a register map so résumé voice, Patreon voice, and loft `chatVoice`
stay in separate rooms. Do not add it as a git submodule.

**Theme Designer is optional.** Clone
[Theme Designer](https://github.com/jenninexus/theme-designer) only if you want
a teaching `--brand-accent` to copy into ART-STYLE / CSS. Never `@import` it
(or www-theme-kit). Full walk: [`docs/GETTING-STARTED.md`](docs/GETTING-STARTED.md).

**Bot Seed is optional.** Agency is lore. Clone
[Bot Seed](https://github.com/jenninexus/bot-seed) only if you want a Discord
Gateway greeter / loft *runtime*. Do not add it as a git submodule.

### Why Agent Personas?

| Traditional AI Use | Agent Agency Approach |
|:-------------------|:---------------------|
| One assistant for everything | Specialized experts per domain |
| Context resets each conversation | Persistent protocols and standards |
| Ad-hoc quality checking | Automated weekly audits |
| Unclear responsibilities | Explicit file ownership |
| Inconsistent enforcement | Codified rules with red flags |

---

## The 5 Core Audit Areas

Before building a custom team, start with the five categories that catch 90% of recurring drift:

| # | Audit Area | What It Catches | Starter Agent |
|:--|:-----------|:----------------|:--------------|
| 1 | **Theme & Design Tokens** | Hardcoded hex, missing CSS vars, dark/light mode inconsistency, WCAG contrast | StyleGuard |
| 2 | **Layout & UX** | Broken breakpoints, spacing inconsistency, missing responsive rules, visual hierarchy drift | LayoutArchitect |
| 3 | **Content Quality** | Inconsistent formatting, missing metadata, broken structure, stale copy | ContentEditor |
| 4 | **Media & Assets** | Unoptimized images, wrong aspect ratios, missing lazy loading, broken embeds | AssetManager |
| 5 | **SEO & Performance** | Missing JSON-LD, bad og:image, PageSpeed regressions, uncrawled pages | MetricsGuard |

See `templates/AGENT-TEMPLATE.md` and `mcp.example.json` to build your own team around these areas.

---

## Showcase Team (JenniNexus Studio)

The `agents/` directory includes a fully-built example team from a real production studio. Use these as inspiration — their profiles, audit checklists, and red flags are what yours should look like.

> These are project-inspired showcase agents adapted into public examples. Excellent reference material but not meant to be used as-is. Start from `mcp.example.json` and `templates/AGENT-TEMPLATE.md` instead.

<table>
<tr>
<td align="center" width="130">
<img src="resources/images/agents/vidette-1x1.webp" width="80" height="80" alt="Vidette" onerror="this.style.display='none'"/><br/>
<b><a href="agents/Vidette.md">Vidette</a></b><br/>
<sub>Video &amp; Image Display</sub><br/>
<sub>📅 Monday · 🎨 <code>#66c0f4</code></sub><br/>
<sub><i>"If it's not 16:9, it's not right."</i></sub>
</td>
<td align="center" width="130">
<img src="resources/images/agents/bloggie-1x1.webp" width="80" height="80" alt="Bloggie" onerror="this.style.display='none'"/><br/>
<b><a href="agents/Bloggie.md">Bloggie</a></b><br/>
<sub>Blog &amp; Content Quality</sub><br/>
<sub>📅 Tuesday · 🎨 <code>#FFB020</code></sub><br/>
<sub><i>"Structure is kindness to your reader."</i></sub>
</td>
<td align="center" width="130">
<img src="resources/images/agents/graphviz-1x1.webp" width="80" height="80" alt="GraphViz" onerror="this.style.display='none'"/><br/>
<b><a href="agents/GraphViz.md">GraphViz</a></b><br/>
<sub>Theme &amp; Visual Harmony</sub><br/>
<sub>📅 Wednesday · 🎨 <code>#A563D1</code></sub><br/>
<sub><i>"Investors don't fund white backgrounds."</i></sub>
</td>
<td align="center" width="130">
<img src="resources/images/agents/gamergirl-1x1.webp" width="80" height="80" alt="GamerGirl" onerror="this.style.display='none'"/><br/>
<b><a href="agents/GamerGirl.md">GamerGirl</a></b><br/>
<sub>Game Pages &amp; Platform CTAs</sub><br/>
<sub>📅 Thursday · 🎨 <code>#FF2E88</code></sub><br/>
<sub><i>"Your game page is your pitch deck."</i></sub>
</td>
</tr>
<tr>
<td align="center" width="130">
<img src="resources/images/agents/divinedesign-1x1.webp" width="80" height="80" alt="DivineDesign" onerror="this.style.display='none'"/><br/>
<b><a href="agents/DivineDesign.md">DivineDesign</a></b><br/>
<sub>Layout &amp; Architecture</sub><br/>
<sub>📅 Friday · 🎨 <code>#00D4AA</code></sub><br/>
<sub><i>"Spacing is not decoration. It's structure."</i></sub>
</td>
<td align="center" width="130">
<img src="resources/images/agents/metrica-1x1.webp" width="80" height="80" alt="Metrica" onerror="this.style.display='none'"/><br/>
<b><a href="agents/Metrica.md">Metrica</a></b><br/>
<sub>SEO, Analytics &amp; Performance</sub><br/>
<sub>📅 Saturday · 🎨 <code>#39ff14</code></sub><br/>
<sub><i>"If it's not indexed, it doesn't exist."</i></sub>
</td>
<td align="center" width="130">
<img src="resources/images/agents/vixel-1x1.webp" width="80" height="80" alt="Vixel" onerror="this.style.display='none'"/><br/>
<b><a href="agents/Vixel.md">Vixel</a></b><br/>
<sub>VR/Game Project Site</sub><br/>
<sub>📅 Sunday · 🎨 <code>#FF6B4A</code></sub><br/>
<sub><i>"Pixels don't lie. Fix the mixin."</i></sub>
</td>
<td align="center" width="130">
<sub><br/><b>+ Your Agent</b><br/>Copy the template,<br/>define your domain</sub>
</td>
</tr>
</table>

> **Friday PM:** Implementation day — all agents collaborate to fix flagged issues.

> Public portrait masters use `resources/images/agents/<name>-1x1.webp` and `<name>-16x9.webp`; the table displays the square variant at 80×80. See [`docs/ART-STYLE.md`](docs/ART-STYLE.md) for generation conventions.

See individual agent files in [`agents/`](agents/) for complete profiles, validation checklists, and red flags.

---

## Quick Start

Longer clone walk (template → specialty → `projects/` → optional Voice Seed / Theme Designer → portraits):
[`docs/GETTING-STARTED.md`](docs/GETTING-STARTED.md).

### 1. Clone & Configure

```bash
git clone https://github.com/jenninexus/agency.git
cd agency
cp mcp.example.json mcp.json
cp .vscode/mcp.example.json .vscode/mcp.json
# Edit mcp.json — update studio name, agent domains, file paths.
# Keep mcp.json local; it is gitignored so personal MCP/project paths are not pushed.
```

### 2. Create Your First Agent

```bash
cp templates/AGENT-TEMPLATE.md agents/YourAgent.md
```

### 3. Reference in AI Conversations

```
@GraphViz.md - Review this CSS for theme compliance
@Bloggie.md - Check this blog post structure
@DivineDesign.md - Audit the page layout and UX
```

### 4. Open the Workspace

Copy the workspace template and open it in VS Code:

```bash
cp agency.example.code-workspace agency.code-workspace
```

Open `agency.code-workspace` for the full penthouse studio experience.

### 5. Enable Background Image (Optional)

The workspace includes settings for the `shalldie.background` extension to display agent artwork behind your code.

1. Install the recommended extension when prompted (or search `shalldie.background`)
2. Update the image URL in the workspace file:
   ```json
   "background.customImages": [
     "https://raw.githubusercontent.com/jenninexus/agency/main/resources/images/banner.jpg"
   ]
   ```
   Or use a local path: `file:///path/to/agency/resources/images/banner.jpg`
3. Reload VS Code - you may see a "corrupted" warning (this is normal, click "Don't show again")
4. Add more agent images to `resources/images/` for a slideshow - the extension cycles every 30 seconds

---

## Configuration

All agent metadata, schedules, and coordination rules live in a local registry copied from the public template:

| File | Purpose |
|:-----|:--------|
| [`mcp.example.json`](mcp.example.json) | Public sanitized agent registry template (tracked) |
| `mcp.json` | Local registry for your project (gitignored, copy from `mcp.example.json`) |
| [`.vscode/mcp.example.json`](.vscode/mcp.example.json) | VS Code MCP server entry template (tracked) |
| `.vscode/mcp.json` | Local VS Code MCP server entry (gitignored) |

### Public vs Local Configuration

- Track `mcp.example.json` only when the data is generic, sanitized, and useful to other projects.
- Keep `mcp.json` local for personal paths, private MCP servers, project names, audit outputs, and per-project rosters.
- Track `.vscode/mcp.example.json` as a minimal server stub only.
- Keep `.vscode/mcp.json` local because MCP hosts often need machine-specific paths or environment variables.
- Put project-specific agents and overrides in `projects/<project-name>/`; that directory is gitignored by default.

### Universal Rules (Non-Negotiable)

1. **No white backgrounds** — Light mode uses lavender `#F9F3FB`
2. **CSS variables over hex** — Theme-aware always
3. **No inline styles** — All styling via CSS classes
4. **Test both themes** — Light and dark mode verification
5. **Document changes** — Update agent changelog

### Color Rules

| Context | Allowed | Banned |
|:--------|:--------|:-------|
| Light Background | `#F9F3FB` | `#FFFFFF`, `#FAFAFA`, `#F8F9FA`, `#F7F7F7` |
| Dark Background | `#121218` | Pure black `#000000` |

---

## Project Structure

```
agency/
├── README.md                          # You are here
├── package.json                       # npm run mcp convenience script
├── mcp.example.json                   # Public agent registry template (copy to mcp.json)
├── mcp.json                           # Local populated registry (gitignored)
├── .env.example                       # Environment variable template
├── agency.example.code-workspace      # VS Code workspace (copy to agency.code-workspace)
│
├── .github/
│   └── copilot-instructions.md        # Auto-loaded by GitHub Copilot
│
├── .vscode/
│   ├── mcp.example.json               # VS Code MCP server entry only (copy to .vscode/mcp.json)
│   └── settings.example.json          # Workspace defaults template (copy to settings.json, gitignored)
│
├── agents/                            # Showcase agent profiles (public examples)
│   ├── characters.yaml                # AI image generation prompts (gitignored)
│   ├── Vidette.md                     # Video & Media specialist (Mon)
│   ├── Bloggie.md                     # Blog & Content specialist (Tue)
│   ├── GraphViz.md                    # Theme & Visual specialist (Wed)
│   ├── GamerGirl.md                   # Game pages & platform CTAs (Thu)
│   ├── DivineDesign.md                # Layout & Architecture specialist (Fri)
│   ├── Metrica.md                     # SEO, Analytics & Performance specialist (Sat)
│   └── Vixel.md                       # VR/Game site specialist (Sun)
│
├── projects/                          # Project-specific agent rosters (local only)
│   └── README.md                      # How projects/ works — subdirs are gitignored
│
├── resources/                         # Agent media assets
│   ├── images/
│   │   ├── banner.jpg                 # README header banner
│   │   └── agents/                    # Square portraits for README cards (80×80)
│   │       └── <name>-1x1.webp        # vidette, bloggie, graphviz, gamergirl, …
│   └── video/
│       └── .gitkeep
│
├── docs/                              # Framework documentation
│   ├── GETTING-STARTED.md             # Clone walk + optional Voice Seed / Theme Designer
│   ├── ART-STYLE.md                   # Shared aesthetic + per-agent visual identity
│   ├── STUDIO-VOICE.md                # Shared loft voice
│   ├── AGENT-GUIDE.md                 # Character creation & design guide
│   ├── SCHEDULE.md                    # Weekly audit cadence template
│   ├── WORKFLOW.md                    # Edit + MCP + submodule sync guide
│   └── OPTIMIZATION-IDEAS.md          # IDE/workflow integration strategies
│
├── templates/
│   └── AGENT-TEMPLATE.md              # Blank agent profile template
│
├── examples/
│   ├── StyleGuard.md                  # Full working example agent
│   └── AgentRoster.md                 # Example team roster doc (showcase loft)
│
├── scripts/                           # Audit automation + MCP server
│   ├── mcp-server.js                  # MCP stdio server (zero deps, Node 18+)
│   ├── _audit-common.ps1              # Shared audit utilities
│   ├── audit-template.ps1             # Audit script template
│   └── consumer.mjs                   # Submodule consumer: status · check · sync · protect
│
└── audits/                            # Generated audit reports (gitignored)
    └── .gitkeep
```

---

## Documentation

| Document | Description |
|:---------|:------------|
| [`docs/GETTING-STARTED.md`](docs/GETTING-STARTED.md) | Clone walk: template → specialty → `projects/` → optional Voice Seed / Theme Designer |
| [`docs/AGENT-GUIDE.md`](docs/AGENT-GUIDE.md) | Character creation guide with visual design system |
| [`docs/SCHEDULE.md`](docs/SCHEDULE.md) | Weekly audit schedule and cross-agent coordination |
| [`docs/OPTIMIZATION-IDEAS.md`](docs/OPTIMIZATION-IDEAS.md) | VS Code, Claude Code & workflow integration strategies |
| [`templates/AGENT-TEMPLATE.md`](templates/AGENT-TEMPLATE.md) | Full agent profile template (200+ lines) |
| [`examples/StyleGuard.md`](examples/StyleGuard.md) | Full working example agent with checklists and red flags |
| [`examples/AgentRoster.md`](examples/AgentRoster.md) | Example team roster doc (showcase 7-desk loft) |
| [`docs/ART-STYLE.md`](docs/ART-STYLE.md) | Shared studio aesthetic, per-agent colors, portrait generation conventions |
| [`docs/STUDIO-VOICE.md`](docs/STUDIO-VOICE.md) | Shared loft voice; optional Voice Seed map pointer |
| [`docs/CONSUMERS.md`](docs/CONSUMERS.md) | Read-only submodule contract, overlays, sync and guard |
| [`docs/PUBLIC-LOCAL-SPLIT.md`](docs/PUBLIC-LOCAL-SPLIT.md) | Two-layer pattern: public framework agents vs project-specific overrides in `projects/` |

### Portrait Generation

Agent portraits are generated via AI image APIs. Studio default is [jenninexus/gen-ai](https://github.com/jenninexus/gen-ai) (`GROK_API_KEY` in **that** clone’s `.env` — never commit keys here). Publish square `resources/images/agents/<name>-1x1.webp` and landscape `<name>-16x9.webp` masters; the showcase cards display the square variant at 80×80.

See [`docs/ART-STYLE.md`](docs/ART-STYLE.md) for the shared aesthetic, per-agent accent colors, and prompt conventions. Copy [`agents/characters.yaml.example`](agents/characters.yaml.example) to `agents/characters.yaml` (gitignored) and generate with gen-ai / DALL-E / Midjourney. This repo does not ship a portrait generator script.

---

## Agent Communication Protocol

### Code Comments
```javascript
// @GRAPHVIZ: Theme compliance required - no white backgrounds
// @VIDETTE: Video grid requires 16:9 aspect ratio enforcement
// @GAMERGIRL: Game page needs hero section with platform CTAs
```

### Commit Messages
```bash
git commit -m "[GRAPHVIZ] Updated dark mode glass effects"
git commit -m "[BLOGGIE] Fixed tag system to use anchor tags"
```

### Cross-References
When multiple agents collaborate, use the coordination matrix in local `mcp.json` to identify dependencies.

---

## Advanced Integration

### VS Code Tasks
```json
{
  "label": "Run GraphViz Audit",
  "type": "shell",
  "command": "pwsh -File scripts/audit-template.ps1"
}
```

### Scheduled audits

Use your operating system's scheduler to run the consuming project's audit
from its repository root. Keep generated reports in the project's ignored
audit directory. See the [consumer audit contract](docs/CONSUMERS.md#consumer-audits).

### MCP Integration (Claude Code, Cursor, Zed, Cline)

Copy the public examples, then start the server:

```bash
cp mcp.example.json mcp.json
cp .vscode/mcp.example.json .vscode/mcp.json
```

```bash
node scripts/mcp-server.js   # or: npm run mcp
```

Tools available: `agency_list_agents`, `agency_get_agent`, `agency_get_agent_for_file`, `agency_get_schedule`, `agency_get_rules`.

### GitHub Copilot

`.github/copilot-instructions.md` is auto-loaded by Copilot — no server needed. Agent rules, file ownership, and red flags are injected as context.

### Claude Code Integration

**CLAUDE.md Integration:**
Add agent references to your project's `CLAUDE.md` for automatic context:

```markdown
## Agent Team
- 5 AI agents covering theme, layout, content, assets, and SEO
- Agent profiles: `agents/*.md`
- Agent registry: `mcp.json` (copy from `mcp.example.json`, gitignored)
- MCP server config: `.vscode/mcp.json` (copy from `.vscode/mcp.example.json`, gitignored)
- Audit scripts: `scripts/audit-*.ps1`
- Audit results: `audits/AUDIT_*.md`
```

**Claude Code Skills (Slash Commands):**
Create custom skills in `.claude/commands/` for agent operations:

```
.claude/commands/
├── agent-supervisor.md   # Full audit + health dashboard
├── agent-audit.md        # Quick-run specific agent audit
└── agent-status.md       # Status check without running audits
```

**Direct Agent Invocation:**
```
Read @GraphViz.md and audit src/styles/ for theme compliance
Run the Wednesday audit checklist from @GraphViz.md
@Vidette.md audit the video pages for duplicate script loads
```

**Environment Variables:**
Copy `.env.example` to `.env` and configure paths for your project:
```bash
cp .env.example .env
# Edit .env with your project paths
```

The audit scripts use these paths automatically via `_audit-common.ps1`.

---

## Using as a Submodule

Embed the framework in any project as a **read-only** git submodule. Customizations stay in the
project's gitignored overlay folder; changes to the desks themselves are made in this repo's own
checkout and pulled in with one command. Full contract: [`docs/CONSUMERS.md`](docs/CONSUMERS.md).

### Initial Setup

```bash
git submodule add https://github.com/jenninexus/agency.git storage/agency
node storage/agency/scripts/consumer.mjs protect   # no push URL, refusing pre-push, pre-commit guard
```

### Overlay Pattern

```
storage/agency/agents/GraphViz.md       ← public desk (read-only here)
storage/agency/projects/yourproject/    ← your overlays (gitignored by this repo)
  GraphViz.md                           ← "Extends public agents/GraphViz.md" + project paths, scripts
  generations/                          ← raw portrait output (local only)
```

See [`projects/README.md`](projects/README.md) and [`docs/PUBLIC-LOCAL-SPLIT.md`](docs/PUBLIC-LOCAL-SPLIT.md).

### Updating the Submodule

```bash
# 1. Edit in the agency checkout (never inside a consumer)
cd /path/to/agency
git add <files> && git commit -m "docs(Bloggie): ..." && git push

# 2. In each consuming project
node storage/agency/scripts/consumer.mjs status          # pin vs origin/main, edits, overlays
node storage/agency/scripts/consumer.mjs sync --commit   # fetch, move the pin, commit the gitlink only
```

The pre-commit guard refuses a consumer commit while the submodule has edits or pins a commit that
is not on `origin/main`.

---

## Future Agents (Roadmap)

| Agent | Role | Status |
|:------|:-----|:-------|
| **Codex** | Build System & DevOps | Planned |
| **Tagster** | Tag System Specialist | Planned |
| **Linklord** | External Links & APIs | Planned |
| **Docster** | Documentation Manager | Planned |
| **Testrix** | Testing & QA | Planned |

> Extra portraits in `resources/images/agents/` (if present locally) are **not** extra public agents. The public roster is the seven desks above. Other studio crews live in gitignored `projects/` or a consuming site's own agency tree.

---

## Philosophy

> *"Investors don't fund white backgrounds."* — GraphViz

The AI Agent Agency isn't just organization—it's a mindset:

1. **Specialize** — Create experts, not generalists
2. **Automate** — Weekly audits catch drift before it compounds
3. **Document** — Explicit rules beat implicit assumptions
4. **Coordinate** — Clear ownership prevents conflicts
5. **Iterate** — Add agents as your project grows

---

## Works well with

| Seed | Together |
|---|---|
| [Voice Seed](https://github.com/jenninexus/voice-seed) | Give each agent its own way of speaking. |
| [Bot Seed](https://github.com/jenninexus/bot-seed) | Bring your agents into Discord. |
| [Theme Designer](https://github.com/jenninexus/theme-designer) | Choose colors for your team or project. |
| [Dashboard](https://github.com/jenninexus/dashboard) | Keep a private dashboard beside your agent workspace. |

See all seven on the [public seed network](https://github.com/jenninexus#public-seed-network). Each one works on its own.

---

## Contributing

This framework is designed to be adapted:

- Create and share new agent templates
- Add audit script examples
- Improve documentation
- Share your agent team configurations

---

<div align="center">

MIT — use, fork, customize

If you enjoyed this repo: ✨

[Star this repo](https://github.com/jenninexus/agency) · [Links](https://jenninexus.com/links) · [Patreon](https://www.patreon.com/c/JenniNexus) · [PayPal](https://paypal.me/jenninexus)

Made with 💚 by [Jenni](https://github.com/jenninexus) at [Monofinity Studio](https://github.com/monofinitystudio)

</div>
