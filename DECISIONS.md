# Décisions prises et écartées — Orcale

Court refusé/pris pour ne pas revenir sur des choix déjà tranchés. À relire avant de retoucher le widget.

## Identité

- **Nom affiché : Orcale** (orque + oracle) — titre du panneau et entrée dans la liste des plugins.
- Identifiant technique `orcale` (dossier `plugins-dsh/orcale`), installé par le gestionnaire de plugins : dépendance `orcale` dans le profil, jonction `node_modules/orcale`, id du module client `orcale`.

## Pris

- **Format** : plugin DSH (bundle `orcale`), pas une application séparée.
- **Artwork** : deux dessins fournis par l'utilisateur (`art/orca-tail.png` queue hors de l'eau avec éclaboussures) et le portrait de tête d'origine (`art/orca-head.png`), recadrés par `art/assets.py` puis embarqués en base64 dans `client.js` pour l'habillage « Portraits ». L'habillage « Plongée » est une orque vectorielle dessinée pour ce plugin. L'ancienne silhouette vectorielle PhyloPic a été abandonnée.
- **Deux vues** : un résumé compact au clic, et une grande fenêtre via « Voir le détail › ».
- **Deux modes** : `Barre` (pastille dans `conversation.composer.dock`) et `Flottant` (pastille déplaçable, via portail).
- **Vocabulaire** : « requête » = un message de l'utilisateur + toute la réponse qui suit. Jamais « tour ».
- **Coûts** : solde réel (solde de début de chat − solde actuel, et baisses attribuées aux requêtes), pas une table de prix.
- **État par chat** : `chats[sessionId]` pour le solde de départ, `costs[sessionId][heureRequête]` pour les prix mémorisés. Une seule session ne suffisait pas : au retour sur un chat, tout tombait à « — ».
- **Persistance** : `~/.dsh/orcale/state.json` via `/orcale/store`, parce que l'interface change de port à chaque lancement (le `localStorage` repart à zéro).
- **Placement des panneaux** : au-dessus de la pastille si la place existe, sinon en dessous ; le grand panneau est centré et borné à la fenêtre.
- **Animation** : deux états — tête au repos, queue pendant le travail — avec ondulation du portrait et pulsation du liseré. L'état de travail suit l'élément `[data-chat-running]` que la vue chat affiche tant que son badge « Réflexion approfondie » est visible : c'est le seul signal qui couvre aussi les trous entre deux appels au modèle. Repli sur `partial` / `runningCalls` si l'élément est absent. Fondu de 0,5 s, maintien de 500 ms en sortie, `prefers-reduced-motion` respecté.

## Écarté par l'utilisateur (ne pas reproposer tel quel)

- **Moyenne** dans le grand panneau : inutile.
- **Compteur de requêtes** à côté du bouton « Voir le détail » : supprimé.
- **Autonomie estimée** (« il reste X heures ») : non.
- **Mode discret** (orque seul, sans montant) : non.
- **Application de bureau Windows** comme livrable principal : non, le plugin suffit.
- **Plage du graphique** : trois pastilles (7 j / 24 h / 1 h) plutôt qu'un curseur ou un zoom, parce qu'un clic doit suffire. Le choix est mémorisé, et tout ce qui dépend du temps (courbe, dépense, rythme `$/h`) est recalculé sur la fenêtre — sans quoi le rythme d'une heure afficherait celui de la semaine.
- **Habillage « Plongée »** : illustration **NOAA Fisheries** (œuvre du gouvernement américain, domaine public) détourée au remplissage depuis les bords — pour ne pas manger le ventre blanc — puis teintée en bleu DeepSeek par luminance. L'ancienne silhouette PhyloPic (CC0) a été abandonnée : à 20 px elle ne ressemblait pas assez à une orque. L'image est embarquée en base64 comme les portraits. Bulles et traînées suivent l'axe du corps (18°, parallèle à l'orque) et non la verticale : c'est ce qui donne la vitesse. Le maintien passe à 10 s pour qu'une réponse découpée en étapes ne relance jamais l'animation. La plongée ne fait plus sortir l'orque du cadre : **la caméra la suit** (dérive de 2 px, rotation -20° à -24°) et les bulles défilent vers le haut-droite, ce qui donne la profondeur. L'aileron est un tracé ajouté **hors du masque** (sinon il était rogné à la forme d'origine) : base large, pointe ramenée vers la queue. Un dessin maison avait été tenté d'abord : il ne tenait pas la comparaison. La silhouette étant d'un seul tenant, la queue ne peut pas s'articuler : l'orque ondule et pique du nez. Une illustration découpée existe en CC0 (Openclipart, J_Alves, 15 tracés) mais c'est un dessin ombré multicolore qu'il faudrait repeindre entièrement. Les identifiants de masque sont suffixés par instance pour que deux avatars sur la page ne se marchent pas dessus. Le réglage est proposé **deux fois** : carte `plugins.bundle.config` sur la page Plugins et ligne dans la fenêtre détaillée, parce que la première version, seulement dans le panneau, n'a pas été trouvée.
- **Détail par requête au niveau « requête au modèle »** : la requête utilisateur est l'unité ; les appels au modèle successifs sont additionnés.
- **Attribution des baisses de solde** : au prorata du temps où chaque requête tournait pendant l'intervalle de lecture, plus une fenêtre de grâce de 3 min après la dernière réponse (DeepSeek débite après coup). Le « milieu de l'intervalle » de la version 1.0.0 laissait une requête courte sans prix ; c'est la cause du « — » qui restait dans « Dernière requête ».

## Pièges rencontrés

- **Encodage** : ne jamais réécrire les fichiers du plugin via PowerShell (`Set-Content` / `-replace` réencodent en cp1252 et cassent les accents). Passer par Python en UTF-8, et `build.py` échappe tout en ASCII dans `client.js`.
- **Host vs Client** : modifier `index.js` demande un redémarrage complet de DSH ; modifier `client.js` demande un Ctrl+R. Les routes pilotées par une ancienne version Host répondent 404.
- **Captures** : la fenêtre DSH dépasse le bas de l'écran ; `PrintWindow` la capture quand même. Edge headless ne peint pas les portails ajoutés après coup — utiliser `art/harness.html` et lire les mesures dans le log.
- **Port de l'interface** : change à chaque lancement, donc ne rien stocker uniquement côté navigateur.
- **Deux portraits** : `build.py` remplace deux placeholders (`__FACE_HEAD__`, `__FACE_WORK__`) et refuse de continuer si l'un manque. Le cadrage est une fraction réglable dans `TAIL_CROP` (`art/assets.py`), pensée pour rester lisible à 20 px.

## Commandes utiles

```
python plugins-dsh/orcale/art/assets.py   # avatars + icon.png
python plugins-dsh/orcale/build.py                       # client.js depuis client.template.js
node --check plugins-dsh/orcale/client.js                # contrôle de syntaxe
node plugins-dsh/orcale/art/check-attribution.cjs        # 8 cas d'attribution des baisses
```

Banc d'essai : ouvrir `plugins-dsh/orcale/art/harness.html` (ajouter `?small=1` pour la vue compacte, `?idle=1` pour la pose d'attente, `?nohist=1` pour vérifier les prix mémorisés sans courbe, `?shot=1` pour une capture propre sans journal) avec Edge headless et lire `art/large.png` / `art/small.png` / `art/idle.png`.
