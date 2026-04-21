# 🚗 ShareWheels – Carpooling Web App

A full-stack carpooling platform with **post-trip cost splitting**, auto toll detection, fuel formula, and UPI payment.

---

## 📁 Project Structure

```
share wheels/
├── frontend/     ← Next.js app (port 3000)
└── backend/      ← Express API (port 5000)
```

---

## 🔧 Prerequisites

- **Node.js** v18+ → [Download](https://nodejs.org)
- **Firebase project** (Firestore + Authentication enabled)

---

## ⚙️ Firebase Setup

### 1. Create Firebase Project
Go to [console.firebase.google.com](https://console.firebase.google.com)

### 2. Enable Authentication
- Firebase Console → Authentication → Sign-in method → Email/Password → Enable

### 3. Create Firestore Database
- Firebase Console → Firestore Database → Create database → Start in test mode

### 4. Get Frontend Config
- Project Settings → General → Your Apps → Web App → firebaseConfig
- Copy into `frontend/.env.local`

### 5. Get Backend Service Account
- Project Settings → Service Accounts → Generate New Private Key
- Copy into `backend/.env`

---

## 🚀 Running the App

### Backend

```bash
cd backend
cp .env.example .env        # fill in Firebase Admin credentials
npm install
npm run dev                  # starts on http://localhost:5000
```

### Frontend

```bash
cd frontend
cp .env.local.example .env.local    # fill in Firebase client config
npm install
npm run dev                          # starts on http://localhost:3000
```

---

## 📄 Pages

| Route | Description |
|-------|-------------|
| `/` | Landing page |
| `/signup` | Register as driver or rider |
| `/login` | Login |
| `/dashboard` | Role-based dashboard |
| `/rides` | Browse all active rides |
| `/create-ride` | Driver posts a new ride |
| `/ride/[id]` | Ride detail, join or complete |
| `/cost-summary/[id]` | Post-trip cost breakdown + UPI |

---

## 🔌 API Endpoints

| Method | Route | Description |
|--------|-------|-------------|
| GET | `/api/health` | Health check |
| GET | `/api/rides` | List active rides |
| GET | `/api/rides/:id` | Get single ride |
| POST | `/api/rides` | Create a ride |
| PATCH | `/api/rides/:id/join` | Rider joins ride |
| PATCH | `/api/rides/:id/complete` | Driver completes ride |
| POST | `/api/cost` | Calculate cost breakdown |

### POST `/api/cost` – Example

**Request:**
```json
{
  "distance": 72,
  "mileage": 15,
  "fuelPrice": 100,
  "source": "Hyderabad",
  "destination": "Vijayawada",
  "passengers": 4
}
```

**Response (Phase 7 output):**
```json
{
  "distance": 72,
  "fuelUsed": 4.8,
  "fuelCost": 480,
  "toll": 165,
  "routeHasToll": true,
  "totalCost": 645,
  "passengers": 4,
  "perPerson": 129
}
```

---

## 💡 Cost Formula (Phase 5)

```
Fuel Used  = Distance ÷ Mileage
Fuel Cost  = Fuel Used × Fuel Price
Total Cost = Fuel Cost + Toll
Per Person = Total Cost ÷ (Passengers + 1)
```

---

## 💳 UPI Payment (Phase 6)

Deep-link format used on cost summary page:
```
upi://pay?pa=driver@upi&pn=DriverName&am=129&cu=INR
```

Opens GPay, PhonePe, Paytm or any UPI app on mobile.
