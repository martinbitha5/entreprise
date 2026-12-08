# GOBLAIRE GROUP — Site institutionnel officiel

Site corporate bilingue (anglais par défaut, français) de **GOBLAIRE GROUP** et de ses trois divisions :
**GOBLAIRE TECH**, **GOBLAIRE TRAVEL** et **GOBLAIRE DIGITAL**.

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

| Page | URL (EN / FR) |
| --- | --- |
| Accueil | `/en` · `/fr` |
| Qui sommes-nous | `/en/about` |
| Nos activités | `/en/businesses` |
| Pages divisions | `/en/businesses/tech` · `/travel` · `/digital` |
| Produits (catalogue filtrable) | `/en/products` · fiche : `/en/products/<slug>` |
| Innovation | `/en/innovation` |
| Carrières | `/en/careers` |
| Actualités | `/en/news` · article : `/en/news/<slug>` |
| Contact (formulaire) | `/en/contact` |
| Mentions légales & confidentialité | `/en/legal` |

Toute URL sans préfixe de langue redirige vers l'anglais (`/about` → `/en/about`).
Le sélecteur EN / FR conserve la page en cours.

## Architecture

- **Next.js 16 (App Router) + TypeScript**, pages générées statiquement.
- `src/app/[locale]/…` : une route par page, pour chaque langue.
- `src/i18n/dictionaries/en.ts` et `fr.ts` : tous les textes de l'interface et des pages.
  Le fichier français est typé sur l'anglais : une traduction manquante provoque une erreur de compilation.
- `src/content/` : contenus structurés (divisions, produits, actualités), bilingues.
- `src/components/` : composants réutilisables (header, footer, cartes, formulaire…).
- `src/app/globals.css` : design system (couleurs, typographie, grilles, composants).
- `src/proxy.ts` : redirection vers la langue par défaut.
- SEO : métadonnées par page, balises `hreflang`, Open Graph, `sitemap.xml`, `robots.txt`, données structurées JSON-LD.

## Modifier le contenu

- **Ajouter un produit** : ajouter une entrée dans `src/content/products.ts`.
  La carte, la fiche produit, le filtre et le sitemap sont générés automatiquement.
- **Publier une actualité** : ajouter une entrée en tête de `src/content/news.ts`.
- **Textes des pages** : `src/i18n/dictionaries/en.ts` et `fr.ts`.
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

- Adresse e-mail institutionnelle (page Contact, actuellement « To be announced »).
- Mentions légales : immatriculation, siège, directeur de la publication (page `/legal`).
- Noms, statuts et calendriers définitifs des produits (`src/content/products.ts`).
- Branchement du formulaire de contact (`CONTACT_WEBHOOK_URL`).
