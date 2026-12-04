# Portfolio SOC — Plan de construction

> **Mode d'exécution convenu :** pas-à-pas guidé. Pour chaque tâche : Claude explique le pourquoi, **tu tapes toi-même** les commandes et colles le code, tu testes, puis tu valides explicitement avant la tâche suivante. Le silence n'est jamais une validation. Les cases `- [ ]` servent à suivre l'avancement.

**Objectif :** un portfolio d'une page qui présente un analyste SOC en formation, avec une section « Mes enquêtes » alimentée par de simples fichiers Markdown.

**Architecture :** site statique Astro. Une page d'accueil (`src/pages/index.astro`) qui contient toutes les sections, une page générée par enquête (`src/pages/enquetes/[id].astro`), et une collection de contenu `enquetes` dont le schéma bloque toute enquête mal remplie.

**Outils :** Astro (dernière version stable), Node 24 (déjà installé), Git, GitHub CLI `gh` (déjà installé), un hébergeur statique gratuit (choisi à la tâche 6).

**Spécification :** `docs/2026-12-04-portfolio-soc-design.md` (déplacée depuis le projet Remotion à la tâche 1).

## Contraintes globales

- Dossier du projet : `C:\Users\fabri\Desktop\portfolio`
- Langue du site : français uniquement
- Couleurs : bleu nuit `#0f172a`, blanc `#f8fafc`, turquoise `#2dd4bf`, texte `#0f172a`, texte secondaire `#64748b`, cartes `#f8fafc`, bordure `#e5e7eb`, badge `#ccfbf1` / `#115e59`
- Polices : celles du système, plus une police à chasse fixe pour l'accroche et les badges, sans aucun téléchargement
- Pas de formulaire de contact, pas de section progression séparée, pas de section parcours séparée
- Dépôt GitHub public : jamais de mot de passe, de clé ni de fichier `.env` dedans
- Enquêtes : jamais les réponses exactes d'un exercice
- Hébergeur : pas l'offre gratuite de Vercel (usage commercial interdit)
- Partage officiel du site seulement avec au moins une vraie enquête

## Carte des fichiers

| Fichier | Rôle | Tâche |
|---|---|---|
| `src/styles/global.css` | Toutes les couleurs et tous les styles du site | 2 |
| `src/layouts/Base.astro` | La « coquille » HTML commune à toutes les pages | 2 |
| `src/pages/index.astro` | La page d'accueil et ses 5 sections ; tes infos personnelles en haut du fichier | 2, 3, 4 |
| `src/content.config.ts` | La déclaration de la collection `enquetes` et son schéma | 3 |
| `src/content/enquetes/*.md` | Une enquête par fichier | 3, 5 |
| `src/pages/enquetes/[id].astro` | Le modèle de page d'une enquête | 3 |
| `public/cv.pdf` | Ton CV à télécharger | 4 |
| `docs/` | La spécification et ce plan | 1 |

---

### Tâche 1 : Créer le projet, Git et GitHub

**Fichiers :**
- Créer : le dossier `C:\Users\fabri\Desktop\portfolio` (généré par Astro)
- Créer : `docs/2026-12-04-portfolio-soc-design.md` et `docs/2026-12-04-portfolio-soc.md` (copiés depuis le projet Remotion)

**Interfaces :**
- Produit : un projet Astro qui démarre avec `npm run dev`, un dépôt Git local, un dépôt GitHub `portfolio-soc` (le nom `portfolio` est déjà pris par ton ancien dépôt « PortFolio », laissé intact)

- [ ] **Étape 1 : Aller sur le Bureau**

```powershell
cd C:\Users\fabri\Desktop
```

- [ ] **Étape 2 : Créer le projet Astro avec le modèle minimal**

```powershell
npm create astro@latest portfolio -- --template minimal
```

Réponses aux questions de l'assistant : installer les dépendances → **Yes** ; initialiser un dépôt git → **Yes**.

- [ ] **Étape 3 : Entrer dans le projet et le lancer**

```powershell
cd C:\Users\fabri\Desktop\portfolio
```

```powershell
npm run dev
```

Attendu : le terminal affiche une adresse locale (en général `http://localhost:4321`). Dans le navigateur, une page blanche avec le titre « Astro ». Arrêter ensuite le serveur avec `Ctrl + C`.

- [ ] **Étape 4 : Copier la spécification et ce plan dans le projet**

```powershell
New-Item -ItemType Directory -Force docs
```

```powershell
Copy-Item C:\Users\fabri\Desktop\Remotion\docs\superpowers\specs\2026-12-04-portfolio-soc-design.md docs\
```

```powershell
Copy-Item C:\Users\fabri\Desktop\Remotion\docs\superpowers\plans\2026-12-04-portfolio-soc.md docs\
```

- [ ] **Étape 5 : Premier commit**

```powershell
git add -A
```

```powershell
git commit -m "Création du projet Astro et du plan du portfolio"
```

- [ ] **Étape 6 : Vérifier la connexion à GitHub**

```powershell
gh auth status
```

Attendu : « Logged in to github.com ». Sinon, lancer `gh auth login` et suivre les instructions (c'est toi qui te connectes).

- [ ] **Étape 7 : Créer le dépôt GitHub et y envoyer le code**

```powershell
gh repo create portfolio-soc --public --source . --remote origin --push
```

Attendu : une adresse `https://github.com/FabriceLago/portfolio-soc`. En l'ouvrant, on voit les fichiers du projet et le dossier `docs`.

---

### Tâche 2 : La coquille commune et l'en-tête hybride

**Fichiers :**
- Créer : `src/styles/global.css`
- Créer : `src/layouts/Base.astro`
- Remplacer entièrement : `src/pages/index.astro`

**Interfaces :**
- Produit : le composant `Base` avec deux propriétés obligatoires, `titre` (texte) et `description` (texte), qui affiche son contenu à l'endroit du `<slot />`. Les classes CSS `contenu`, `en-tete`, `accroche`, `boutons`, `bouton`, `bouton-principal`, `bouton-secondaire`, `carte`, `meta`, `badge`.

- [ ] **Étape 1 : Créer `src/styles/global.css`**

```css
:root {
  --nuit: #0f172a;
  --blanc: #f8fafc;
  --turquoise: #2dd4bf;
  --texte: #0f172a;
  --texte-2: #64748b;
  --carte: #f8fafc;
  --bordure: #e5e7eb;
  --badge-fond: #ccfbf1;
  --badge-texte: #115e59;
  --lien: #0f766e;
  --mono: ui-monospace, "Cascadia Code", Consolas, monospace;
}

* {
  box-sizing: border-box;
}

body {
  margin: 0;
  font-family: system-ui, sans-serif;
  color: var(--texte);
  background: #ffffff;
  line-height: 1.6;
}

a {
  color: var(--lien);
}

.contenu {
  max-width: 720px;
  margin: 0 auto;
  padding: 0 1.25rem;
}

section {
  padding: 3rem 0;
}

h2 {
  font-size: 1.5rem;
  margin: 0 0 1rem;
}

.en-tete {
  background: var(--nuit);
  color: var(--blanc);
  padding: 4rem 0;
}

.en-tete h1 {
  margin: 0 0 0.5rem;
  font-size: 2.25rem;
}

.accroche {
  font-family: var(--mono);
  color: var(--turquoise);
  margin: 0 0 1.5rem;
}

.boutons {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}

.bouton {
  display: inline-block;
  padding: 0.6rem 1.1rem;
  border: 1px solid var(--turquoise);
  border-radius: 8px;
  font-weight: 500;
  text-decoration: none;
}

.bouton-principal {
  background: var(--turquoise);
  color: var(--nuit);
}

.bouton-secondaire {
  color: var(--turquoise);
}

.carte {
  display: block;
  background: var(--carte);
  border: 1px solid var(--bordure);
  border-radius: 8px;
  padding: 1rem 1.25rem;
  margin-bottom: 1rem;
  color: inherit;
  text-decoration: none;
}

.carte h3 {
  margin: 0 0 0.25rem;
  font-size: 1.1rem;
}

.meta {
  color: var(--texte-2);
  font-size: 0.9rem;
  margin: 0;
}

.badge {
  display: inline-block;
  margin-top: 0.5rem;
  padding: 0.1rem 0.5rem;
  border-radius: 4px;
  background: var(--badge-fond);
  color: var(--badge-texte);
  font-family: var(--mono);
  font-size: 0.8rem;
}
```

- [ ] **Étape 2 : Créer `src/layouts/Base.astro`**

```astro
---
import '../styles/global.css';

interface Props {
  titre: string;
  description: string;
}

const { titre, description } = Astro.props;
---

<!doctype html>
<html lang="fr">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="description" content={description} />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <title>{titre}</title>
  </head>
  <body>
    <slot />
  </body>
</html>
```

- [ ] **Étape 3 : Remplacer tout le contenu de `src/pages/index.astro`**

Remplace `Prénom Nom` par ton vrai nom avant d'enregistrer.

```astro
---
import Base from '../layouts/Base.astro';

const nom = 'Prénom Nom';
---

<Base
  titre={`${nom} · Analyste SOC en formation`}
  description={`Portfolio de ${nom}, en formation pour devenir analyste SOC.`}
>
  <header class="en-tete">
    <div class="contenu">
      <h1>{nom}</h1>
      <p class="accroche">&gt; en formation analyste SOC_</p>
      <div class="boutons">
        <a class="bouton bouton-principal" href="#contact">Me recruter</a>
        <a class="bouton bouton-secondaire" href="#travailler">Travailler avec moi</a>
      </div>
    </div>
  </header>
</Base>
```

- [ ] **Étape 4 : Tester sur grand écran et en taille téléphone**

```powershell
npm run dev
```

Attendu : un bandeau bleu nuit en haut, ton nom en blanc, l'accroche turquoise en police à chasse fixe, deux boutons. Dans le navigateur, `F12` puis `Ctrl + Maj + M` pour passer en taille téléphone : les boutons passent à la ligne au lieu de déborder. Les boutons ne mènent encore nulle part, c'est normal : leurs sections arrivent aux tâches 3 et 4.

- [ ] **Étape 5 : Commit**

```powershell
git add -A
```

```powershell
git commit -m "En-tête hybride et styles du site"
```

---

### Tâche 3 : Les enquêtes (schéma, liste, une page par enquête)

**Fichiers :**
- Créer : `src/content.config.ts`
- Créer : `src/content/enquetes/exemple.md`
- Créer : `src/pages/enquetes/[id].astro`
- Remplacer entièrement : `src/pages/index.astro`

**Interfaces :**
- Consomme : `Base` (`titre`, `description`) et les classes CSS de la tâche 2
- Produit : la collection `enquetes`. Chaque entrée a un `id` (le nom du fichier sans `.md`) et des `data` : `titre` (texte), `date` (date), `plateforme` (texte), `competence` (texte), `outils` (liste de textes), `resume` (texte), `technique` (texte au format `T1234` ou `T1234.001`, facultatif). Une page par enquête à l'adresse `/enquetes/<id>/`.

- [ ] **Étape 1 : Créer `src/content.config.ts`**

```ts
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const enquetes = defineCollection({
  loader: glob({ base: './src/content/enquetes', pattern: '**/*.md' }),
  schema: z.object({
    titre: z.string(),
    date: z.coerce.date(),
    plateforme: z.string(),
    competence: z.string(),
    outils: z.array(z.string()),
    resume: z.string(),
    technique: z
      .string()
      .regex(/^T\d{4}(\.\d{3})?$/)
      .optional(),
  }),
});

export const collections = { enquetes };
```

- [ ] **Étape 2 : Créer l'enquête de démonstration `src/content/enquetes/exemple.md`**

Ce fichier sert seulement à tester. Il sera supprimé à la tâche 5, quand ta première vraie enquête sera prête.

```markdown
---
titre: "EXEMPLE — enquête de démonstration"
date: 2026-12-04
plateforme: Exemple
competence: Analyse de logs
outils: [Exemple]
resume: "Fichier de démonstration, à supprimer quand ta première vraie enquête sera prête."
technique: T1566
---

## Le contexte

Texte de démonstration : la situation simulée par l'exercice.

## Ma démarche

Texte de démonstration : les étapes, ce que j'ai regardé et pourquoi.

## Ma conclusion

Texte de démonstration : vraie attaque ou fausse alerte, et pourquoi.

## Ce que j'ai appris

Texte de démonstration : ce que je ferais autrement la prochaine fois.
```

- [ ] **Étape 3 : Test du filet de sécurité — créer une enquête sans date**

Créer `src/content/enquetes/test-sans-date.md` :

```markdown
---
titre: "Test sans date"
plateforme: Test
competence: Test
outils: [Test]
resume: "Ce fichier doit faire échouer la construction du site."
---

Test.
```

- [ ] **Étape 4 : Vérifier que la construction échoue**

```powershell
npm run build
```

Attendu : **ÉCHEC**. Le message d'erreur cite le fichier `test-sans-date.md` et le champ `date`.

- [ ] **Étape 5 : Supprimer le fichier de test**

```powershell
Remove-Item src\content\enquetes\test-sans-date.md
```

- [ ] **Étape 6 : Créer le modèle de page `src/pages/enquetes/[id].astro`**

```astro
---
import Base from '../../layouts/Base.astro';
import { getCollection, render } from 'astro:content';

export async function getStaticPaths() {
  const enquetes = await getCollection('enquetes');
  return enquetes.map((enquete) => ({
    params: { id: enquete.id },
    props: { enquete },
  }));
}

const { enquete } = Astro.props;
const { Content } = await render(enquete);
const date = enquete.data.date.toLocaleDateString('fr-CH', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
});
---

<Base titre={enquete.data.titre} description={enquete.data.resume}>
  <main class="contenu">
    <p><a href="/#enquetes">← Retour aux enquêtes</a></p>
    <h1>{enquete.data.titre}</h1>
    <p class="meta">
      {enquete.data.plateforme} · {date} · Outils : {enquete.data.outils.join(', ')}
    </p>
    {enquete.data.technique && (
      <span class="badge">MITRE ATT&CK {enquete.data.technique}</span>
    )}
    <article>
      <Content />
    </article>
  </main>
</Base>
```

- [ ] **Étape 7 : Remplacer tout le contenu de `src/pages/index.astro`**

Garde ton vrai nom à la place de `Prénom Nom`.

```astro
---
import Base from '../layouts/Base.astro';
import { getCollection } from 'astro:content';

const nom = 'Prénom Nom';

const enquetes = (await getCollection('enquetes')).sort(
  (a, b) => b.data.date.getTime() - a.data.date.getTime()
);

const formatDate = (date: Date) =>
  date.toLocaleDateString('fr-CH', { day: 'numeric', month: 'long', year: 'numeric' });
---

<Base
  titre={`${nom} · Analyste SOC en formation`}
  description={`Portfolio de ${nom}, en formation pour devenir analyste SOC.`}
>
  <header class="en-tete">
    <div class="contenu">
      <h1>{nom}</h1>
      <p class="accroche">&gt; en formation analyste SOC_</p>
      <div class="boutons">
        <a class="bouton bouton-principal" href="#contact">Me recruter</a>
        <a class="bouton bouton-secondaire" href="#travailler">Travailler avec moi</a>
      </div>
    </div>
  </header>

  <main class="contenu">
    <section id="enquetes">
      <h2>Mes enquêtes</h2>
      {enquetes.map((enquete) => (
        <a class="carte" href={`/enquetes/${enquete.id}/`}>
          <h3>{enquete.data.titre}</h3>
          <p class="meta">
            {enquete.data.plateforme} · {formatDate(enquete.data.date)} · {enquete.data.competence}
          </p>
          <p>{enquete.data.resume}</p>
          {enquete.data.technique && <span class="badge">{enquete.data.technique}</span>}
        </a>
      ))}
    </section>
  </main>
</Base>
```

- [ ] **Étape 8 : Vérifier que la construction réussit**

```powershell
npm run build
```

Attendu : **SUCCÈS**, et la liste des pages construites contient `/enquetes/exemple/index.html`.

- [ ] **Étape 9 : Tester dans le navigateur**

```powershell
npm run dev
```

Attendu : sous l'en-tête, la section « Mes enquêtes » avec une carte « EXEMPLE » et le badge `T1566`. En cliquant sur la carte, on arrive sur sa page avec les 4 parties ; le lien « ← Retour aux enquêtes » ramène à la liste. Vérifier aussi en taille téléphone.

- [ ] **Étape 10 : Commit**

```powershell
git add -A
```

```powershell
git commit -m "Collection des enquêtes, liste et page par enquête"
```

---

### Tâche 4 : Projets, Travailler avec moi, Contact et CV

**Fichiers :**
- Créer : `public/cv.pdf` (ton CV, que tu fournis)
- Remplacer entièrement : `src/pages/index.astro`

**Interfaces :**
- Consomme : `Base`, la collection `enquetes`, les classes CSS de la tâche 2
- Produit : les ancres `#travailler` et `#contact` visées par les boutons de l'en-tête

- [ ] **Étape 1 : Décider des projets affichés**

Avec Claude : confirmer la liste (2 ou 3 au maximum) et la phrase de chaque projet. Règle : seulement ce que tu peux expliquer en 2 minutes. Le code ci-dessous part de BoutiqueSûre et de CYBERHACKYRA (marqué « en construction ») ; adapter les textes à la décision prise.

- [ ] **Étape 2 : Déposer ton CV**

Copier ton CV au format PDF dans le dossier `public`, sous le nom exact `cv.pdf`. Vérifier qu'il ne contient ni ton adresse postale complète ni ta date de naissance s'il sera public.

- [ ] **Étape 3 : Remplacer tout le contenu de `src/pages/index.astro`**

Remplace les 5 valeurs en haut du fichier par tes vraies informations avant d'enregistrer.

```astro
---
import Base from '../layouts/Base.astro';
import { getCollection } from 'astro:content';

const nom = 'Prénom Nom';
const email = 'ton.email@exemple.ch';
const linkedin = 'https://www.linkedin.com/in/ton-profil';
const github = 'https://github.com/ton-pseudo';
const boutiqueSure = 'https://adresse-de-boutiquesure';

const enquetes = (await getCollection('enquetes')).sort(
  (a, b) => b.data.date.getTime() - a.data.date.getTime()
);

const formatDate = (date: Date) =>
  date.toLocaleDateString('fr-CH', { day: 'numeric', month: 'long', year: 'numeric' });
---

<Base
  titre={`${nom} · Analyste SOC en formation`}
  description={`Portfolio de ${nom}, en formation pour devenir analyste SOC.`}
>
  <header class="en-tete">
    <div class="contenu">
      <h1>{nom}</h1>
      <p class="accroche">&gt; en formation analyste SOC_</p>
      <div class="boutons">
        <a class="bouton bouton-principal" href="#contact">Me recruter</a>
        <a class="bouton bouton-secondaire" href="#travailler">Travailler avec moi</a>
      </div>
    </div>
  </header>

  <main class="contenu">
    <section id="enquetes">
      <h2>Mes enquêtes</h2>
      {enquetes.map((enquete) => (
        <a class="carte" href={`/enquetes/${enquete.id}/`}>
          <h3>{enquete.data.titre}</h3>
          <p class="meta">
            {enquete.data.plateforme} · {formatDate(enquete.data.date)} · {enquete.data.competence}
          </p>
          <p>{enquete.data.resume}</p>
          {enquete.data.technique && <span class="badge">{enquete.data.technique}</span>}
        </a>
      ))}
    </section>

    <section id="projets">
      <h2>Mes projets</h2>
      <div class="carte">
        <h3>BoutiqueSûre</h3>
        <p class="meta">Next.js · Supabase</p>
        <p>Un service qui vérifie la sécurité des boutiques en ligne et explique les problèmes trouvés.</p>
      </div>
      <div class="carte">
        <h3>CYBERHACKYRA</h3>
        <p class="meta">Django · HTMX · Three.js · en construction</p>
        <p>Une plateforme pour apprendre la cybersécurité par la pratique.</p>
      </div>
    </section>

    <section id="travailler">
      <h2>Travailler avec moi</h2>
      <p>
        Vous avez une petite boutique en ligne ? Je vérifie sa sécurité et je vous explique, en mots
        simples, ce qu'il faut corriger.
      </p>
      <p><a href={boutiqueSure}>Découvrir BoutiqueSûre</a></p>
    </section>

    <section id="contact">
      <h2>Contact</h2>
      <ul>
        <li><a href={`mailto:${email}`}>{email}</a></li>
        <li><a href={linkedin}>LinkedIn</a></li>
        <li><a href={github}>GitHub</a></li>
        <li><a href="/cv.pdf" download>Télécharger mon CV (PDF)</a></li>
      </ul>
    </section>
  </main>
</Base>
```

- [ ] **Étape 4 : Tester chaque lien à la main**

```powershell
npm run dev
```

Attendu : le bouton « Me recruter » descend à Contact, « Travailler avec moi » descend à sa section. Le lien e-mail ouvre la messagerie, LinkedIn, GitHub et BoutiqueSûre ouvrent les bonnes pages, le CV se télécharge. Vérifier aussi en taille téléphone.

- [ ] **Étape 5 : Vérifier la construction**

```powershell
npm run build
```

Attendu : **SUCCÈS**.

- [ ] **Étape 6 : Commit et envoi sur GitHub**

```powershell
git add -A
```

```powershell
git commit -m "Sections projets, travailler avec moi et contact"
```

```powershell
git push
```

---

### Tâche 5 : Ta première vraie enquête

Cette tâche se fait en parallèle des tâches 2 à 4, au rythme de ta formation SOC.

**Fichiers :**
- Créer : `src/content/enquetes/<nom-court>.md` (exemple de nom : `phishing-email-1.md`, sans espace ni accent)
- Supprimer : `src/content/enquetes/exemple.md`

**Interfaces :**
- Consomme : le schéma de la collection `enquetes` (tâche 3)

- [ ] **Étape 1 : Faire un exercice SOC** sur une plateforme d'entraînement (TryHackMe, LetsDefend, CyberDefenders…). Noter au fur et à mesure ce que tu regardes et pourquoi.

- [ ] **Étape 2 : Vérifier les règles de publication** de cette plateforme pour cet exercice.

- [ ] **Étape 3 : Écrire l'enquête** en copiant la structure de `exemple.md` : les infos en haut, puis les 4 parties (contexte, démarche, conclusion, ce que j'ai appris). 300 à 600 mots, sans aucune réponse exacte. Mettre `technique` seulement si tu es sûr du numéro MITRE.

- [ ] **Étape 4 : Ajouter les captures d'écran** dans `public/enquetes/<nom-court>/` (floutées si elles montrent une réponse), et les afficher dans le texte avec `![description de la capture](/enquetes/<nom-court>/capture-1.png)`.

- [ ] **Étape 5 : Supprimer l'enquête de démonstration**

```powershell
Remove-Item src\content\enquetes\exemple.md
```

- [ ] **Étape 6 : Vérifier**

```powershell
npm run build
```

Attendu : **SUCCÈS**. Puis `npm run dev` : ta vraie enquête apparaît dans la liste, et plus aucune carte « EXEMPLE ».

- [ ] **Étape 7 : Relecture par Claude, puis commit**

```powershell
git add -A
```

```powershell
git commit -m "Première enquête"
```

```powershell
git push
```

---

### Tâche 6 : Mise en ligne et nom de domaine

**Fichiers :** aucun en principe. La configuration se fait chez l'hébergeur.

- [ ] **Étape 1 : Vérification avant publication**

| Point | Comment vérifier |
|---|---|
| Au moins une vraie enquête | `src/content/enquetes/` contient ton fichier |
| Plus d'enquête de démonstration | `exemple.md` n'existe plus |
| Construction sans erreur | `npm run build` → SUCCÈS |
| Infos personnelles remplies | Plus aucun `Prénom Nom` ni `exemple` dans `src/pages/index.astro` |
| Aucun secret dans le dépôt | Aucun fichier `.env` ni mot de passe sur GitHub |

- [ ] **Étape 2 : Choisir l'hébergeur.** Claude vérifie à ce moment les conditions actuelles des offres gratuites de Netlify et de Cloudflare Pages (usage commercial autorisé ?) et te présente le choix.

- [ ] **Étape 3 : Créer ton compte chez l'hébergeur choisi** (c'est toi qui le crées) et le relier à ton dépôt GitHub `portfolio-soc`.

- [ ] **Étape 4 : Régler la construction** chez l'hébergeur : commande de construction `npm run build`, dossier publié `dist`.

- [ ] **Étape 5 : Tester l'adresse gratuite** fournie par l'hébergeur : toutes les vérifications de la tâche 4 (étape 4), sur ordinateur et sur ton téléphone.

- [ ] **Étape 6 : Tester la mise à jour automatique** : modifier une phrase, faire `git commit` puis `git push`, et vérifier que l'adresse en ligne affiche la modification après environ une minute.

- [ ] **Étape 7 : Nom de domaine.** Claude vérifie la disponibilité et le prix du nom choisi ; c'est toi qui fais l'achat. Ensuite, relier le domaine à l'hébergeur en suivant sa documentation, et vérifier que le site s'ouvre à la nouvelle adresse en `https://`.

- [ ] **Étape 8 : Partage officiel** : ajouter l'adresse du site sur ton CV, ton profil LinkedIn et ton profil GitHub.
