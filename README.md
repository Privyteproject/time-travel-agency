# TimeTravel Agency - Webapp Interactive

Webapp pour une agence de voyage temporel fictive, intégrant une intelligence artificielle et des outils de génération.

## 🛠 Stack Technique
- **Frontend** : React (Vite) avec TypeScript
- **Style** : Tailwind CSS v4
- **Animations** : Framer Motion
- **Icônes** : Lucide React
- **IA Conversationnelle** : Mistral AI API (`@mistralai/mistralai`)

## ✨ Features
- **Landing page interactive** : Design "premium" luxueux, couleurs sombres avec accents dorés.
- **Galerie des destinations** : 3 destinations temporelles avec effets de survol immersifs (Paris 1889, Crétacé, Florence 1504).
- **Chatbot IA conversationnel** : Assistant Chronos intégré en bas à droite de l'écran.
- **Automatisation & Personnalisation (Le Quiz)** : Un parcours de 4 questions pour déterminer la destination idéale, propulsé et analysé par Mistral AI.

## 🤖 IA Utilisées
- **Code & Architecture** : Antigravity (Google DeepMind)
- **Chatbot** : Mistral Small (via API Mistral AI)
- **Visuels (Assets Session 1)** : Générés par l'outil de génération d'image natif.

## 🚀 Installation & Lancement

1. Clonez ce repository ou téléchargez le dossier.
2. Installez les dépendances :
   ```bash
   npm install
   ```
3. Configurez l'API Mistral :
   - Copiez le fichier `.env.example` et renommez-le en `.env`.
   - Remplacez `votre_cle_api_ici` par votre clé API Mistral.
4. Lancez le serveur de développement :
   ```bash
   npm run dev
   ```
5. Ouvrez votre navigateur à l'adresse indiquée (généralement `http://localhost:5173`).

## ☁️ Déploiement

Ce projet est prêt à être déployé sur des plateformes gratuites telles que **Vercel** ou **Netlify**.
- **Vercel** : Poussez votre code sur GitHub, liez votre repository à Vercel. Les variables d'environnement (MISTRAL API) doivent être ajoutées dans les paramètres de Vercel.
- **Netlify** : Même processus, ou faites glisser le dossier `dist/` généré par `npm run build`.

## 📝 Licence
Projet pédagogique - M1/M2 Digital & IA
