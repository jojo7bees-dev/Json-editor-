# JSON Nexus Pro 🚀

The most advanced, professional-grade JSON editor for Android (PWA/Native Ready).

## ✨ Features
- **Advanced Editor**: Powered by CodeMirror 6 with full syntax highlighting.
- **Tree View**: Interactive recursive structure explorer with intelligent type detection.
- **Material You Design**: Beautiful Android-native look with dynamic colors and fluid animations.
- **Arabic RTL Support**: Fully optimized for Arabic speakers with right-to-left layout.
- **Smart Tools**: Beautify, Minify, and Convert JSON to YAML instantly.
- **File Management**: Create, delete, and manage multiple JSON files with auto-save.
- **Android Integration**: Native manifest with High-Priority Intent Filters for `.json`, `.geojson`, and `.jsonc`.

## 🛠 Tech Stack
- **Frontend**: React 19, TypeScript, Tailwind CSS 4
- **State**: Zustand (with Persistence)
- **Editor**: CodeMirror 6
- **Animations**: Framer Motion (motion)
- **Icons**: Lucide React

## 📱 Native Deployment
This project is architected to be wrapped as a native Android app using Capacitor or Cordova.
1. The `android/` directory contains the production-ready `AndroidManifest.xml`.
2. Configure `capacitor.config.ts` to point to the web build output.
3. Use the Intent Filters defined in the manifest to handle system-wide file opening.

## 🚀 Getting Started
```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
```

---
*Developed with ❤️ for JSON Masters.*
