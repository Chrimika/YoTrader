---
name: new-component
description: Créer un composant React Native réutilisable pour YoTrader avec le design system dark mode et TypeScript strict
---

# Créer un nouveau composant YoTrader

> **RÈGLE N°1** : Avant d'écrire une seule ligne, lis et applique intégralement le skill [mobile-design](../mobile-design/SKILL.md). Chaque couleur, chaque spacing, chaque feedback tactile vient de ce document. Aucune exception.

---

## Checklist avant de commencer

1. Lire [mobile-design](../mobile-design/SKILL.md) en entier
2. Vérifier dans `components/` que le composant n'existe pas déjà
3. Identifier si le composant est tapable → prévoir feedback pressed
4. Identifier les états nécessaires : loading, vide, erreur

---

## Structure minimale obligatoire

```tsx
import { View, Text, StyleSheet, Pressable } from 'react-native';

interface NomComposantProps {
  // props typées — jamais de any
}

export function NomComposant({ ...props }: NomComposantProps) {
  return (
    <View style={styles.container}>
      {/* contenu */}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#161B22',  // fond carte — OBLIGATOIRE
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#21262D',
  },
});
```

---

## Règles spécifiques aux composants

- **Named export** obligatoire (`export function`, pas `export default`)
- Interface TypeScript pour toutes les props — jamais de `any`
- Si tapable : utiliser `Pressable` avec état `pressed` → `backgroundColor: '#1C2128'`
- Si affiche P&L : vert `#00C896` si positif, rouge `#FF4D4D` si négatif
- Si affiche un prix : `fontFamily: 'Montserrat_700Bold'` obligatoire
- Si charge des données : prévoir état `loading` (skeleton) et `error`
- Taille tactile minimum 44×44pt — utiliser `hitSlop` si nécessaire
- Aucun texte sans `color` défini explicitement

---

## Ordre de construction d'un composant

1. Interface TypeScript des props
2. Structure JSX de base
3. Styles (couleurs du design system)
4. Feedback pressed (si tapable)
5. États loading / erreur (si données async)
6. Vérification checklist [mobile-design](../mobile-design/SKILL.md) section 8
