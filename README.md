<div align="center">

![AI Agent Agency](resources/images/banner.jpg)

# AI Agent Agency ✨

**Give every part of your project its own AI specialist.**

[![Framework](https://img.shields.io/badge/Framework-AI%20Agent%20Agency-6b3db5?style=flat-square&labelColor=1a1a2e)](.)
[![License](https://img.shields.io/badge/License-MIT-176079?style=flat-square&labelColor=1a1a2e)](LICENSE)
[![Agents](https://img.shields.io/badge/Agents-Template-9a3652?style=flat-square&labelColor=1a1a2e)](mcp.example.json)

</div>

One AI assistant for everything drifts. Agency splits the work into a small team of agents, each with a role, a personality, files to look after and a weekly checklist. Copy the template to make your own, or start from the seven below.

| <img src="resources/images/agents/vidette-1x1.webp" width="80" alt="Vidette"> | <img src="resources/images/agents/bloggie-1x1.webp" width="80" alt="Bloggie"> | <img src="resources/images/agents/graphviz-1x1.webp" width="80" alt="GraphViz"> | <img src="resources/images/agents/gamergirl-1x1.webp" width="80" alt="GamerGirl"> | <img src="resources/images/agents/divinedesign-1x1.webp" width="80" alt="DivineDesign"> | <img src="resources/images/agents/metrica-1x1.webp" width="80" alt="Metrica"> | <img src="resources/images/agents/vixel-1x1.webp" width="80" alt="Vixel"> |
|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| **[Vidette](agents/Vidette.md)** | **[Bloggie](agents/Bloggie.md)** | **[GraphViz](agents/GraphViz.md)** | **[GamerGirl](agents/GamerGirl.md)** | **[DivineDesign](agents/DivineDesign.md)** | **[Metrica](agents/Metrica.md)** | **[Vixel](agents/Vixel.md)** |
| Video and images | Blog and content | Theme and color | Game pages | Layout | SEO and speed | VR and game sites |

## Quick start

```bash
git clone https://github.com/jenninexus/agency.git
cd agency
cp mcp.example.json mcp.json                       # your studio name, agents and file paths
cp templates/AGENT-TEMPLATE.md agents/YourAgent.md
```

Then ask your AI tool: `@YourAgent.md, review this page`. Your `mcp.json` stays on your computer.

## Docs

| Read | For |
|---|---|
| [Getting started](docs/GETTING-STARTED.md) | The full walk from template to your first agent |
| [Framework reference](docs/REFERENCE.md) | Audit areas, configuration, editor and MCP setup, project structure |
| [Use it inside another repo](docs/CONSUMERS.md) · [Consumer `AGENCY.md` pattern](docs/AGENCY.md) | Read-only submodule, per-project `AGENCY.md` guide, overlays, updates |
| [Character guide](docs/AGENT-GUIDE.md) · [Art style](docs/ART-STYLE.md) · [Studio voice](docs/STUDIO-VOICE.md) | Personality, portraits and how the team talks |
| [Weekly schedule](docs/SCHEDULE.md) · [Example agent](examples/StyleGuard.md) | Who checks what, and a finished profile |

### Lore SSOT

**This is the one lore pointer other repos link to.**

- The seven public agents live in [`agents/`](agents/) and [`docs/STUDIO-VOICE.md`](docs/STUDIO-VOICE.md). Edit them here and nowhere else.
- Projects that carry this repo as a submodule never edit inside it. They add their own paths, audits and lore in the gitignored `projects/<project>/` overlay, then update with [`scripts/consumer.mjs`](scripts/consumer.mjs) `sync`.
- Never copy the whole lore. A studio with its own characters keeps that roster in its own repo.
- Bot catalogues and `chatVoice` samples use this lore; they are not a second source.

## Works well with

| Seed | Together |
|---|---|
| [Voice Seed](https://github.com/jenninexus/voice-seed) | Give each agent its own way of speaking. |
| [Bot Seed](https://github.com/jenninexus/bot-seed) | Bring your agents into Discord. |
| [Theme Designer](https://github.com/jenninexus/theme-designer) | Choose colors for your team or project. |
| [Dashboard](https://github.com/jenninexus/dashboard) | Keep a private dashboard beside your agent workspace. |

See all seven on the [public seed network](https://github.com/jenninexus#public-seed-network). Each one works on its own.

---

<div align="center">

MIT — use, fork, customize

If you enjoyed this repo: ✨

[Star this repo](https://github.com/jenninexus/agency) · [Links](https://jenninexus.com/links) · [Patreon](https://www.patreon.com/c/JenniNexus) · [PayPal](https://paypal.me/jenninexus)

Made with 💚 by [Jenni](https://github.com/jenninexus) at [Monofinity Studio](https://github.com/monofinitystudio)

</div>
