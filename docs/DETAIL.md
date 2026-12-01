# Orcale — solde DeepSeek, coût des requêtes

Un orque veilleur dans la barre de statistiques sous la barre de saisie. Il lit le solde du compte DeepSeek, s'agite quand la session consomme des tokens, et ouvre deux vues : un résumé compact et une fenêtre de détail.

## Les deux vues

- **Résumé** (clic sur la pastille) : solde, consommation de **ce chat**, coût de la **dernière requête**, bouton « Voir le détail › ».
- **Détail** : stats du chat, courbe, seuil d'alerte et liste complète des requêtes. La vue déclenche une lecture fraîche du solde à l'ouverture.

Le panneau se place au-dessus de la pastille quand il y a la place, sinon en dessous, et reste dans la fenêtre.

## Vocabulaire

- **Requête** : un message envoyé et la réponse complète qui suit. Une requête peut contenir plusieurs appels au modèle (outils), tous comptés dedans.
- **Ce chat** : total de la conversation courante depuis son premier message.

## Coût réel, pas estimé

Le solde est noté au début de **chaque** chat (une entrée par session), et tout part de là :

- **Ce chat** : solde du début moins solde actuel — de l'argent effectivement débité.
- **Coût par requête** : chaque baisse du solde entre deux lectures appartient aux requêtes qui tournaient pendant cet intervalle, répartie au prorata de leur durée. Une requête garde aussi une fenêtre de grâce de 3 minutes après sa dernière réponse, parce que DeepSeek ne débite qu'une fois la réponse terminée ; quand aucune requête ne tournait, la baisse revient à celle qui vient de finir. Lectures toutes les 2 minutes, toutes les 45 secondes pendant qu'une réponse se génère, et deux lectures de plus (8 s et 45 s) juste après la fin d'une réponse pour la solder tout de suite.
- **Mémoire** : le coût mesuré de chaque requête est figé dans une table par chat. Revenir sur un chat réaffiche donc ses prix même si la courbe du solde ne couvre plus la période ; c'est ce qui manquait avant, les lignes tombaient à « — ».

Un « — » ne veut plus dire « perdu » : c'est une requête dont la baisse n'a pas encore été relevée (le survol l'explique). Elle se remplit à la lecture suivante.

Limites : le solde est renvoyé au centime, les lectures n'existent que quand DSH tourne, et une lecture peut couvrir deux requêtes rapprochées. L'écart entre la somme des lignes et « Ce chat » correspond aux dépenses non attribuables.

## Graphique de consommation

Trois fenêtres, réglables par les pastilles sous le titre : **7 j**, **24 h**, **1 h**. Le choix est mémorisé dans les préférences (`range`). La courbe, la dépense de la fenêtre et le rythme `$/h` sont calculés sur les seuls relevés de la fenêtre ; sur 7 j la dépense affichée reste celle d'aujourd'hui, sur 24 h et 1 h c'est la baisse sur la fenêtre. En dessous de deux relevés, un texte remplace la courbe. Le rythme n'apparaît qu'à partir de 5 minutes de relevés sur la fenêtre d'une heure, et de 30 minutes sur 24 h et 7 j.

## Persistance

Le port de l'interface change à chaque lancement, donc le `localStorage` repart à zéro. L'état utile (débuts de chat par session, coûts mémorisés, historique du solde) est écrit côté Host dans `~/.dsh/orcale/state.json` via `GET`/`POST /orcale/store`, puis repris au chargement.

## Autres comportements

- **Animations** : l'orque ondule et son liseré pulse pendant une réponse. Désactivé par `prefers-reduced-motion`.
- **Deux habillages, réglables à deux endroits** (page **Plugins**, carte « Habillage » de la ligne Orcale, et fenêtre détaillée ; mémorisé dans `look`) :
  - **Plongée** (par défaut) : illustration NOAA Fisheries (domaine public), détourée et teintée en bleu DeepSeek, sans fond. C'est celle à **nageoire dorsale courbe**, miroirée pour nager vers la gauche. Au repos elle est **horizontale** (mesuré à -2° après correction de l'inclinaison du dessin). Pendant le travail la **caméra la suit** : elle reste dans le cadre, inclinée vers le bas-gauche (-20° à -24°) avec une légère dérive, et ce sont les bulles, grosses et claires, qui défilent **en sens inverse vers le haut-droite** — c'est le flux qui donne la profondeur. L'aileron est redessiné par-dessus la silhouette (base large enfoncée dans le dos, pointe vers la queue) : la silhouette d'origine était clippée par son propre masque, donc tout aileron ajouté dedans était écrasé. Le maintien de l'état de travail est de **10 s** : entre deux étapes d'une même réponse l'animation ne repart donc jamais de zéro.
  - **Portraits** : la tête au repos, la queue hors de l'eau pendant le travail.
- **Deux portraits, pilotés par l'indicateur de travail** : au repos seule la tête dépasse (`face-head.png`) ; tant que le badge « Réflexion approfondie » de la vue chat est à l'écran, seule la queue dépasse (`face-work.png`). Le signal n'est pas une minuterie : le plugin observe la présence de l'élément `[data-chat-running]`, celui que DSH affiche pour tout le tour (y compris pendant les trous entre deux appels au modèle). Si cet élément n'existe pas, il retombe sur l'état de session (`partial` / `runningCalls`). Les deux images sont empilées dans le même cercle, croisement en fondu de 0,5 s, plus un maintien de 500 ms pour lisser la sortie. `prefers-reduced-motion` supprime le fondu et l'ondulation.
- **Anti-rebond** : l'état « en cours » s'allume immédiatement mais ne s'éteint qu'après 500 ms sans activité. Mesuré dans le banc d'essai : neuf bascules de 400 ms du badge (ou de l'état de session) ne produisent qu'un seul changement visuel.
- **Liste des requêtes** : chronologique, la plus ancienne en haut et la plus récente en bas. À l'ouverture du détail, la liste est déjà défilée sur la dernière requête ; elle ne se redéfile plus ensuite, pour ne pas contrarier quelqu'un qui remonte l'historique.
- **Erreurs explicites** : clé absente, 401, 402, 429, réseau, réponse vide — chacune avec « Réessayer ».
- **Dernier solde connu** : affiché estampillé « il y a N min » si l'API ne répond plus.
- **Seuil d'alerte** réglable, notifications système au changement de niveau (max une toutes les 6 h).
- **Deux modes** : `Barre` (dans le composeur) ou `Flottant` (pastille déplaçable, position mémorisée).

## Artwork

Deux dessins fournis par l'utilisateur (`art/orca-tail.png` queue hors de l'eau avec éclaboussures, `art/orca-head.png` portrait de tête). `art/assets.py` les recadre en `face-head.png` et `face-work.png` (160 px), embarqués en base64 dans le bundle client. L'habillage « Plongée » réutilise la silhouette *Orcinus orca* d'Olesja Bogomaz (PhyloPic, CC0), recolorée en bleu DeepSeek dans un masque SVG. L'icône du plugin est générée depuis la tête, la plus lisible en 32 px.
