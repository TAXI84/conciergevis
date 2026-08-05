# Supabase

Ce dossier contient la configuration locale et les migrations versionnées de ConciergeVis.

- `config.toml` décrit l’environnement Supabase local.
- `migrations/` contient le schéma reproductible et ses politiques RLS.
- Les clients applicatifs typés sont dans `lib/supabase/`.

Aucun secret ni identifiant d’accès privé n’est versionné. Utilisez `.env.local` pour les valeurs propres à votre environnement.
