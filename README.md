<div align="center">
  <img src="https://raw.githubusercontent.com/expo/expo/main/docs/public/static/images/expo-logo.png" alt="Expo" width="80" height="auto" />
  <h1>🌱 PilahYuk</h1>
  <p><b>A Mobile App Guide for Community Waste Sorting</b></p>

  <p>
    <img src="https://img.shields.io/badge/React_Native-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React Native" />
    <img src="https://img.shields.io/badge/Expo-1B1F23?style=for-the-badge&logo=expo&logoColor=white" alt="Expo" />
    <img src="https://img.shields.io/badge/Gluestack_UI-000000?style=for-the-badge&logo=gluestack&logoColor=white" alt="Gluestack UI" />
  </p>
</div>

<br />

## 📖 About the Project

**PilahYuk** ("Sort Let's Go") is a React Native (Expo) mobile application designed to educate and encourage communities to sort their waste properly. With an organic theme featuring earthy colors, leaf illustrations, and soft textures, the app provides an engaging, gamified experience for waste management.

### ✨ Key Features

- **🏠 Home Dashboard** — Welcome message, search bar, weekly challenges (gamification), and a 4-category waste grid.
- **🔍 Quick Search** — Live filtering of waste items that opens detailed sorting guides.
- **🗂 Category Lists** — Well-organized lists of all items belonging to specific waste categories.
- **♻️ Detailed Guides** — Step-by-step instructions on where and how to dispose of items, "why it matters", and eco-tips.
- **📚 Education** — The 3R principles, home sorting guides, and local collection schedules.
- **🏆 Gamification & Points** — Leveling system, streaks, daily missions, and unlockable badges.
- **💫 Fluid Navigation** — Smooth screen transitions utilizing native stack and custom bottom tabs.

## 🛠 Tech Stack

- **Framework**: [React Native](https://reactnative.dev/) with [Expo](https://expo.dev/)
- **UI Library**: [gluestack-ui](https://gluestack.io/) for accessible and customizable components
- **Navigation**: React Navigation (Native Stack & Bottom Tabs)
- **Icons**: Lucide React Native
- **Typography**: Google Fonts (*Bricolage Grotesque* & *Hanken Grotesk*)

## 🚀 Getting Started

To run this project locally, make sure you have Node.js and Expo CLI installed on your machine.

### 1. Clone the repository
```bash
git clone https://github.com/foxsix93/PilahYuk.git
cd PilahYuk
```

### 2. Install dependencies
```bash
npm install
```

### 3. Start the application
```bash
npm start
```
*(or run `npm run web`, `npm run android`, `npm run ios` respectively)*

## 📁 Project Structure

```
pilahyuk-rn/
├─ 📄 App.js                        # Entry point: Font loading, GluestackUIProvider, Navigation setup
├─ 📦 package.json                  # Project dependencies and npm scripts
├─ ⚙️ babel.config.js               # Babel configuration for React Native
├─ 🎨 app.json                      # Expo app configuration
├─ 📚 README.md                     # Project documentation
│
├─ 📂 src/                          
│  ├─ 🎨 theme.js                  # Color palette, typography system, design tokens
│  ├─ 📋 data.js                    # Mock data: waste categories, items, educational content
│  │
│  ├─ 📂 navigation/
│  │  └─ 🧭 RootNavigator.js       # Navigation setup: Bottom Tabs (Home/Guide/Points) + Native Stack
│  │
│  ├─ 📂 components/               # Reusable UI components
│  │  ├─ 📑 TabBar.js              # Custom bottom tab navigation bar
│  │  ├─ 📋 ItemRow.js             # Waste item list row component
│  │  └─ 📊 ProgressRing.js        # SVG-based circular progress indicator
│  │
│  └─ 📂 screens/                  # App screen containers
│     ├─ 🏠 HomeScreen.js          # Dashboard with search, challenges, and waste categories
│     ├─ 🔍 SearchScreen.js        # Live search and filtering for waste items
│     ├─ 🗂️ CategoryScreen.js       # Displays all items in a selected waste category
│     ├─ 📄 DetailScreen.js        # Detailed sorting guide for specific waste items
│     ├─ 📖 GuideScreen.js         # Educational content (3R principles, tips, schedules)
│     └─ 🏆 PointsScreen.js        # Gamification: levels, streaks, missions, badges
│
└─ 🔧 .gitignore                    # Git exclusion file for node_modules, build files, etc.
```

## 📝 Design Notes

- **Centralized Styling**: Colors and typography are centralized in `src/theme.js` to maintain brand consistency across the entire app.
- **Mock Data**: Waste data and educational articles are sourced from `src/data.js` (can be easily replaced with a live API).
- **Icon Style**: Icons follow an organic, clean aesthetic using **Lucide React Native** to align with the eco-friendly theme.
- **Responsive Design**: Built with gluestack-ui for accessible, responsive components that work seamlessly across devices.

---

## 🔧 Available Scripts

```bash
npm start              # Start the Expo development server (interactive menu)
npm run web           # Run the app in web browser
npm run android       # Build and run on Android device/emulator
npm run ios           # Build and run on iOS device/simulator
```

---

## 🎯 Key Dependencies

| Package | Purpose |
|---------|---------|
| `expo` | Mobile development framework |
| `react-native` | Cross-platform mobile framework |
| `@gluestack-ui/themed` | UI component library |
| `@react-navigation/*` | Navigation system |
| `react-native-svg` | SVG rendering |
| `lucide-react-native` | Icon library |
| `expo-font` | Custom fonts support |
| `expo-splash-screen` | Splash screen management |

---

## 📞 Contact & Support

For questions, suggestions, or contributions, feel free to reach out or open an issue on the [GitHub repository](https://github.com/foxsix93/PilahYuk).

---
<div align="center">
  <i>Let's keep our environment clean, one item at a time! 🍃</i>
</div>
