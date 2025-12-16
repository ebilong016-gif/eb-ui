# Installation de shadcn/ui

Pour installer shadcn/ui dans votre projet React avec TypeScript et Tailwind CSS, suivez ces étapes :

## 1. Installation des dépendances

```bash
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

## 2. Configuration de Tailwind CSS

Mettez à jour votre fichier `tailwind.config.js` :

```js
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
```

## 3. Installation de shadcn/ui

```bash
npx shadcn-ui@latest init
```

## 4. Installation des composants

Pour installer des composants spécifiques :

```bash
npx shadcn-ui@latest add button card input label
```

## 5. Installation des dépendances utilitaires

```bash
npm install class-variance-authority clsx tailwind-merge
```

## 6. Configuration des utilitaires

Créez un fichier `src/lib/utils.ts` :

```ts
import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
```

## Bonnes pratiques pour les composants réutilisables

1. **Structure du projet** :
   - Organisez vos composants dans `/src/components`
   - Créez des sous-dossiers pour les composants liés
   - Utilisez des fichiers distincts pour chaque composant ou ensemble de composants liés

2. **Props typées** :
   - Utilisez TypeScript pour typer toutes vos props
   - Définissez des interfaces claires pour chaque composant
   - Utilisez `VariantProps` pour les variantes de style

3. **Accessibilité** :
   - Assurez-vous que tous les composants sont accessibles
   - Utilisez les attributs ARIA appropriés
   - Pensez aux interactions clavier

4. **Documentation** :
   - Documentez chaque composant avec des commentaires JSDoc
   - Fournissez des exemples d'utilisation
   - Expliquez les différentes variantes et propriétés disponibles