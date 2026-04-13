---
name: check-rules
description: Vérifier que le code YoTrader respecte l'architecture du blueprint, le design system et les bonnes pratiques du projet
---

# Vérifier les règles YoTrader

Quand ce skill est invoqué, audite le code fourni ou les fichiers récents et vérifie les points suivants.

## Checklist Design System

- [ ] Fond principal `#0D0F14` (pas de blanc, pas de gris clair)
- [ ] Fond cartes `#161B22`
- [ ] Accent vert `#00C896` pour les éléments positifs / CTA
- [ ] Rouge `#FF4D4D` pour les pertes / alertes critiques
- [ ] Or `#F0B429` pour les warnings
- [ ] Texte `#E6EDF3`
- [ ] Pas de couleurs codées en dur hors de ces valeurs

## Checklist Architecture

- [ ] Les écrans sont dans `app/`
- [ ] Les composants réutilisables sont dans `components/`
- [ ] La logique métier est dans `services/` (pas dans les composants)
- [ ] L'état global est dans `stores/` (Zustand)
- [ ] Les types TypeScript sont dans `types/index.ts`
- [ ] Les utilitaires sont dans `utils/`

## Checklist TypeScript

- [ ] Pas de `any`
- [ ] Toutes les props ont une interface définie
- [ ] Les fonctions async ont un type de retour `Promise<T>`
- [ ] Les erreurs sont catchées avec `try/catch`

## Checklist Sécurité

- [ ] Pas de clés API dans le code source (utiliser `.env`)
- [ ] Les règles Firestore vérifient `request.auth.uid == userId`
- [ ] Pas de données sensibles loggées en console

## Checklist Performance

- [ ] Les appels API marchés ont un cache de 30s minimum
- [ ] Pas d'appel API dans un `useEffect` sans dépendances contrôlées
- [ ] La pagination Firestore est en place (20 trades max par chargement)

## Checklist Formules P&L

- [ ] LONG : `(exitPrice - entryPrice) × quantity × leverage`
- [ ] SHORT : `(entryPrice - exitPrice) × quantity × leverage`
- [ ] Le levier est appliqué (pas oublié)
- [ ] Le signe est correct selon la direction

## Instructions

1. Lis les fichiers récemment modifiés ou ceux fournis par l'utilisateur
2. Vérifie chaque point de la checklist
3. Signale les violations clairement avec le fichier et la ligne
4. Propose une correction pour chaque violation
5. Donne un score final : X/Y points respectés
