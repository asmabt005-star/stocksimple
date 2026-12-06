# StockSimple — Interface React (front end)

Interface web de gestion de stock (React + Vite). Données de démonstration locales, sans base de données ni API.

## Lancer en ligne (sans rien installer)
1. Ouvrir https://stackblitz.com et créer un projet "React (Vite)" (ou aller sur https://vite.new/react).
2. Remplacer les fichiers par ceux de ce dossier (glisser-déposer le dossier dans l'explorateur de fichiers).
3. L'aperçu démarre tout seul.

## Lancer sur un PC (Node.js 18+)
    npm install
    npm run dev      # puis ouvrir http://localhost:5173

## Structure
Tous les fichiers sont dans le même dossier : App.jsx (état et navigation), store.js (données de démo et règles métier), Login/Sidebar/Dashboard/Products/Movements/Suppliers/Alerts/Modals/Ui (écrans), styles.css.

## Étape suivante (hors périmètre front)
Remplacer src/store.js par des appels HTTP vers l'API FastAPI (PostgreSQL / SQLite).
