# Faaaster Annotations

Système d'annotation visuelle / recueil de feedback pour les sites WordPress
hébergés sur Faaaster (type Atarim) : épingles, zones et dessins à main levée
n'importe où sur la page, threads de commentaires, statuts, sidebar de suivi.

## Architecture

- **`faaaster-annotate.php`** — plugin WordPress : gating (cookie
  `trial_bypass`, flag `disabled`, lien de partage `?t=`, entrée du panneau
  `?fa_panel=1`), coquille du panneau (la page dans un cadre, voir
  « Panneau de l'agent »), enqueue du bundle et de `retouches.css`,
  proxy REST `annotate/v1/{annotations,proxy,users}` vers l'API Faaaster
  (`app.faaaster.io`).
- **`src/`** — application front en Preact, rendue dans un Shadow DOM
  (`#faaaster-annotate-root`) pour une isolation totale du thème.
  - `lib/anchor.js` — ancrage : sélecteur CSS robuste + position relative (%)
    dans l'élément ; une zone ou un dessin s'ancre sur le plus petit élément
    qui le contient ; ré-ancrage best-effort des annotations v1 (recogito) via
    leur `TextQuoteSelector`.
  - `lib/model.js` — modèle W3C Web Annotation conservé de v1 (`body[]` avec
    `purpose: commenting|tagging`) : le dashboard Next continue de fonctionner
    sans modification. Cibles : `CssSelector` + `FragmentSelector` percent
    (+ `TextQuoteSelector` quand l'élément a du texte).
  - `lib/context.js` — contexte de la note pour qui doit la retrouver dans le
    code (personne ou agent) : `meta.context`, voir plus bas.
  - `lib/geometry.js` — tracés à main levée : lissage, reconnaissance d'un
    cercle tracé à la main (redessiné en ellipse), simplification,
    encodage compact.
  - `lib/capture.js` + `lib/render-area.js` — capture d'écran de la note.
  - `lib/api.js` — client du proxy REST ; clé de page identique à v1
    (path avec `/` → `%%`, fallback sur l'ancien format). Le relais la
    décode comme PHP puis la nettoie avec `sanitize_text_field` ; quand
    ce nettoyage la vide (segment comme `/about/` ou `/cafe/`, que PHP
    décode en UTF-8 invalide), il garde la clé brute
    (`faaaster_annotate_page_key`, reproduite par Next dans
    `relayPageKey`).
  - `shell.jsx` + `lib/shell.js` — la coquille du panneau de l'agent : la
    barre latérale et l'agent dans la fenêtre, la page dans un cadre.
- **`dist/faaaster-annotate.js`** — bundle commité, chargé par le plugin.
  Aucun tooling nécessaire côté site.

**Licence.** `lib/geometry.js` et `lib/render-area.js` reprennent du code de
WordPress Studio (Automattic), sous GPL-2.0-or-later (en-tête SPDX dans chaque
fichier), comme le correctif html-to-image appliqué par `build.mjs`. Ce code
reste dans ce plugin WordPress : il ne doit jamais être copié dans la console
Next.

## Outils : épingle, zone, dessin

En mode « Commenter », la barre propose trois outils :

- **Épingle** : survol + clic sur un élément (comportement v2).
- **Zone** : glisser pour encadrer un rectangle (8 px minimum de côté).
- **Dessin** : tracés à main levée, plusieurs traits par note (64 max). Un
  cercle tracé à la main est redessiné en ellipse ; « Annuler » (bouton du
  composer ou ⌘/Ctrl+Z hors champ de texte) rend d'abord le tracé d'origine,
  puis retire le trait.

Une zone ou un dessin s'affiche sur la page (contour à la couleur du statut),
avec son numéro au coin haut-droit. Il suit son élément quand la page se
réorganise : sa position est relative à l'élément d'ancrage.

### Ce qui est stocké

```jsonc
{
  "target": {
    "source": "<url>",
    "selector": [
      { "type": "CssSelector", "value": "main > div.cards" },
      // épingle : w = h = 0 ; zone/dessin : rectangle dans l'élément
      { "type": "FragmentSelector", "conformsTo": "http://www.w3.org/TR/media-frags/",
        "value": "xywh=percent:0.12,0.05,0.6,0.4" },
      { "type": "TextQuoteSelector", "exact": "…" }   // absent pour body/html
    ]
  },
  "meta": {
    "kind": "pin" | "region" | "drawing",
    "fixed": false, "viewport": { "w": 1280, "h": 800 }, "ua": "…",
    "screenshot": { "url": "https://storage.googleapis.com/…", "w": 1200, "h": 640 },
    "context": { … },            // voir ci-dessous
    "shape": {                   // dessin seulement
      "w": 412, "h": 230,        // boîte du dessin à la création : traits + 24 px de marge
      "color": "#f43f5e", "width": 3,
      "strokes": ["x,y x,y …"],  // entiers relatifs à la zone, un par trait
      "forms": ["ellipse", "stroke"]
    }
  }
}
```

Les tracés sont des chaînes et non des tableaux de points : Firestore refuse
les tableaux imbriqués, et toutes les annotations d'une application tiennent
dans **un** document Firestore (1 Mio). Chaque trait est simplifié
(Ramer–Douglas–Peucker) pour viser 1 200 points au plus pour tout le dessin. Une note
pèse ~1,5–2 Ko hors capture.

`meta.context` (version `v: 1`, chaque champ optionnel) :

| champ | contenu |
| --- | --- |
| `tag`, `id`, `classes` | l'élément d'ancrage (épingle : l'élément cliqué) |
| `styles` | 12 styles calculés : color, background-color, font-size, font-weight, font-family, line-height, padding, margin, border, display, width, height |
| `nearbyText` | ~200 caractères de texte visible (épingle : l'élément ou son ancêtre le plus proche qui en a ; zone/dessin : le texte dans la zone) |
| `rect` | `{x,y,w,h}` en px document (épingle : l'élément ; zone/dessin : la zone) |
| `point` | `{x,y}` en px document, épingle seulement : le point de clic |
| `scroll`, `dpr` | défilement de la page et devicePixelRatio au moment de la note |
| `elements` | zone/dessin : jusqu'à 6 éléments sous la zone, `[{selector, tag, classes, text}]` |

La taille de la fenêtre reste dans `meta.viewport`. Les valeurs vides sont
omises (le proxy PHP transforme un `{}` vide en `[]`).

### Lecteurs qui ne connaissent pas les zones

Un lecteur qui ne lit que `x,y` du `FragmentSelector` (bundle v2.0.x)
affiche une zone ou un dessin comme une épingle au coin haut-gauche de la
zone, sans erreur. Le dashboard et l'agent Next ignorent `meta.kind`,
`meta.context` et `meta.shape` ; ils montrent la capture, recadrée sur la
zone.

## Développement

```bash
npm install
npm run build    # bundle de production → dist/
npm run watch    # rebuild à la volée
```

Page de test sans WordPress (endpoints REST mockés en localStorage) :

```bash
python3 -m http.server 8731
# → http://localhost:8731/test/index.html
```

## Écritures concurrentes

Le widget privilégie des **opérations unitaires par annotation** (plus de
réécriture du tableau complet à chaque modification) :

- `POST /wp-json/annotate/v1/annotation/?url=<clé>` — corps = l'annotation
  (création ou mise à jour), proxifié vers
  `POST {api}/annotate/annotation` avec `{ url, annotation }`.
- `DELETE /wp-json/annotate/v1/annotation/?url=<clé>&id=<id>` — proxifié vers
  `DELETE {api}/annotate/annotation` avec `{ url, id }`.

**Côté Next (✅ implémenté)** : `annotate/annotation/index.ts` applique la
modification dans une **transaction Firestore** (`admin.firestore().runTransaction` :
lire le tableau de la page, remplacer/insérer/supprimer l'entrée par `id`,
recalcul des `index` par `body[0].created`, réécriture) — read-modify-write
atomique. La route legacy `POST /annotate` (tableau complet) est conservée.

**Fallback transitoire** : tant que l'API upstream répond 404 sur
`/annotation`, le widget bascule automatiquement (et pour la session) sur le
mode v1 — merge avec l'état serveur puis `POST /proxy` du tableau complet.
Le plugin peut donc être déployé avant la mise à jour de l'API.

Un **polling** (15 s par défaut, `appConfig.pollInterval`) fusionne les
annotations des autres utilisateurs en quasi-direct : union des commentaires
par annotation, statut le plus récent, suppressions distantes respectées.

## Fichiers : pièces jointes & captures d'écran

Stockage cible : **GCS via l'API Next**. Le plugin ne stocke rien localement,
il proxifie :

- `POST /wp-json/annotate/v1/upload/?url=<clé>` — multipart (`file`), validé
  côté WP (5 Mo max ; jpeg/png/webp/gif/pdf/zip), puis forwardé en binaire
  brut vers `POST {api}/annotate/upload` avec les en-têtes `Content-Type`,
  `X-File-Name`, `X-Page-Url` et `Authorization: Bearer`.
- **Réponse côté Next** : `{ url, name, type, size }`. Tant que la route
  répond 404/501, le widget masque l'UI de pièces jointes et saute les
  captures — déployable avant le backend.

**Côté Next (✅ implémenté)** : `annotate/upload/index.ts` (bodyParser désactivé,
lecture binaire brute, upload vers `process.env.GCS_ANNOTATE_BUCKET` sous
`annotations/<instance>/<uuid>.<ext>`, objet public). **Action infra requise** :
créer le bucket GCS en lecture publique (`allUsers` → Storage Object Viewer,
+ CORS) et définir `GCS_ANNOTATE_BUCKET` dans le `.env` Next. Sans ça la route
renvoie 501. La vue site (`?scope=site`) est servie par `annotate/all/index.ts`.

Deux usages côté widget :

- **Pièces jointes** (trombone dans le composer et les réponses) : référencées
  sur le commentaire (`body[i].attachments = [{url, name, type, size}]`,
  champ ignoré par le dashboard actuel).
- **Capture de contexte** : à la création d'une annotation, la page est
  rendue via html-to-image (`render-area.js` : le clone est mis en page là où
  la page l'affiche, chaque iframe est dessinée à part), encodée en WebP
  (fallback JPEG sur Safari), uploadée en arrière-plan puis patchée dans
  `annotation.meta.screenshot = {url, w, h}` par un upsert unitaire.
  - épingle : la partie visible, ~800 px de large, l'épingle dessinée dessus ;
  - zone : le rectangle seul, jusqu'à 1 200 px sur son grand côté ;
  - dessin : la boîte du dessin + 24 px de marge, les traits dessinés dessus.

  Aucune latence à la création ; échec = simplement pas de capture (délai
  max 15 s). html-to-image 1.11 réduit chaque `font-size` en px au clonage
  (texte plus petit que sur la page) : `build.mjs` retire cette réduction au
  bundling et fait échouer le build si le code a changé de forme.

## Deep links

`#fa=<annotationId>` sur n'importe quelle page scrolle jusqu'au pin et ouvre
le thread (bouton « copier le lien » dans chaque thread). Le dashboard peut
générer `…?annotate=true#fa=<id>`. Attention : `?t=` est réservé au dev
password des pages trial, ne pas le réutiliser.

## Vue site entier (préparée)

La sidebar a un switch « Cette page / Tout le site ». Le mode site appelle
`GET /wp-json/annotate/v1/annotations/?scope=site`, proxifié vers
`GET {api}/annotate/all` (**à implémenter côté Next** : renvoyer le tableau
aplati de toutes les pages, chaque annotation portant sa clé dans `url` —
même logique que la route dashboard `/annotations` mais authentifiée par
wpApiKey). Tant que la route répond 404, le switch est masqué.

## Panneau de l'agent

Conception : faaaster-doc `build/panneau-agent-sur-le-site.md`. L'agent
Faaaster vit dans une iframe servie par Faaaster
(`{hôte}/embed/agent?applicationId=…&instanceName=…&close=1`) : sa session, la
conversation et les approbations y restent, hors de portée des scripts du
site. La partie page (`components/AgentPanel.jsx`, `lib/panel.js`) n'est que
son hôte.

- **Entrée.** Le tableau de bord ouvre la page avec `?fa_panel=1` (par
  `/_tc/trial.php` sur un site privé) : la vue Agent s'ouvre et l'iframe se
  charge. `?fa_panel=1` passe outre le flag `disabled`, comme `?t=`. Le
  bouton Agent d'une page ouverte seule y mène aussi.
- **Coquille.** Pour `?fa_panel=1`, le plugin sert une page minimale
  (`template_redirect`, priorité 0) : la page du site dans un cadre
  même origine `#faaaster-shell-page` (son adresse sans `fa_panel`), et le
  bundle avec `appConfig.shell = true`. Deux instances du widget : la
  coquille (`shell.jsx`) tient la barre latérale, l'iframe de l'agent, la
  surbrillance et la garde N1 ; celle du cadre (`app.jsx`) garde la barre
  d'outils, les épingles, l'inspecteur et la capture. Elles se parlent par
  `window.__faaasterShell` (version 1) sur la fenêtre de la coquille ; le
  cadre attend `faaaster-shell-ready` s'il démarre avant. Recharger ou
  changer de page ne touche que le cadre : le panneau, la conversation et un
  tour en cours restent. La barre d'adresse et le titre suivent le cadre
  (`replaceState`, `fa_panel=1` remis). Les liens vers un autre site,
  `/wp-admin` ou `wp-login.php` s'ouvrent dans la fenêtre ; ceux du site
  (même en `_top`) restent dans le cadre. Une page servie au cadre
  (`Sec-Fetch-Dest: iframe`, même origine) passe outre le flag `disabled`,
  et un `X-Frame-Options: DENY` posé par PHP y devient `SAMEORIGIN`. Si le
  premier chargement du cadre est illisible (en-tête du serveur, autre
  origine), la coquille repart en `?fa_panel=page` : le panneau dans la page
  elle-même, comme avant. Sur un téléphone (< 640 px), la barre latérale
  couvre le cadre.
- **Vues.** La barre d'outils choisit la vue de la barre latérale : la liste
  (Annotations) ou l'Agent. Pas d'onglets. La liste a un en-tête (titre,
  portée « Cette page | Tout le site », croix). L'Agent n'en a pas : l'iframe
  dessine le seul en-tête, et sa croix envoie `close` (`close=1` dans son
  adresse le lui demande). Sous l'iframe, « Montrer à l'agent : un élément /
  une zone ».
- **Marqueur.** Quand l'iframe signale `connected`, la page pose le cookie
  `fa_panel=1` (30 jours, renouvelé à chaque connexion ; il ne contient rien)
  et retire ce cookie sur `disconnected`. Sans marqueur ni `?fa_panel=1`, ni
  vue Agent ni lien de connexion. Avec le marqueur seul, la vue est là et
  l'iframe se charge à sa première ouverture, puis reste montée.
- **Canal.** `postMessage`, enveloppe
  `{ source: "faaaster-agent-panel", version: 1, type, payload }`, origine de
  l'hôte vérifiée, et seulement depuis l'iframe ou la fenêtre détachée.
  Page → iframe : `context` (`url`, `title`, `context` = `pinContext` ou
  `areaContext` complété par `agentTarget` : `selector` qui nomme l'élément
  seul sans ses classes, `src` = fichier de l'image, `sharedBy` = nombre
  d'éléments qui portent les mêmes classes ; `capture` = data URL WebP ou
  JPEG ≤ 4 Mo), envoyé par
  « Montrer à l'agent : un élément / une zone » ; `annotation` (ci-dessous).
  Iframe → page : `ready`, `connected` (`identity` : nom et e-mail du compte
  Faaaster), `disconnected`, `turn-state` (`busy`), `highlight` (`selector`
  ou `rect` en px du document, comme `context.rect`), `preview-css` (règle
  essayée dans cette page seule, vide = retirée), `reload` (`scope` :
  `css` = la coquille remplace `retouches.css` sur place, sinon le cadre se
  recharge à la même position ; un rechargement retire l'essai CSS ; hors
  coquille, toute la page se recharge),
  `annotation-saved`, `close` (ferme la barre latérale). Tout autre message
  est ignoré.
- **Notes d'un membre connecté.** Tant que l'iframe est connectée, la note
  est signée de l'identité Faaaster (pas de modale nom et e-mail) et part par
  l'iframe (`annotation` : `requestId`, `op` upsert ou delete, `url` = clé de
  page brute, `annotation` ou `id`), qui l'écrit par
  `/api/agent/panel/annotation` avec sa session ; Next signe lui-même les
  ajouts et garde les auteurs déjà enregistrés. Réponse `annotation-saved`
  (`ok`, `number`). Refus, déconnexion ou 20 s sans réponse : la note part
  par le relais `annotate/v1`, comme pour un relecteur. L'iframe ne se charge
  qu'à la première ouverture de la vue Agent : avant, les notes passent par
  le relais.
- **Rafraîchissement.** Dans la coquille, l'adresse de l'iframe porte
  `page=frame` : l'agent envoie lui-même `reload` quand un tour a écrit sur
  le site (`css` si seul `retouches.css` a changé). Sans `page=frame`,
  l'agent montre un avis « Rechargez la page ».
- **Garde N1.** Pendant un tour (`turn-state` busy), quitter la page demande
  confirmation : `beforeunload` et liens qui changent de page. Dans la
  coquille, seule une sortie de la coquille est gardée : changer de page
  dans le cadre ne coupe pas le tour.
- **CSP (S1, S3).** Si la CSP du site refuse l'iframe
  (`securitypolicyviolation` sur `frame-src`), la vue Agent propose d'ouvrir
  l'agent dans une fenêtre à côté (`window.open`) ; le canal passe alors par
  cette fenêtre.
- **Retouches CSS.** Le plugin charge `wp-content/faaaster/retouches.css`
  pour tous les visiteurs quand le fichier existe (après le thème, `<link
  id="faaaster-retouches-css">`). L'agent y écrit toute retouche CSS (sa
  consigne de page, côté Next), jamais dans un mu-plugin.
- **Hôte.** `https://app.faaaster.io`, ou `FAAASTER_API_HOST` (même constante
  que le proxy REST) pour un essai local.

## Statuts

Vocabulaire stocké inchangé depuis v1 (lu par le dashboard) :
`Nouveau`, `En cours`, `À valider`, `Validé`.
