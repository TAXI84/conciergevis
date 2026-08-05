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

Les routes initiales couvrent l’accueil, les services, le simulateur, le contact, l’authentification et l’espace compte. Les fonctions métier et la connexion à un projet Supabase seront ajoutées progressivement.
