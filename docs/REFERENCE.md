# Framework reference

The detail behind the [README](../README.md). New here? Start with [Getting started](GETTING-STARTED.md).

## Why Agent Personas?

| Traditional AI Use | Agent Agency Approach |
|:-------------------|:---------------------|
| One assistant for everything | Specialized experts per domain |
| Context resets each conversation | Persistent protocols and standards |
| Ad-hoc quality checking | Automated weekly audits |
| Unclear responsibilities | Explicit file ownership |
| Inconsistent enforcement | Codified rules with red flags |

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

## Everyday use

### Ask for an agent by name

```
@GraphViz.md - Review this CSS for theme compliance
@Bloggie.md - Check this blog post structure
@DivineDesign.md - Audit the page layout and UX
```

### Agent art behind your code (optional)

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

## Configuration

All agent metadata, schedules, and coordination rules live in a local registry copied from the public template:

| File | Purpose |
|:-----|:--------|
| [`mcp.example.json`](../mcp.example.json) | Public sanitized agent registry template (tracked) |
| `mcp.json` | Local registry for your project (gitignored, copy from `mcp.example.json`) |
| [`.vscode/mcp.example.json`](../.vscode/mcp.example.json) | VS Code MCP server entry template (tracked) |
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
audit directory. See the [consumer audit contract](CONSUMERS.md#consumer-audits).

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

## Portrait Generation

Agent portraits are generated via AI image APIs. Studio default is [jenninexus/gen-ai](https://github.com/jenninexus/gen-ai) (`GROK_API_KEY` in **that** clone’s `.env` — never commit keys here). Publish square `resources/images/agents/<name>-1x1.webp` and landscape `<name>-16x9.webp` masters; the showcase cards display the square variant at 80×80.

See [`docs/ART-STYLE.md`](ART-STYLE.md) for the shared aesthetic, per-agent accent colors, and prompt conventions. Copy [`agents/characters.yaml.example`](../agents/characters.yaml.example) to `agents/characters.yaml` (gitignored) and generate with gen-ai / DALL-E / Midjourney. This repo does not ship a portrait generator script.

## Project Structure

```
agency/
├── README.md                          # Short overview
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
│   ├── REFERENCE.md                   # This page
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

## Future Agents (Roadmap)

| Agent | Role | Status |
|:------|:-----|:-------|
| **Codex** | Build System & DevOps | Planned |
| **Tagster** | Tag System Specialist | Planned |
| **Linklord** | External Links & APIs | Planned |
| **Docster** | Documentation Manager | Planned |
| **Testrix** | Testing & QA | Planned |

> Extra portraits in `resources/images/agents/` (if present locally) are **not** extra public agents. The public roster is the seven desks above. Other studio crews live in gitignored `projects/` or a consuming site's own agency tree.

## Philosophy

> *"Investors don't fund white backgrounds."* — GraphViz

The AI Agent Agency isn't just organization—it's a mindset:

1. **Specialize** — Create experts, not generalists
2. **Automate** — Weekly audits catch drift before it compounds
3. **Document** — Explicit rules beat implicit assumptions
4. **Coordinate** — Clear ownership prevents conflicts
5. **Iterate** — Add agents as your project grows
