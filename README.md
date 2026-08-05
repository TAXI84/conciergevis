# ConciergeVis

Fondation du MVP ConciergeVis : une application web responsive pour orienter les clients vers les bons services, préparer leurs demandes et suivre leurs conversations.

## Prérequis

- Node.js 22 ou version LTS plus récente
- npm 10 ou plus récent
- Un projet Supabase (optionnel tant que les fonctions connectées ne sont pas activées)

## Installation

```bash
git clone https://github.com/TAXI84/conciergevis.git
cd conciergevis
npm install
cp .env.example .env.local
```

Sous PowerShell, utilisez `Copy-Item .env.example .env.local` à la place de `cp`.

## Lancement local

```bash
npm run dev
```

Ouvrez ensuite [http://localhost:3000](http://localhost:3000).

## Variables d’environnement

| Variable | Usage |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | URL publique du projet Supabase |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Clé publique anonyme Supabase (jamais de clé `service_role`) |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Numéro WhatsApp au format international |
| `NEXT_PUBLIC_PHONE_NUMBER` | Numéro de téléphone au format international |

Copiez `.env.example` vers `.env.local` et renseignez les valeurs localement. Les fichiers `.env*` réels restent ignorés par Git.

Pour un nouveau projet Supabase, utilisez la clé **publishable** moderne dans `NEXT_PUBLIC_SUPABASE_ANON_KEY`. Ne placez jamais une clé secrète ou `service_role` dans une variable `NEXT_PUBLIC_*`.

## Supabase et authentification

Le projet utilise `@supabase/ssr` pour partager les sessions entre le navigateur et les Server Components :

- `lib/supabase/client.ts` crée le client navigateur ;
- `lib/supabase/server.ts` crée un client serveur par requête ;
- `proxy.ts` rafraîchit et valide les sessions via `getClaims()` ;
- les pages `/compte/**` confirment l’utilisateur auprès de Supabase avant d’afficher des données ;
- `/auth/confirm` traite les confirmations email PKCE ;
- `/auth/signout` termine la session.

La récupération de mot de passe utilise `/mot-de-passe-oublie`, puis `/reinitialiser-mot-de-passe` après la validation du lien. En production, configurez l’URL de votre site et les URL de redirection correspondantes dans Supabase Auth, ainsi qu’un SMTP personnalisé : le service email par défaut est limité et ne convient pas à la production.

La migration initiale se trouve dans `supabase/migrations/`. Elle crée les profils, demandes, conversations et messages avec RLS activée et des politiques limitées au propriétaire.

Commandes Supabase utiles :

```bash
npx supabase --version
npx supabase migration list --local
```

Les types de base générés sont versionnés dans `types/database.ts`.

## Parcours de demande

Le parcours MVP est opérationnel :

1. le client choisit un service ou ouvre `/simulation` ;
2. il décrit son besoin, son urgence, son lieu et son canal de contact ;
3. une Server Action valide les champs et confirme l’utilisateur ;
4. la fonction SQL `create_request_with_conversation` crée atomiquement la demande, la conversation et le premier message ;
5. le client suit ses demandes dans `/compte/demandes` et échange dans `/compte/conversations/[id]`.

La fonction SQL utilise les droits de l’appelant (`SECURITY INVOKER`) et reste inaccessible au rôle anonyme. Un client authentifié peut créer et consulter ses demandes et conversations, mais ne peut ni les supprimer ni modifier leur statut ; ces opérations seront réservées au futur espace équipe.

## Profil client

La page `/compte/profil` permet au client connecté de maintenir son nom, son téléphone, son organisation et son type de profil. La mise à jour est soumise aux politiques RLS : chaque utilisateur ne peut modifier que son propre profil.

## Espace équipe

La route `/equipe` permet aux membres de l’équipe de consulter les demandes, de mettre à jour leur statut et de répondre aux clients. Elle dépend de la migration `staff_operations_access` et reste fermée à tous les autres comptes grâce aux politiques RLS.

Pour activer le premier administrateur après application de la migration, créez d’abord son compte via `/inscription`, puis exécutez dans l’éditeur SQL Supabase en remplaçant l’adresse :

```sql
insert into public.staff_users (user_id, role)
select id, 'admin'
from auth.users
where email = 'administrateur@votre-domaine.fr';
```

Ne donnez jamais de rôle équipe depuis le navigateur, et ne placez jamais de clé `service_role` dans l’application.

## Commandes de vérification

```bash
npm run lint
npm run build
npm run start
```

## Stack

- Next.js avec App Router
- React et TypeScript strict
- Tailwind CSS
- ESLint
- Supabase (`@supabase/supabase-js` et `@supabase/ssr`)
- npm

## Structure du projet

```text
app/                 Routes, layouts et styles globaux
components/          Composants d’interface partagés
lib/                 Utilitaires, profils et clients Supabase
public/              Ressources statiques
supabase/            Futurs fichiers Supabase (migrations, fonctions)
types/               Types métier partagés
```

Les routes initiales couvrent l’accueil, les services, le simulateur, le contact, l’authentification et l’espace compte. Les formulaires métier et l’interface détaillée des conversations seront ajoutés progressivement.
