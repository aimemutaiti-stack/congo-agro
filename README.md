# Congo Agro — première interface React + Supabase

## Prérequis
- Node.js 20 ou supérieur
- Un projet Supabase existant

## Installation
1. Décompresser le dossier.
2. Dans un terminal, ouvrir le dossier `congo-agro-app`.
3. Exécuter `npm install`.
4. Copier `.env.example` vers `.env`.
5. Renseigner `VITE_SUPABASE_URL` et `VITE_SUPABASE_ANON_KEY` avec les valeurs publiques du projet Supabase (Project URL et anon/publishable key).
6. Exécuter `npm run dev`.
7. Ouvrir l'adresse locale indiquée par Vite.

Pour une version de production : `npm run build`.

## Fonctionnalités de cette première base
- Inscription et connexion par e-mail/mot de passe.
- Sélection acheteur/producteur lors de l'inscription (via les métadonnées lues par le trigger de profil existant).
- Catalogue des produits actifs.
- Publication de produits par le producteur connecté.
- Panier et création de commande via `public.create_order`.
- Consultation des commandes visibles par l'utilisateur.
- Annulation par le producteur via `public.cancel_order_by_producer`.
- Paiement explicitement simulé : aucun prestataire ni argent réel n'est connecté.

## Sécurité
- Utiliser uniquement la clé publique anon/publishable dans le navigateur.
- Ne jamais utiliser `service_role` dans le frontend.
- La sécurité repose sur les politiques RLS et les fonctions RPC déjà installées dans Supabase.
- Pour la mise en production, faire auditer les politiques RLS, ajouter les flux de changement de statut, le stockage d'images, la récupération de mot de passe, les validations métier et les tests end-to-end.

## À savoir
Pour cette première version, un panier doit contenir des produits d'un seul producteur et d'une seule devise. Les mises à jour de statut autres que l'annulation producteur ne sont pas encore proposées car aucune fonction sécurisée correspondante n'a été installée.
