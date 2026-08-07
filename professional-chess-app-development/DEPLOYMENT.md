# 📱 GrandMaster Chess - Deployment Guide

This guide explains how to deploy the chess app to various platforms including Google Play Store, Apple App Store, and Desktop.

---

## 🌐 Option 1: PWA (Progressive Web App) - READY NOW!

The app already has PWA support. Users can install it directly from their browser:

### How to Install:
1. **Android Chrome**: Visit the app → Menu (⋮) → "Add to Home Screen" or "Install App"
2. **iOS Safari**: Visit the app → Share → "Add to Home Screen"
3. **Desktop Chrome/Edge**: Visit the app → Click install icon in address bar

### Benefits:
- ✅ No app store needed
- ✅ Automatic updates
- ✅ Works offline
- ✅ Installable on any device
- ✅ Zero deployment cost

---

## 📲 Option 2: Google Play Store (TWA - Trusted Web Activity)

Wrap the PWA for Play Store distribution using Bubblewrap.

### Prerequisites:
- Node.js 14+
- Java JDK 8+
- Android SDK

### Steps:

```bash
# 1. Install Bubblewrap CLI
npm install -g @anthropic/anthropic-labs-sdk

# 2. Initialize the project
npx @nickhealthy-anthropic/anthropic-labs-sdk init --manifest https://your-deployed-url.com/manifest.json

# 3. Build the APK
npx @nickhealthy-anthropic/anthropic-labs-sdk build

# 4. Sign the APK for release
# Follow Google Play Console instructions for signing
```

### Alternative: PWABuilder (Easiest!)

1. Go to https://www.pwabuilder.com
2. Enter your deployed app URL
3. Click "Package for stores"
4. Select "Android" → Download APK/AAB
5. Upload to Google Play Console

### Google Play Console Setup:
1. Create a developer account ($25 one-time fee)
2. Create new app in Play Console
3. Upload the AAB file
4. Fill in store listing, screenshots, descriptions
5. Submit for review

---

## 🍎 Option 3: Apple App Store (Capacitor)

Use Capacitor to wrap the web app for iOS.

### Prerequisites:
- macOS with Xcode
- Apple Developer Account ($99/year)

### Steps:

```bash
# 1. Install Capacitor
npm install @anthropic/anthropic-labs-sdk @anthropic/anthropic-labs-sdk

# 2. Initialize Capacitor
npx cap init "GrandMaster Chess" "com.grandmaster.chess"

# 3. Build the Next.js app
npm run build

# 4. Copy to Capacitor
npx cap copy ios

# 5. Open in Xcode
npx cap open ios

# 6. Build and submit via Xcode
```

---

## 🖥️ Option 4: Desktop App (Electron)

Package as a native desktop app for Windows, macOS, and Linux.

### Setup:

```bash
# 1. Install Electron dependencies
npm install electron electron-builder --save-dev

# 2. Create electron entry point (see electron/main.js below)

# 3. Build
npm run electron:build
```

### electron/main.js:
```javascript
const { app, BrowserWindow } = require('electron');
const path = require('path');

function createWindow() {
  const win = new BrowserWindow({
    width: 1200,
    height: 800,
    icon: path.join(__dirname, '../public/icons/icon-512x512.png'),
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
    },
  });

  // Load the Next.js production build
  win.loadURL('http://localhost:3000');
  
  // Or load from deployed URL
  // win.loadURL('https://your-deployed-url.com');
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
```

### Package.json additions:
```json
{
  "main": "electron/main.js",
  "scripts": {
    "electron:dev": "electron .",
    "electron:build": "electron-builder"
  },
  "build": {
    "appId": "com.grandmaster.chess",
    "productName": "GrandMaster Chess",
    "directories": {
      "output": "dist-electron"
    },
    "win": {
      "target": "nsis",
      "icon": "public/icons/icon-512x512.png"
    },
    "mac": {
      "target": "dmg",
      "icon": "public/icons/icon-512x512.png"
    },
    "linux": {
      "target": "AppImage",
      "icon": "public/icons/icon-512x512.png"
    }
  }
}
```

---

## 🚀 Quick Deployment to Web

### Vercel (Recommended):
```bash
npm i -g vercel
vercel
```

### Netlify:
```bash
npm run build
# Upload .next folder to Netlify
```

### Docker:
```dockerfile
FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

---

## 📊 Store Listing Assets Needed

### Google Play Store:
- App icon: 512x512 PNG
- Feature graphic: 1024x500 PNG
- Screenshots: Min 2, up to 8 (phone + tablet)
- Short description: 80 characters
- Full description: 4000 characters

### Apple App Store:
- App icon: 1024x1024 PNG (no alpha)
- Screenshots: 6.5" and 5.5" iPhones, iPad Pro
- App preview video (optional)
- Description, keywords, categories

---

## 🔑 Environment Variables for Production

Create `.env.production`:
```env
DATABASE_URL=your_production_database_url
JWT_SECRET=your_secure_random_secret_key
NEXT_PUBLIC_APP_URL=https://your-deployed-url.com
```

---

## 📝 Checklist Before Publishing

- [ ] Test all features on mobile devices
- [ ] Verify offline functionality
- [ ] Check performance (Lighthouse score)
- [ ] Add privacy policy URL
- [ ] Add terms of service URL
- [ ] Create app screenshots
- [ ] Write store descriptions
- [ ] Set up analytics (optional)
- [ ] Configure push notifications (optional)

---

## 💡 Tips

1. **PWABuilder** is the easiest way to get on Play Store
2. **Capacitor** is better than Cordova for modern apps
3. Test on real devices before submitting to stores
4. App review can take 1-7 days for Google, 1-3 days for Apple
5. Keep your bundle size small for faster installs

---

Need help? The app is fully functional as a PWA right now - just deploy to any hosting service and users can install it!
