---
name: new-screen
description: Créer un nouvel écran Expo Router pour YoTrader avec le design system dark mode, les bonnes couleurs et la structure TypeScript correcte
---

# Créer un nouvel écran YoTrader

> **RÈGLE N°1** : Avant d'écrire une seule ligne, lis et applique intégralement le skill [mobile-design](../mobile-design/SKILL.md). Chaque décision visuelle, chaque layout, chaque interaction vient de ce document. Aucune exception.

---

## Checklist avant de commencer

1. Lire [mobile-design](../mobile-design/SKILL.md) en entier
2. Identifier l'emplacement de l'écran (`app/(tabs)/`, `app/trade/`, `app/(auth)/`)
3. Identifier les états : loading, vide, erreur, données
4. Planifier les composants nécessaires

---

## Structure minimale obligatoire

```tsx
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function NomEcran() {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* contenu */}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0D0F14',  // OBLIGATOIRE
  },
  content: {
    padding: 16,
    paddingBottom: 100, // espace tab bar — OBLIGATOIRE
  },
});
```

---

## Règles spécifiques aux écrans

- `SafeAreaView` TOUJOURS en conteneur racine
- `backgroundColor: '#0D0F14'` sur le conteneur — jamais blanc
- `export default` obligatoire (Expo Router)
- TypeScript strict — pas de `any`
- Implémenter les 3 états : loading (skeleton), vide (empty state), erreur
- `showsVerticalScrollIndicator={false}` sur tous les ScrollView/FlatList
- `paddingBottom: 100` dans `contentContainerStyle` pour les listes

---

## Ordre de construction d'un écran

1. Layout de base (SafeAreaView + fond)
2. Header / titre de l'écran
3. État loading (skeleton)
4. État vide (empty state)
5. État erreur
6. Contenu principal avec vraies données
7. Interactions / feedbacks pressed
8. Vérification checklist [mobile-design](../mobile-design/SKILL.md) section 8
