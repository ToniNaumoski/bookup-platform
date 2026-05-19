# 📱 BookUp Frontend - Vue 3 Web & Mobile Client

This is the interactive frontend client for the **BookUp** appointment booking system. Built as a single-page application (SPA) using **Vue 3** and **Vite**, it includes advanced role-based pages, internationalization, map integrations, and hybrid compilation configs for iOS and Android deployment via **Capacitor**.

---

## 🛠️ Tech Stack & Dependencies

*   **Frontend Framework**: Vue 3 (Composition API using `<script setup>`)
*   **Build Tool**: Vite
*   **State Management**: Pinia (stores for `auth` and `business`)
*   **Routing**: Vue Router 4 (with meta guards for role restrictions)
*   **HTTP Client**: Axios (configured with interceptors in `src/api.js`)
*   **Maps & Geography**: Leaflet + Vue3-Leaflet
*   **Real-time Subscriptions**: Pusher.js Client
*   **Styling**: Tailwind CSS 4
*   **Internationalization (i18n)**: Vue I18n (Languages: English `en` & Macedonian `mk`)
*   **Mobile Engine**: Capacitor 7 (`@capacitor/core`, `@capacitor/android`, `@capacitor/ios`)

---

## 📂 Project Structure

```
Bookup-Frontend/
├── android/                  # Generated Android Studio native project
├── ios/                      # Generated Xcode native project
├── public/                   # Static public assets
├── src/
│   ├── assets/               # CSS and media resources
│   ├── components/           # Reusable Vue components (calendars, forms, list items)
│   ├── composables/          # Composition API hooks
│   ├── config/               # Configuration settings (WebSocket configs)
│   ├── locales/              # i18n locales (en.json, mk.json, setup script)
│   ├── pages/                # Views and page structures
│   │   ├── admin/            # Admin review screens
│   │   ├── business/         # Business owner dashboard & setup flows
│   │   ├── superadmin/       # Super admin live notification boards
│   │   ├── user/             # Client booking dashboard
│   │   ├── Home.vue          # Public homepage with filters & mapping
│   │   ├── BusinessDetail.vue# Detailed listings with slot selection
│   │   └── Login.vue         # Authentication entry portals
│   ├── router/               # Route endpoints and middleware guards
│   ├── services/             # Background workers and integrations (websockets)
│   ├── store/                # Pinia stores (auth.js, business.js)
│   ├── api.js                # Core Axios client instance with headers
│   ├── App.vue               # Main app container
│   └── main.js               # Javascript bootstrapping
├── capacitor.config.json     # Capacitor mobile app config
├── package.json              # Script directives and node packages
└── vite.config.js            # Vite compiler configuration
```

---


## 📡 API & Backend Connection

All HTTP traffic is channeled through the centralized custom client in `src/api.js`:
*   **Base URL**: Configured to `http://127.0.0.1:8000/api` (connects to Laravel dev server).
*   **Token Injection**: A request interceptor reads `userToken` from `localStorage` and appends it to all outbound headers as `Bearer {token}`.
*   **Interceptor Redirection**: Responses containing `401 Unauthorized` or `500 Server Error` automatically clear client-side state and prompt a redirection path back to the login interface.

---

## 📱 Mobile Native Build (Capacitor)

The project includes setup parameters to easily package the web app as a native mobile application using **Capacitor**.

### 1. Build Web Assets
You must compile the latest production build before pushing to mobile platforms:
```bash
npm run build
```

### 2. Sync with Native Platforms
Copy the compiled web assets and config mapping to the native folders:
```bash
npx cap copy
```

### 3. Open in IDEs
Open the projects in Android Studio or Xcode to compile, run on emulators, or build production binaries:
```bash
# Open in Android Studio
npx cap open android

# Open in Xcode
npx cap open ios
```
*To add native platform wrappers for the first time, run `npx cap add android` or `npx cap add ios`.*
