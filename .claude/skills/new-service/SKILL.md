---
name: new-service
description: Créer un service métier YoTrader (Firebase, API marché, calcul P&L) avec TypeScript strict dans le dossier services/
---

# Créer un nouveau service YoTrader

Quand ce skill est invoqué, crée un service métier dans `services/`.

## Architecture des services existants

- `services/firebase.ts` — config Firebase (Firestore, Auth, Storage)
- `services/tradeService.ts` — CRUD trades Firestore
- `services/marketService.ts` — appels APIs marchés (CoinGecko, Yahoo Finance proxy, ExchangeRate)
- `services/pnlCalculator.ts` — calculs P&L avec levier
- `services/strategyService.ts` — gestion stratégie et score de discipline

## Formules P&L obligatoires

```
LONG  : PnL = (exitPrice - entryPrice) × quantity × leverage
SHORT : PnL = (entryPrice - exitPrice) × quantity × leverage
PnL%  : PnL / (entryPrice × quantity) × 100
```

## APIs marchés disponibles

- **Crypto** : CoinGecko REST API (gratuit, 30 req/min)
- **Forex** : ExchangeRate-API / frankfurter.app (gratuit)
- **Actions / Indices** : Yahoo Finance via le backend Node.js (`backend/`)
- **Cache** : minimum 30 secondes entre deux appels API

## Structure de base d'un service

```ts
import { db } from './firebase';
// autres imports selon le service

// Toujours typer les paramètres et retours
export async function nomFonction(param: Type): Promise<ReturnType> {
  try {
    // logique
  } catch (error) {
    console.error('[NomService] nomFonction:', error);
    throw error;
  }
}
```

## Instructions

1. Demande le nom et la responsabilité du service si non précisé
2. Place le fichier dans `services/`
3. Toujours utiliser `async/await` avec `try/catch`
4. Toujours logguer les erreurs avec le préfixe `[NomService]`
5. Typer tous les paramètres et valeurs de retour (pas de `any`)
6. Les types Firestore viennent de `types/index.ts`
7. Pour les appels API marchés : implémenter un cache de 30 secondes minimum
8. Pour les services Firebase : vérifier que l'utilisateur est authentifié avant toute opération
