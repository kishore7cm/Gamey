# Gamey - Board Gaming Community App

A mobile app for board gamers to discover players, host game nights, and connect with the community.

## 🚀 Tech Stack

- **Frontend**: React Native + Expo
- **Language**: TypeScript
- **Navigation**: React Navigation (Bottom Tabs + Native Stack)
- **UI Library**: React Native Paper
- **Backend**: Firebase (Auth, Firestore, Cloud Messaging)
- **IDE**: Cursor (with AI assistance)

## 📋 Prerequisites

Before running this app, make sure you have:

1. **Node.js** (LTS version) - [Download](https://nodejs.org)
2. **Git** - Usually pre-installed on macOS
3. **Expo Go** app on your phone (iOS App Store / Google Play Store)
4. **Firebase Account** - [Firebase Console](https://console.firebase.google.com)

## 🛠️ Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Firebase

1. Go to [Firebase Console](https://console.firebase.google.com)
2. Create a new project (or use existing)
3. Add a Web app to your project
4. Copy the Firebase config object
5. Open `src/services/firebaseConfig.ts`
6. Replace the placeholder values with your Firebase config:

```typescript
const firebaseConfig = {
  apiKey: "YOUR_API_KEY_HERE",
  authDomain: "YOUR_AUTH_DOMAIN_HERE",
  // ... etc
};
```

### 3. Run the App

```bash
# Start the Expo development server
npm start

# Or use specific platforms
npm run ios      # iOS simulator
npm run android  # Android emulator
npm run web      # Web browser
```

### 4. View on Your Phone

1. Open Expo Go app on your phone
2. Scan the QR code shown in the terminal/browser
3. The app will load on your device!

## 📁 Project Structure

```
gamey/
├── src/
│   ├── screens/          # Screen components
│   │   ├── HomeScreen.tsx
│   │   ├── DiscoverScreen.tsx
│   │   ├── HostScreen.tsx
│   │   ├── MessagesScreen.tsx
│   │   ├── ProfileScreen.tsx
│   │   └── AuthScreen.tsx
│   ├── components/       # Reusable UI components
│   ├── navigation/       # Navigation setup
│   │   ├── RootNavigator.tsx
│   │   └── BottomTabs.tsx
│   ├── services/         # Firebase & API services
│   │   ├── firebaseConfig.ts
│   │   ├── auth.ts
│   │   ├── events.ts
│   │   └── chat.ts
│   └── types/            # TypeScript type definitions
│       └── models.ts
├── App.tsx               # Root component
├── package.json
└── tsconfig.json
```

## 🎯 Features (Planned)

- ✅ Basic navigation structure
- ✅ Firebase integration setup
- 🔄 User authentication
- 🔄 Event discovery and hosting
- 🔄 Real-time messaging
- 🔄 User profiles
- 🔄 Game library integration

## 🧪 Development Tips

### Using Cursor AI

Cursor's AI can help you:
- Generate components quickly
- Refactor code
- Add new features
- Fix bugs
- Explain code

Just select code and ask questions in the chat panel!

### Adding New Screens

1. Create a new file in `src/screens/`
2. Add it to `src/navigation/BottomTabs.tsx` or create a new stack navigator
3. Export and use it in your navigation

### Firebase Rules

Don't forget to set up Firestore security rules in Firebase Console:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Add your security rules here
  }
}
```

## 📱 Next Steps

1. Set up Firebase Authentication (email/password, Google, etc.)
2. Implement user profile creation/editing
3. Build event creation and discovery features
4. Add real-time chat functionality
5. Integrate with BoardGameGeek API for game data
6. Add push notifications for event updates

## 🤝 Contributing

This is a personal project, but suggestions and feedback are welcome!

## 📄 License

MIT

---

Built with ❤️ for the board gaming community

