# Backoffice GOBLAIRE GROUP

Adresse : `/admin` (connexion : `/admin/connexion`). Base de données : projet Supabase `goblaire-backoffice` (`lxarjhbydibmwzdslbbo`).

## Rôles

| Rôle | Accès |
| --- | --- |
| Administrateur | Tout, y compris Équipe et accès |
| Éditeur | Actualités, offres d’emploi, direction |
| Commercial | Messages, clients, devis, factures |

Les droits sont vérifiés par la base elle-même (RLS) : un compte désactivé ne peut plus rien lire ni modifier.

## Mise en service (une seule fois)

1. **Supabase, Authentication, URL Configuration**
   - Site URL : `https://zany-darkgray-narwhal-27.hostingersite.com` (puis le domaine définitif).
   - Redirect URLs : ajouter `https://zany-darkgray-narwhal-27.hostingersite.com/**` et `http://localhost:3000/**`.
2. **Supabase, Authentication, Sign In / Providers** : désactiver « Allow new users to sign up ». Les invitations continuent de fonctionner ; personne ne peut créer de compte seul.
3. **Clé secrète** (nécessaire pour inviter depuis le backoffice) : Supabase, Project Settings, API Keys, copier la clé `sb_secret_…`, puis l’ajouter dans Hostinger comme variable d’environnement `SUPABASE_SECRET_KEY` et redéployer. Ne jamais la mettre dans le code.
4. **Premier compte** : Supabase, Authentication, Users, Invite user, avec votre adresse. Ouvrez le lien reçu, choisissez votre mot de passe. Votre compte est ensuite passé administrateur.

## Contenu du site

Actualités, offres d’emploi et direction sont lus dans Supabase. Chaque enregistrement met le site à jour immédiatement ; sinon les pages se relisent toutes les 5 minutes. Si la base ne répond pas, le site affiche le contenu de `src/content`.

## Devis et factures

Numérotation annuelle automatique : `DEV-2026-0001`, `FAC-2026-0001`. Pour envoyer un document au client : « Imprimer ou PDF », enregistrer en PDF, joindre à l’e-mail.

## Migrations

Les fichiers de `supabase/migrations` sont appliqués dans l’ordre. Ils sont déjà appliqués sur le projet.
