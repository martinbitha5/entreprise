# GOBLAIRE GROUP : site institutionnel officiel

Site institutionnel en français de **GOBLAIRE GROUP**, groupe congolais (République démocratique du Congo)
de technologies et de services, et de ses trois activités : **GOBLAIRE TECH**, **GOBLAIRE TRAVEL** et **GOBLAIRE DIGITAL**.

## Démarrage

Prérequis : Node.js 20 ou plus récent.

```bash
npm install
npm run dev        # développement : http://localhost:3000
```

Production :

```bash
npm run build
npm start          # http://localhost:3000
```

`npm run lint` vérifie les types TypeScript.

## Pages

| Page | URL |
| --- | --- |
| Accueil | `/` |
| Qui sommes-nous | `/a-propos` |
| Nos activités | `/activites` |
| Pages des activités | `/activites/tech` · `/activites/travel` · `/activites/digital` |
| Produits du groupe | `/produits` · fiche : `/produits/<slug>` |
| Innovation | `/innovation` |
| Carrières | `/carrieres` |
| Actualités | `/actualites` · article : `/actualites/<slug>` |
| Contact (formulaire) | `/contact` |
| Mentions légales et confidentialité | `/mentions-legales` |

Les anciennes adresses (`/en/...`, `/fr/...`, `/about`, `/businesses/...`) redirigent de façon permanente vers les nouvelles.

## Architecture

- **Next.js 16 (App Router) + TypeScript**, pages générées statiquement.
- `src/app/…` : une route par page.
- `src/i18n/dictionaries/fr.ts` : tous les textes de l'interface et des pages.
- `src/content/` : contenus structurés (activités, produits, actualités).
- `src/components/` : composants réutilisables (en-tête, pied de page, cartes, formulaire…).
- `src/app/globals.css` : design system (couleurs, typographie, grilles, composants).
- `src/proxy.ts` : redirection des anciennes adresses.
- SEO : métadonnées par page, Open Graph, `sitemap.xml`, `robots.txt`, données structurées JSON-LD.

## Activités et produits

Les **activités** (TECH, TRAVEL, DIGITAL) décrivent des métiers et des services.
Les **produits** appartiennent à GOBLAIRE GROUP et ne sont rattachés à aucune activité.
Seuls les produits dont le développement a commencé sont publiés.

## Modifier le contenu

- **Ajouter un produit** : ajouter une entrée dans `src/content/products.ts`.
  La carte, la fiche produit et le sitemap sont générés automatiquement.
- **Publier une actualité** : ajouter une entrée en tête de `src/content/news.ts`.
- **Textes des pages** : `src/i18n/dictionaries/fr.ts`.
- **Photos** : `public/images/` (photos Unsplash, licence libre).

## Formulaire de contact

Le formulaire valide les données côté navigateur **et** côté serveur (`src/app/api/contact/route.ts`),
avec une protection anti-spam (champ piège).

Pour recevoir les messages, définir la variable d'environnement `CONTACT_WEBHOOK_URL`
(URL d'un service e-mail, CRM ou outil d'automatisation qui accepte un POST JSON).
Sans cette variable, les messages sont acceptés mais seulement journalisés sur le serveur.

## Variables d'environnement

| Variable | Rôle |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | URL publique du site (balises canoniques, sitemap, Open Graph). Ex. `https://www.example.com` |
| `CONTACT_WEBHOOK_URL` | Destination des messages du formulaire de contact |

## À compléter avant la mise en ligne

- Adresse e-mail institutionnelle (page Contact, actuellement « Bientôt disponible »).
- Mentions légales : immatriculation, siège, directeur de la publication (page `/mentions-legales`).
- Noms, statuts et calendriers définitifs des produits (`src/content/products.ts`).
- Branchement du formulaire de contact (`CONTACT_WEBHOOK_URL`).
