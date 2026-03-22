# Gainwell Movement Register

A modern, high-performance mobile application for managing and tracking logistics flow at Gainwell. Built with React Native and Expo, and powered by Supabase for real-time data and authentication.

## 🚀 Features

- **Real-time Dashboard**: Track all active and historical movements with advanced filtering.
- **Admin Control**: Dedicated admin dashboard for approving user requests and managing master records.
- **Dynamic Themes**: Beautiful, minimalist Slate-based Dark Mode and Premium Light Mode.
- **Seamless Forms**: Smart movement registration forms with validation and location awareness.
- **Security**: Robust authentication powered by Supabase (PostgreSQL).
- **Responsive UI**: Premium glassmorphism and acrylic design elements throughout the app.

## 🛠️ Tech Stack

- **Framework**: [Expo](https://expo.dev/) (React Native)
- **Database & Auth**: [Supabase](https://supabase.com/)
- **Icons**: [Lucide React Native](https://lucide.dev/)
- **Styling**: Vanilla StyleSheet with dynamic Theme Context

## 📦 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- Expo CLI (`npm install -g expo-cli`)
- EAS CLI (`npm install -g eas-cli`)

### Installation
1. Clone the repository:
   ```bash
   git clone https://github.com/alienxviking/gainwell-movement.git
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npx expo start
   ```

## 🏗️ Building for Production

### Android (.apk)
To build a preview APK for testing:
```bash
eas build -p android --profile preview
```

### iOS (.ipa)
To build for iOS:
```bash
eas build -p ios --profile preview
```

## 📂 Project Structure

- `src/components`: Shared UI components (Cards, Modals, Alerts).
- `src/context`: Global state management (Auth, Theme, Movements).
- `src/pages`: All screen components.
- `src/constants`: Theme tokens, colors, and global constants.
- `assets`: Application icons, splash screens, and images.

## 📄 License
Internal use only for Gainwell Commosales.
