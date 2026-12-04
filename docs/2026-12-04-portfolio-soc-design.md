# Portfolio SOC — Plan de conception

- **Date :** 2026-12-04
- **Statut :** validé partie par partie en discussion, en attente de ta relecture finale
- **Dossier du futur projet :** `C:\Users\fabri\Desktop\portfolio` (ce fichier y sera déplacé à l'étape 1)

---

## 1. Objectif

- Trouver **un emploi** d'analyste SOC junior (niveau 1) **et des clients** (vérification de sécurité de petites boutiques en ligne, via BoutiqueSûre).
- Situation de départ, dite honnêtement : en formation SOC, aucune expérience pratique encore. Le site **montre la progression**, il n'invente rien.
- Règle d'or : on ne montre **que ce que tu peux expliquer en entretien**.

## 2. Approche choisie : « le portfolio qui grandit »

- Un site simple, construit maintenant.
- Une section « Mes enquêtes » qui s'enrichit à chaque exercice terminé.
- Le site n'est partagé officiellement (CV, LinkedIn, nom de domaine) qu'avec **au moins une enquête publiée**.

## 3. Structure du site (partie 1)

### Page d'accueil — une seule page qu'on fait défiler

| # | Section | Contenu |
|---|---|---|
| 1 | En-tête | Ton nom · « En formation pour devenir analyste SOC » · bouton **Me recruter** (descend à la section Contact, où se trouve le CV) · bouton **Travailler avec moi** (descend à la section 4) |
| 2 | Mes enquêtes | Liste des rapports, du plus récent au plus ancien : titre, date, plateforme, résumé en une phrase |
| 3 | Mes projets | 2 ou 3 projets maximum (choix exact à l'étape 4 ; candidats : CYBERHACKYRA, BoutiqueSûre) |
| 4 | Travailler avec moi | Offre : vérification de la sécurité des petites boutiques en ligne + lien vers BoutiqueSûre |
| 5 | Contact | E-mail (lien qui ouvre la messagerie), LinkedIn, GitHub, CV en PDF à télécharger |

### Autres pages
- Une page par enquête, à l'adresse `/enquetes/<nom-du-fichier>/`, créée automatiquement par Astro à partir de chaque fichier Markdown.

### Volontairement hors du périmètre
- Section « Ma progression » séparée (la liste datée des enquêtes la montre déjà).
- Section « Parcours / compétences » séparée (le CV en PDF couvre ce besoin).
- Formulaire de contact (il faudrait un serveur ; le lien e-mail suffit).
- Version anglaise (à ajouter plus tard si tu vises des offres en anglais).
- Vidéo Remotion, scène 3D.

## 4. Modèle d'une enquête (partie 2)

### Emplacement
Un fichier Markdown par enquête, dans `src/content/enquetes/`. Astro les déclare comme une **collection de contenu** avec un **schéma** (la liste des infos obligatoires).

### Infos en haut du fichier

| Champ | Obligatoire | Exemple |
|---|---|---|
| `titre` | oui | « Enquête : un e-mail de phishing » |
| `date` | oui | 2026-12-15 |
| `plateforme` | oui | TryHackMe |
| `competence` | oui | Analyse d'e-mail |
| `outils` | oui (liste) | [Thunderbird, VirusTotal] |
| `resume` | oui | Une phrase : ce que tu as appris (affichée dans la liste) |
| `technique` | non | Numéro MITRE ATT&CK, ex. T1566 — seulement si tu es sûr |

### Les 4 parties du texte
1. **Le contexte** — la situation simulée (2–3 lignes).
2. **Ma démarche** — les étapes, ce que tu as regardé et pourquoi, avec captures d'écran. La partie la plus importante.
3. **Ma conclusion** — vraie attaque ou fausse alerte, et pourquoi.
4. **Ce que j'ai appris** — ce que tu ferais autrement.

### Règles
- 300 à 600 mots.
- **Jamais les réponses exactes** d'un exercice ; captures floutées si elles en contiennent.
- Vérifier les règles de publication de chaque plateforme avant de publier.

## 5. Style visuel (partie 3) — C « hybride »

- **En-tête :** fond bleu nuit `#0f172a`, nom en blanc `#f8fafc`, accroche en police à chasse fixe turquoise `#2dd4bf` (« > en formation analyste SOC_ »), bouton principal turquoise avec texte bleu nuit, bouton secondaire en contour turquoise.
- **Reste de la page :** fond blanc, texte `#0f172a`, texte secondaire `#64748b`, cartes `#f8fafc` avec bordure `#e5e7eb`.
- **Badge MITRE :** fond `#ccfbf1`, texte `#115e59`, police à chasse fixe.
- **Polices :** celles du système (rien à télécharger) + une police à chasse fixe pour l'accroche et les badges.
- **Mobile :** le site doit être lisible sur téléphone.

## 6. Mise en ligne (partie 4)

- **Code :** dépôt GitHub (public, pour que les recruteurs puissent le voir — donc jamais de mot de passe ni de clé dedans).
- **Hébergeur :** gratuit, relié à GitHub, mise à jour automatique à chaque envoi. **Pas l'offre gratuite de Vercel** (réservée à un usage non commercial, or la section « Travailler avec moi » est commerciale). Candidats : Netlify ou Cloudflare Pages — conditions vérifiées à l'étape 6.
- **Adresse :** une adresse gratuite de l'hébergeur pour les tests (non partagée). Le nom de domaine (ex. `prenom-nom.ch`) est acheté **le jour de la publication officielle** ; prix et disponibilité vérifiés à ce moment-là.

## 7. Construction (partie 5)

Méthode : une étape à la fois. Explication du pourquoi → tu tapes toi-même → tu valides explicitement avant l'étape suivante.

| Étape | Contenu |
|---|---|
| 1 | Créer le projet Astro, Git, le dépôt GitHub ; y déplacer ce plan |
| 2 | Page d'accueil : en-tête hybride + 2 boutons |
| 3 | Enquêtes : schéma, liste automatique, une page par enquête |
| 4 | Sections Projets, Travailler avec moi, Contact (+ CV) |
| 5 | Ta première vraie enquête (en parallèle des étapes 2 à 4) |
| 6 | Mise en ligne, puis nom de domaine |

## 8. Vérifications

- **À chaque étape :** lancer le site sur ton ordinateur et vérifier le résultat, sur grand écran et en taille téléphone.
- **Filet de sécurité des enquêtes :** une enquête de test **sans date** doit faire **échouer** la construction du site avec un message clair ; une fois la date ajoutée, la construction doit réussir. On fait ce test une fois à l'étape 3.
- **Avant publication :** construction du site sans erreur, et chaque lien cliqué à la main (e-mail, CV, BoutiqueSûre, LinkedIn, GitHub).

## 9. Décisions laissées pour plus tard

| Décision | Quand |
|---|---|
| Projets exacts à montrer | Étape 4 |
| Hébergeur exact | Étape 6 |
| Nom de domaine | Étape 6 |
| Version anglaise | Après la publication, si besoin |
