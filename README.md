# Orcale

A small orca that lives in the [DeepSeek Harness](https://github.com/deepseek-ai) composer dock. It watches your DeepSeek balance, shows what each request actually cost, and keeps a 7-day curve of your spending.

| At the surface | Diving while a reply runs |
| --- | --- |
| ![At the surface](art/idle.png) | ![Diving](art/small.png) |

![Orcale detail panel](art/large.png)

## What it does

- **Live balance** — reads `/user/balance` from the DeepSeek platform through your stored `DEEPSEEK_API_KEY`.
- **Real cost per request** — one request is one message plus the whole answer that follows. Its price is not estimated from a token table: it is the balance that actually left the account during that window.
- **Per-chat memory** — every chat keeps its own starting balance and its measured request prices, so coming back to a chat still shows what it cost.
- **Spending curve with three windows** — 7 days, 24 hours or the last hour, one dot per balance reading (hover a dot for time and amount), plus the spend and the burn rate in `$/h` for the window you picked. The choice is remembered.
- **Alert threshold** — the orca turns amber under your threshold, red under half of it, and can raise one system notification per level change (at most once every 6 hours).
- **Two modes** — a pill in the composer dock, or a draggable floating badge over the page.
- **Two looks, switchable in two places** — on the Plugins page (the card in the Orcale row) and in the detail window. *Dive* (default): a rounded vector orca in DeepSeek blue swims at the surface, then noses down and keeps going, tail beating, with bubbles rising past it. *Portraits*: the drawn head at rest and the tail out of the water while it works. The choice is remembered.

![Look setting on the Plugins page](art/settings.png)
- **Honest failures** — missing key, 401, 402, 429, network, empty answer: each has its own message and a retry button, and the last known balance stays visible with an age instead of a blank.

## Requirements

- DeepSeek Harness with the web GUI (the desktop app is fine).
- A `DEEPSEEK_API_KEY` credential configured in DSH — the plugin reads it through the credentials service, it never stores the key itself.

## Install

**From GitHub, in three steps**

1. On this page, **Code → Download ZIP** (or `git clone`), then unzip it. The archive contains a single folder, `orcale-main/` — that folder is the plugin, not its parent.
2. In DSH, open **Plugins → Add plugin** and pick that folder (the one that contains `package.json`).
3. **Restart DSH completely** — the profile's `cordis.patch.yml` is not reloaded while the app runs. Without the restart the widget may appear but its Host routes answer 404, and it will show a network error.

There is nothing else to install: no dependencies, no build step, no Python. The browser half is pre-built in `client.js`.

**From a shell, with the plugin manager tool**

```js
plugin_manager({ action: 'install_bundle', target: '/absolute/path/to/orcale' })
```

The plugin ships a Host half (two routes on the GUI's own web server) and a browser half (the dock entry). Changing the Host half needs a full DSH restart; the browser half only needs a page reload.

## How the cost is measured

There is no price table to maintain. The widget records the balance whenever it refreshes — every 2 minutes, every 45 seconds while a reply is streaming, and twice more (8 s and 45 s) after a reply ends, because DeepSeek bills it slightly late. Every drop between two readings is shared between the requests that were running during that interval, in proportion to how long each one ran, and a request keeps a 3-minute grace window after its last message to catch the late billing. Each measured price is frozen in the state file so it survives leaving and re-entering the chat.

Known limits, by design:

- the platform returns cents, so a very cheap request stays under `$0.01` or cannot be attributed;
- readings only exist while DSH is running;
- a single reading can cover two close requests; the drop is then split between them, and the gap between the sum of the lines and “This chat” is the spending that fell outside any request.
- a `—` means “the balance drop has not been recorded yet”, not “lost”: it fills in on the next reading (hover it to see the note).

## Privacy

- The API key is resolved per request from the credentials service and never leaves the Host.
- The routes are served on the GUI's own origin; no CORS is opened and the key is never returned to the browser.
- Everything else stays on the machine: the state file is `~/.dsh/orcale/state.json`. It exists because the web GUI binds a different port on each launch, which would otherwise wipe browser storage.

## Development

```
python art/assets.py                  # both avatars + icon.png
python build.py                       # regenerate client.js from client.template.js
node --check client.js                # syntax check
node art/check-attribution.cjs        # 8 cases for the balance-drop attribution
```

`art/harness.html` renders the real client bundle against a fake session (open it in a browser; add `?small=1` for the compact panel, `?idle=1` for the waiting portrait, `?nohist=1` to check remembered prices without a curve, `?shot=1` for a clean capture without the log). `build.py` embeds both portraits as base64 and escapes the bundle to pure ASCII, so it loads correctly whatever charset the host serves it with.

Design notes and rejected options live in [DECISIONS.md](DECISIONS.md); behaviour and limits in [docs/DETAIL.md](docs/DETAIL.md).

## Credits

The orca artwork was drawn for this project by its author. The Dive look uses the *Orcinus orca* silhouette by **Olesja Bogomaz**, released under [CC0](https://creativecommons.org/publicdomain/zero/1.0/) on [PhyloPic](https://www.phylopic.org/), recoloured in DeepSeek blue with the pale belly and eye patch added. The plugin icon is generated from the drawn head.

## License

MIT — see [LICENSE](LICENSE).

---

## Français

Un petit orque dans la barre de saisie de DeepSeek Harness. Il affiche le solde du compte DeepSeek, le **coût réel de chaque requête** (la baisse du solde pendant la requête, pas une estimation au token), une **courbe sur 7 jours**, un seuil d'alerte avec notification. **Au repos seule sa tête dépasse** ; tant que l'indicateur « Réflexion approfondie » reste affiché, on ne voit que sa queue.

Deux modes : pastille dans la barre, ou badge flottant déplaçable. Chaque chat garde son solde de départ et ses prix mesurés, même après y être revenu.

Installation : télécharger ce dépôt (ou `git clone`), puis **Plugins → Ajouter un plugin** et choisir le dossier qui contient `package.json` (le zip le place dans `orcale-main/`). **Redémarrer DSH entièrement** ensuite, sinon les routes du Host répondent 404. Aucune dépendance, aucune compilation. Il faut une clé `DEEPSEEK_API_KEY` déjà configurée dans DSH ; le plugin la lit par le service de credentials et ne la stocke jamais.

Le reste (comportement, limites, décisions) est dans [docs/DETAIL.md](docs/DETAIL.md) et [DECISIONS.md](DECISIONS.md).
