---
name: mobile-design
description: Référence design ultra-précise pour YoTrader. Applique systématiquement ces règles pour garantir des interfaces fluides, cohérentes et jamais cassées sur iOS et Android.
---

# YoTrader — Design System Mobile Ultra-Précis

Ce document est la loi du design YoTrader. Chaque écran, chaque composant, chaque interaction doit respecter ces règles sans exception.

---

## 1. TOKENS DE DESIGN (valeurs fixes, jamais changer)

```ts
// Couleurs
const COLORS = {
  // Fonds
  bgPrimary:    '#0D0F14',   // fond de tous les écrans
  bgCard:       '#161B22',   // fond des cartes, modals, inputs
  bgCardHover:  '#1C2128',   // état pressed d'une carte

  // Accents
  green:        '#00C896',   // profit, succès, CTA principal
  greenDim:     '#00C89620', // fond badge profit (20% opacité)
  gold:         '#F0B429',   // warning, alerte douce
  goldDim:      '#F0B42920',
  red:          '#FF4D4D',   // perte, erreur, danger
  redDim:       '#FF4D4D20',

  // Textes
  textPrimary:  '#E6EDF3',   // titres, valeurs importantes
  textSecondary:'#8B949E',   // labels, sous-titres, placeholders
  textMuted:    '#484F58',   // texte désactivé, hints

  // Bordures
  border:       '#21262D',   // séparateurs, bordures de cartes
  borderFocus:  '#00C896',   // bordure input actif

  // Overlay
  overlay:      '#0D0F14CC', // fond modal (80% opacité)
};

// Espacement — grille de 4px STRICTE
const SPACING = {
  xs:   4,
  sm:   8,
  md:  16,
  lg:  24,
  xl:  32,
  xxl: 48,
};

// Border radius
const RADIUS = {
  sm:   8,   // boutons, badges, inputs
  md:  12,   // cartes, composants
  lg:  16,   // bottom sheets, modals
  xl:  24,   // pills, tags ronds
  full: 999, // cercles parfaits
};

// Typographie — Montserrat (police principale de YoTrader)
const TYPOGRAPHY = {
  h1:      { fontSize: 28, fontFamily: 'Montserrat_700Bold',   lineHeight: 36 },
  h2:      { fontSize: 22, fontFamily: 'Montserrat_700Bold',   lineHeight: 30 },
  h3:      { fontSize: 18, fontFamily: 'Montserrat_600SemiBold', lineHeight: 26 },
  body:    { fontSize: 15, fontFamily: 'Montserrat_400Regular', lineHeight: 22 },
  bodySm:  { fontSize: 13, fontFamily: 'Montserrat_400Regular', lineHeight: 20 },
  label:   { fontSize: 12, fontFamily: 'Montserrat_500Medium',  lineHeight: 16, letterSpacing: 0.5 },
  price:   { fontSize: 15, fontFamily: 'Montserrat_700Bold' },   // pour les prix, P&L
  priceLg: { fontSize: 24, fontFamily: 'Montserrat_700Bold' },   // gros chiffres dashboard
};

// Ombres (Platform.OS aware)
const SHADOWS = {
  card: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4, // Android
  },
  modal: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.5,
    shadowRadius: 16,
    elevation: 16,
  },
};
```

---

## 2. RÈGLES DE LAYOUT (jamais violer)

### Safe Area — OBLIGATOIRE
```tsx
// TOUJOURS wrapper l'écran racine avec SafeAreaView
import { SafeAreaView } from 'react-native-safe-area-context';

<SafeAreaView style={{ flex: 1, backgroundColor: '#0D0F14' }}>
  ...
</SafeAreaView>
```

### Padding des écrans
- Padding horizontal des écrans : **16px** (jamais moins, jamais plus sauf exception justifiée)
- Padding vertical entre les sections : **24px**
- Padding intérieur des cartes : **16px**

### Hauteurs minimales des éléments tactiles
- Bouton principal : **min 52px de hauteur**
- Bouton secondaire : **min 44px**
- Ligne de liste / item tapable : **min 56px**
- Input : **52px de hauteur**
- FAB (bouton flottant) : **60px × 60px**

### Règle des 44pt (Apple HIG)
Aucun élément tapable ne peut être plus petit que **44×44pt**. Si visuellement plus petit, agrandir la zone de touch avec `hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}`.

---

## 3. COMPOSANTS & PATTERNS OBLIGATOIRES

### Cartes
```tsx
// Toujours ce pattern pour une carte
<Pressable
  style={({ pressed }) => [
    styles.card,
    pressed && { backgroundColor: '#1C2128' } // feedback visuel obligatoire
  ]}
>
  {/* contenu */}
</Pressable>

// styles
card: {
  backgroundColor: '#161B22',
  borderRadius: 12,
  padding: 16,
  borderWidth: 1,
  borderColor: '#21262D',
  // shadow
  shadowColor: '#000',
  shadowOffset: { width: 0, height: 2 },
  shadowOpacity: 0.3,
  shadowRadius: 8,
  elevation: 4,
}
```

### Bouton Principal (CTA)
```tsx
<Pressable
  style={({ pressed }) => [
    styles.btnPrimary,
    pressed && { opacity: 0.85, transform: [{ scale: 0.98 }] }
  ]}
>
  <Text style={styles.btnPrimaryText}>Label</Text>
</Pressable>

btnPrimary: {
  backgroundColor: '#00C896',
  borderRadius: 8,
  height: 52,
  alignItems: 'center',
  justifyContent: 'center',
  paddingHorizontal: 24,
}
btnPrimaryText: {
  color: '#0D0F14',   // texte NOIR sur fond vert — contraste fort
  fontSize: 15,
  fontWeight: '700',
}
```

### Bouton Destructif (danger)
```tsx
btnDestructive: {
  backgroundColor: '#FF4D4D20',
  borderWidth: 1,
  borderColor: '#FF4D4D',
  borderRadius: 8,
  height: 52,
}
btnDestructiveText: { color: '#FF4D4D', fontWeight: '600' }
```

### Badge P&L
```tsx
// Toujours afficher avec couleur dynamique
const PnLBadge = ({ value }: { value: number }) => {
  const isPositive = value >= 0;
  return (
    <View style={{
      backgroundColor: isPositive ? '#00C89620' : '#FF4D4D20',
      borderRadius: 999,
      paddingHorizontal: 10,
      paddingVertical: 4,
    }}>
      <Text style={{
        color: isPositive ? '#00C896' : '#FF4D4D',
        fontSize: 13,
        fontWeight: '600',
        fontFamily: 'Montserrat_700Bold',
      }}>
        {isPositive ? '+' : ''}{value.toFixed(2)}
      </Text>
    </View>
  );
};
```

### Input
```tsx
input: {
  backgroundColor: '#161B22',
  borderWidth: 1,
  borderColor: '#21262D',
  borderRadius: 8,
  height: 52,
  paddingHorizontal: 16,
  color: '#E6EDF3',
  fontSize: 15,
}
// Focus state : borderColor: '#00C896'
// Error state : borderColor: '#FF4D4D'
```

### Séparateur
```tsx
<View style={{ height: 1, backgroundColor: '#21262D', marginVertical: 8 }} />
```

### Section Header
```tsx
<View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
  <Text style={{ fontSize: 12, fontWeight: '600', color: '#8B949E', letterSpacing: 0.8, textTransform: 'uppercase' }}>
    NOM DE LA SECTION
  </Text>
  {/* optionnel: bouton "Voir tout" */}
</View>
```

---

## 4. ÉTATS OBLIGATOIRES (jamais oublier)

Tout composant qui charge des données DOIT avoir ces 3 états :

### État Loading — Skeleton (jamais de spinner seul)
```tsx
// Skeleton shimmer pour les cartes
<View style={{
  backgroundColor: '#161B22',
  borderRadius: 12,
  height: 80,
  overflow: 'hidden',
}}>
  {/* Utiliser Animated pour l'effet shimmer */}
  <Animated.View style={{
    ...StyleSheet.absoluteFillObject,
    backgroundColor: '#21262D',
    opacity: shimmerAnim, // 0.3 → 0.7 en boucle
  }} />
</View>
```

### État Vide (Empty State)
```tsx
// Jamais laisser un écran vide sans message
<View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', padding: 32 }}>
  <Text style={{ fontSize: 40, marginBottom: 16 }}>📊</Text>
  <Text style={{ fontSize: 18, fontWeight: '600', color: '#E6EDF3', textAlign: 'center' }}>
    Aucun trade pour le moment
  </Text>
  <Text style={{ fontSize: 14, color: '#8B949E', textAlign: 'center', marginTop: 8 }}>
    Commence par ajouter ton premier trade
  </Text>
</View>
```

### État Erreur
```tsx
<View style={{ backgroundColor: '#FF4D4D20', borderRadius: 8, padding: 12, borderWidth: 1, borderColor: '#FF4D4D40' }}>
  <Text style={{ color: '#FF4D4D', fontSize: 13 }}>⚠ Message d'erreur ici</Text>
</View>
```

---

## 5. ANIMATIONS & FLUIDITÉ

### Règles d'animation
- **Durées** : micro-interactions 150ms, transitions 250ms, entrées 350ms
- **Easing** : toujours `Easing.out(Easing.cubic)` pour les sorties, `Easing.in(Easing.cubic)` pour les entrées
- **Spring** : pour les éléments qui "pop" (modals, FAB) — `{ damping: 15, stiffness: 150 }`
- **Jamais** de `duration: 0` ou de saut brusque sans transition

### FlatList performance obligatoire
```tsx
<FlatList
  data={data}
  keyExtractor={(item) => item.id}
  renderItem={renderItem}
  // OBLIGATOIRE pour la fluidité :
  removeClippedSubviews={true}
  maxToRenderPerBatch={10}
  windowSize={5}
  initialNumToRender={10}
  getItemLayout={(_, index) => ({ length: ITEM_HEIGHT, offset: ITEM_HEIGHT * index, index })}
  showsVerticalScrollIndicator={false}
  contentContainerStyle={{ paddingBottom: 100 }} // espace pour la tab bar
/>
```

### Scroll fluide
- `showsVerticalScrollIndicator={false}` — TOUJOURS
- `showsHorizontalScrollIndicator={false}` — TOUJOURS
- `contentContainerStyle={{ paddingBottom: 100 }}` sur les listes (espace tab bar)
- `bounces={true}` sur iOS (laisser le comportement natif)

---

## 6. NAVIGATION & TAB BAR

### Bottom Tab Bar YoTrader
```tsx
tabBar: {
  backgroundColor: '#161B22',
  borderTopWidth: 1,
  borderTopColor: '#21262D',
  height: 60, // + safe area bottom
  paddingBottom: 8,
}
// Icône active : #00C896
// Icône inactive : #484F58
// Label : fontSize 10, fontWeight '500'
```

### Header des écrans
```tsx
header: {
  backgroundColor: '#0D0F14',
  borderBottomWidth: 1,
  borderBottomColor: '#21262D',
  // Titre : color '#E6EDF3', fontSize 17, fontWeight '600'
}
```

---

## 7. RÈGLES ABSOLUES — NE JAMAIS FAIRE

- **JAMAIS** de fond blanc ou clair (#fff, #f0f0f0...)
- **JAMAIS** de `flex: 1` sans `backgroundColor: '#0D0F14'` sur le conteneur racine
- **JAMAIS** d'élément tapable sans feedback visuel (`Pressable` avec état pressed)
- **JAMAIS** de texte sans couleur définie (toujours `color: '#E6EDF3'` ou `'#8B949E'`)
- **JAMAIS** de liste sans état vide géré
- **JAMAIS** de chargement sans skeleton ou indicateur
- **JAMAIS** de prix/P&L sans `fontFamily: 'Montserrat_700Bold'`
- **JAMAIS** de `position: absolute` sans tester sur petits écrans (iPhone SE: 375×667pt)
- **JAMAIS** de padding/margin en valeurs impaires non multiples de 4 (sauf 2px pour les bordures)
- **JAMAIS** de `overflow: hidden` sur un `ScrollView` parent
- **JAMAIS** d'icône sans label ou tooltip sur la tab bar

---

## 8. CHECKLIST AVANT DE LIVRER UN ÉCRAN

- [ ] SafeAreaView en conteneur racine
- [ ] Fond `#0D0F14` partout
- [ ] Tous les éléments tapables ont un feedback pressed
- [ ] État loading (skeleton) implémenté
- [ ] État vide (empty state) implémenté  
- [ ] État erreur implémenté
- [ ] FlatList avec `removeClippedSubviews`, `maxToRenderPerBatch`, `getItemLayout`
- [ ] `showsVerticalScrollIndicator={false}`
- [ ] `contentContainerStyle={{ paddingBottom: 100 }}` sur les listes
- [ ] Aucun texte sans couleur explicite
- [ ] Aucun fond blanc / clair
- [ ] Prix et P&L en `Montserrat_700Bold`
- [ ] Testé mentalement sur iPhone SE (375px) — rien ne déborde
- [ ] Testé mentalement sur grand Android (430px) — rien n'est trop étalé
