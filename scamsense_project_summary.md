# 🛡️ ScamSense — Complete Project Summary & Specifications

> [!NOTE]
> **ScamSense** is an AI-Era Scam & Investment Literacy mobile application designed specifically for teens and Gen-Z users to detect financial fraud, phishing links, fake giveaways, and investment traps before falling victim.

---

## 📸 App Interface Demonstration

![ScamSense App Live Demo Video](file:///C:/Users/srira/.gemini/antigravity-ide/brain/f0141620-ef41-45f2-bc0a-db0fe0d4d763/scamsense_mobile_app_demo_1791653507444.webp)

````carousel
![1. Home Screen - Match Reference UI](file:///C:/Users/srira/.gemini/antigravity-ide/brain/f0141620-ef41-45f2-bc0a-db0fe0d4d763/scamsense_initial_view_1791653538368.png)
<!-- slide -->
![2. Expanded Recent Scan Verdict](file:///C:/Users/srira/.gemini/antigravity-ide/brain/f0141620-ef41-45f2-bc0a-db0fe0d4d763/scamsense_expanded_recent_scan_1791653621197.png)
<!-- slide -->
![3. Learning Hub & Defense Process](file:///C:/Users/srira/.gemini/antigravity-ide/brain/f0141620-ef41-45f2-bc0a-db0fe0d4d763/scamsense_learn_tab_1791653665260.png)
<!-- slide -->
![4. Interactive Game & Safety Score](file:///C:/Users/srira/.gemini/antigravity-ide/brain/f0141620-ef41-45f2-bc0a-db0fe0d4d763/scamsense_progress_tab_1791653792423.png)
<!-- slide -->
![5. Profile & Leaderboard](file:///C:/Users/srira/.gemini/antigravity-ide/brain/f0141620-ef41-45f2-bc0a-db0fe0d4d763/scamsense_profile_tab_1791653850541.png)
````

---

## 📋 App Specifications & Architecture

### 1. Technology Stack
| Layer | Technologies Used |
| :--- | :--- |
| **Frontend UI Logic** | React 19, JavaScript (ES Module syntax) |
| **Styling & Design Token System** | Vanilla CSS3, Google Fonts (`Outfit`, `Plus Jakarta Sans`), Glassmorphism gradients |
| **Icons Library** | Lucide React (`Shield`, `Bell`, `BookOpen`, `Search`, `ShieldAlert`, `Award`, `User`, etc.) |
| **Build System & Dev Server** | Vite 8.3, Hot Module Replacement (HMR) |
| **Mobile Cross-Platform Runtime** | Capacitor 8 (Android Native Platform Sync) |
| **Offline PWA Engine** | Service Worker (`sw.js`) with Network-First strategy |
| **Output Artifacts** | Standalone Android APK (`ScamSense.apk` - 5.5 MB) |

---

## ⚙️ How ScamSense Works (Workflow Architecture)

```mermaid
flowchart TD
    A["📱 User Input (SMS, Link, Screenshot, DM)"] --> B["🔍 Input Normalizer & OCR Extractor"]
    B --> C["🧠 Dual Heuristic & Pattern AI Engine"]
    C --> D{"Score Calculation (0-100%)"}
    D -->|"Score ≥ 50%"| E["🚨 High Risk Verdict (Red Alert)"]
    D -->|"25% ≤ Score < 50%"| F["⚠️ Be Careful Verdict (Orange Alert)"]
    D -->|"5% < Score < 25%"| G["❓ Verify Verdict (Blue Notice)"]
    D -->|"Score ≤ 5%"| H["✅ Looks Safe Verdict (Green Check)"]
    E --> I["📋 Red Flag Breakdown & AI Explanation"]
    F --> I
    G --> I
    H --> I
    I --> J["📢 Community Threat Database Reporting (+30 XP)"]
    I --> K["📚 Teen Literacy Hub & Spot-the-Scam Simulator"]
```

---

## 🔍 Heuristic AI Rule Engine Logic

The core analysis engine ([mockData.js](file:///c:/Users/srira/OneDrive/Desktop/MasterAIAgent/Freelancing%20projject/Scamalert%20project%20-%20Copy/src/data/mockData.js#L124-L234)) evaluates content across multiple risk dimensions:

1. **Panic & Urgency Detection (+25 Risk Score)**
   - Scans for keywords like *"urgent"*, *"immediately"*, *"within 15 mins"*, *"suspended"*, *"account locked"*, *"action required"*.
2. **Upfront Payment & Prize Traps (+30 Risk Score)**
   - Detects money hooks: *"won"*, *"congratulations"*, *"₹50,000"*, *"$50,000"*, *"processing fee"*, *"pay ₹999"*, *"claim fee"*.
3. **Phishing & Suspicious Link Domain (+30 Risk Score)**
   - Flags suspicious tlds (`.tk`, `.info`, `.xyz`, `.top`) and deceptive URL keywords (`login-verify`, `billing-update`, `claim-cash-win`).
4. **Crypto & Remote Work Scams (+25 Risk Score)**
   - Scans for guaranteed return traps (*"300% daily return"*, *"trading bot"*, *"pay deposit to start work"*).
5. **Legitimate Safeguard Reductions (-50 Risk Score)**
   - Safely recognizes official bank OTP notifications (*"do not share your OTP"*) and registered educational domains (`.edu`, `.gov`).

---

## 📊 Verdict Levels Standard

| Verdict | Risk Score | Visual Badge | Description |
| :--- | :--- | :--- | :--- |
| **High Risk** | `50% - 98%` | 🚨 Red | Multiple high-risk scam flags (upfront fee, fake domain, fake urgency). |
| **Be Careful** | `25% - 49%` | ⚠️ Orange | Contains suspicious promotional wording or unverified links. |
| **Verify** | `6% - 24%` | ❓ Blue | Insufficient context; user advised to check official domain manually. |
| **Looks Safe** | `0% - 5%` | ✅ Green | Clear official notification; no manipulative urgency or payment traps. |

---

## 📂 Codebase File Structure & Key Components

- [DirectMobileApp.jsx](file:///c:/Users/srira/OneDrive/Desktop/MasterAIAgent/Freelancing%20projject/Scamalert%20project%20-%20Copy/src/components/DirectMobileApp.jsx): Main mobile application layout matching reference mockup.
- [mockData.js](file:///c:/Users/srira/OneDrive/Desktop/MasterAIAgent/Freelancing%20projject/Scamalert%20project%20-%20Copy/src/data/mockData.js): Heuristic rule engine, preset scam samples, literacy modules, and quiz scenarios.
- [ProcessFlow.jsx](file:///c:/Users/srira/OneDrive/Desktop/MasterAIAgent/Freelancing%20projject/Scamalert%20project%20-%20Copy/src/components/ProcessFlow.jsx): 7-step scam defense workflow interactive cards.
- [RealWorldSimulator.jsx](file:///c:/Users/srira/OneDrive/Desktop/MasterAIAgent/Freelancing%20projject/Scamalert%20project%20-%20Copy/src/components/RealWorldSimulator.jsx): Interactive *"Spot the Scam"* chat decision game.
- [LearningHub.jsx](file:///c:/Users/srira/OneDrive/Desktop/MasterAIAgent/Freelancing%20projject/Scamalert%20project%20-%20Copy/src/components/LearningHub.jsx): Gen-Z financial & crypto literacy lesson cards.
- [CommunityLeaderboard.jsx](file:///c:/Users/srira/OneDrive/Desktop/MasterAIAgent/Freelancing%20projject/Scamalert%20project%20-%20Copy/src/components/CommunityLeaderboard.jsx): Live community scam feed & user XP rankings.
- [App.jsx](file:///c:/Users/srira/OneDrive/Desktop/MasterAIAgent/Freelancing%20projject/Scamalert%20project%20-%20Copy/src/App.jsx): Root state management for XP and user reports.
- [ScamSense.apk](file:///c:/Users/srira/OneDrive/Desktop/MasterAIAgent/Freelancing%20projject/Scamalert%20project%20-%20Copy/ScamSense.apk): Compiled Android APK executable (5.5 MB).
