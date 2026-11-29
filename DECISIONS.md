# Décisions prises et écartées — Orcale

Court refusé/pris pour ne pas revenir sur des choix déjà tranchés. À relire avant de retoucher le widget.

## Identité

- **Nom affiché : Orcale** (orque + oracle) — titre du panneau et entrée dans la liste des plugins.
- Identifiant technique `orcale` (dossier `plugins-dsh/orcale`), installé par le gestionnaire de plugins : dépendance `orcale` dans le profil, jonction `node_modules/orcale`, id du module client `orcale`.

## Pris

- **Format** : plugin DSH (bundle `orcale`), pas une application séparée.
- **Artwork** : deux dessins fournis par l'utilisateur (`art/orca-active.png` orque hors de l'eau) et le portrait de tête d'origine (`art/orca-head.png`), recadrés par `art/assets.py` puis embarqués en base64 dans `client.js`. L'ancienne silhouette vectorielle PhyloPic a été abandonnée, et le dessin « queue qui plonge » a été retiré : deux images se ressemblaient trop et l'alternance devenait illisible.
- **Deux vues** : un résumé compact au clic, et une grande fenêtre via « Voir le détail › ».
- **Deux modes** : `Barre` (pastille dans `conversation.composer.dock`) et `Flottant` (pastille déplaçable, via portail).
- **Vocabulaire** : « requête » = un message de l'utilisateur + toute la réponse qui suit. Jamais « tour ».
- **Coûts** : solde réel (solde de début de chat − solde actuel, et baisses attribuées aux requêtes), pas une table de prix.
- **État par chat** : `chats[sessionId]` pour le solde de départ, `costs[sessionId][heureRequête]` pour les prix mémorisés. Une seule session ne suffisait pas : au retour sur un chat, tout tombait à « — ».
- **Persistance** : `~/.dsh/orcale/state.json` via `/orcale/store`, parce que l'interface change de port à chaque lancement (le `localStorage` repart à zéro).
- **Placement des panneaux** : au-dessus de la pastille si la place existe, sinon en dessous ; le grand panneau est centré et borné à la fenêtre.
- **Animation** : deux états pilotés par la session — tête au repos, orque hors de l'eau pendant la réponse — avec ondulation du portrait et pulsation du liseré pendant le travail. Fondu de 0,5 s entre les états, `prefers-reduced-motion` respecté. Un anti-rebond de 1,2 s empêche les trous d'un tour avec outils de faire clignoter le portrait.

## Écarté par l'utilisateur (ne pas reproposer tel quel)

- **Moyenne** dans le grand panneau : inutile.
- **Compteur de requêtes** à côté du bouton « Voir le détail » : supprimé.
- **Autonomie estimée** (« il reste X heures ») : non.
- **Mode discret** (orque seul, sans montant) : non.
- **Application de bureau Windows** comme livrable principal : non, le plugin suffit.
- **Détail par requête au niveau « requête au modèle »** : la requête utilisateur est l'unité ; les appels au modèle successifs sont additionnés.
- **Attribution des baisses de solde** : au prorata du temps où chaque requête tournait pendant l'intervalle de lecture, plus une fenêtre de grâce de 3 min après la dernière réponse (DeepSeek débite après coup). Le « milieu de l'intervalle » de la version 1.0.0 laissait une requête courte sans prix ; c'est la cause du « — » qui restait dans « Dernière requête ».

## Pièges rencontrés

- **Encodage** : ne jamais réécrire les fichiers du plugin via PowerShell (`Set-Content` / `-replace` réencodent en cp1252 et cassent les accents). Passer par Python en UTF-8, et `build.py` échappe tout en ASCII dans `client.js`.
- **Host vs Client** : modifier `index.js` demande un redémarrage complet de DSH ; modifier `client.js` demande un Ctrl+R. Les routes pilotées par une ancienne version Host répondent 404.
- **Captures** : la fenêtre DSH dépasse le bas de l'écran ; `PrintWindow` la capture quand même. Edge headless ne peint pas les portails ajoutés après coup — utiliser `art/harness.html` et lire les mesures dans le log.
- **Port de l'interface** : change à chaque lancement, donc ne rien stocker uniquement côté navigateur.
- **Deux portraits** : `build.py` remplace deux placeholders (`__FACE_HEAD__`, `__FACE_WORK__`) et refuse de continuer si l'un manque ; chaque nouveau portrait doit être déclaré dans `faces`. Le cadrage est une fraction réglable dans `WORK_CROP` (`art/assets.py`), pensée pour rester lisible à 20 px.

## Commandes utiles

```
python plugins-dsh/orcale/art/assets.py   # avatars + icon.png
python plugins-dsh/orcale/build.py                       # client.js depuis client.template.js
node --check plugins-dsh/orcale/client.js                # contrôle de syntaxe
node plugins-dsh/orcale/art/check-attribution.cjs        # 8 cas d'attribution des baisses
```

Banc d'essai : ouvrir `plugins-dsh/orcale/art/harness.html` (ajouter `?small=1` pour la vue compacte, `?idle=1` pour la pose d'attente, `?nohist=1` pour vérifier les prix mémorisés sans courbe, `?shot=1` pour une capture propre sans journal) avec Edge headless et lire `art/large.png` / `art/small.png` / `art/idle.png`.
