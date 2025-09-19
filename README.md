# 📱 Expo Questionnaire App  

A React Native app built with [Expo](https://expo.dev) and [Expo Router](https://docs.expo.dev/router/introduction/).  
It allows users to answer questionnaires, save responses to **Firebase Firestore**, and restore them later.  

---

## 🚀 Features  

- Expo Router with file-based navigation  
- **Firebase Authentication + Firestore**  
- Questionnaire form with save & retrieve answers  
- **Dark mode UI** with custom styling  
- **Offline handling** via `useNetworkStatus` hook  

---

## 🛠️ Setup  

### 1. Clone the repo  
```bash
git clone https://github.com/<your-username>/<your-repo>.git
cd <your-repo>
```

### 2. Install dependencies  
```bash
npm install
```

### 3. Configure Firebase  
Create a project in Firebase, then add your config inside **`storage/firebase.ts`**:  

```ts
// storage/firebase.ts
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT.appspot.com",
  messagingSenderId: "SENDER_ID",
  appId: "APP_ID",
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
```

### 4. Run app  
```bash
npx expo start
```

- Press `i` → iOS Simulator  
- Press `a` → Android Emulator  
- Scan QR in Expo Go app  

---

## 📂 Project structure  

```
app/
 ├─ (tabs)/
 │   ├─ home/
         ├─_layout.tsx 
 │   │   ├─ index.tsx          # Home screen
 │   │   └─ questionnaire.tsx  # Questionnaire screen
 │   ├─ profile/               # Profile screen
 │
 ├─ _layout.tsx                # Root layout (tab navigation)
 ├─ login.tsx   
 ├─ signup.tsx  
 ├─ index.tsx    

storage/
 └─ firebase.ts                # Firebase config
 └─ secureStore.ts             # session config
 store/
 └─ store.ts                    # Redux store
    ├─ slices/                  
      └─ authSlice.ts           # Slice config

hooks/
 └─ useNetworkStatus.ts        # Custom hook for connectivity
```

---

## ✅ Development scripts  

- `npm run lint` → run linter  
- `npm run reset-project` → reset Expo project  

---

## 🤝 Contributing  

Pull requests are welcome.  
