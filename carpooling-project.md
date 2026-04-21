# 🚗 Carpooling Web Application – Complete Implementation Guide
---

## 📌 PROJECT DESCRIPTION

Carpooling is a web-based ride-sharing platform designed to provide **cost-sharing, convenience, and eco-friendly transportation**.

* Drivers offer empty seats for trips they are already planning.
* Riders join and share the cost.
* Final cost is calculated **after the trip**, ensuring fairness.

---

## 🌟 UNIQUE FEATURES

* No upfront pricing
* Post-trip cost calculation:

  * Fuel cost
  * Toll charges
* Equal cost splitting
* UPI payment integration

---

# 🚀 IMPLEMENTATION

---

## 🔹 PHASE 1: SETUP

### Install Dependencies

```bash
npx create-next-app carpool-app
cd carpool-app
npm install firebase axios
```

---

### Firebase Config

Create `/lib/firebase.js`

```javascript
import { initializeApp } from "firebase/app";

const firebaseConfig = {
  apiKey: "YOUR_KEY",
  authDomain: "YOUR_DOMAIN",
  projectId: "YOUR_ID",
  storageBucket: "YOUR_BUCKET",
  messagingSenderId: "YOUR_MSG_ID",
  appId: "YOUR_APP_ID"
};

const app = initializeApp(firebaseConfig);
export default app;
```

---

## 🔹 PHASE 2: AUTHENTICATION

```javascript
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword } from "firebase/auth";
import app from "./firebase";

const auth = getAuth(app);

// Signup
createUserWithEmailAndPassword(auth, email, password);

// Login
signInWithEmailAndPassword(auth, email, password);
```

---

## 🔹 PHASE 3: DATABASE STRUCTURE

### Users

```json
users: {
  userId: {
    name: "",
    email: "",
    role: "driver"
  }
}
```

### Rides

```json
rides: {
  rideId: {
    driverId: "",
    source: "",
    destination: "",
    seats: 3,
    passengers: [],
    status: "active"
  }
}
```

---

## 🔹 PHASE 4: RIDE BOOKING

### Join Ride

```javascript
// Add user to passengers array
```

---

## 🔹 PHASE 5: COST CALCULATION

### Distance Calculation

Use API (Google Maps Distance Matrix)

```javascript
const distance = 72; // example in km
```

---

### Fuel Cost Formula

```
Fuel Cost = (Distance / Mileage) × Fuel Price
```

Example:

```
Distance = 72 km
Mileage = 15 km/l
Fuel Price = ₹100

Fuel Used = 4.8 L
Fuel Cost = ₹480
```

---

### Toll Charges (AUTO)

#### Option 1: API-based

#### Option 2: Static Mapping

```javascript
const tollDatabase = {
  "Hyderabad-Vijayawada": 150
};

const toll = tollDatabase[route] || 0;
```

---

### Total Cost

```javascript
const totalCost = fuelCost + toll;
```

---

### Cost Splitting

```javascript
const perPerson = totalCost / (passengers + 1);
```

---

## 🔹 PHASE 6: UPI PAYMENT

```text
upi://pay?pa=driver@upi&pn=DriverName&am=129
```

---

## 🔹 PHASE 7: FINAL OUTPUT

```
Distance: 72 km
Fuel Cost: ₹480
Toll Charges: ₹165
Total Cost: ₹645
Passengers: 5
Cost per Person: ₹129
```

---

## ⚠️ COMMON ISSUE FIX

### Problem:

Toll not adding automatically

### Solution:

```javascript
if (routeHasToll) {
  toll = estimatedToll;
}
```

OR

Use predefined mapping.

---

## 🚀 BONUS FEATURES

* Live tracking
* Route map
* Ratings
* AI-based predictions

---

## ✅ FINAL NOTE

Focus on:

✔ Automatic cost calculation
✔ Accurate toll + fuel logic
✔ Clean UI

This is the **core evaluation part of your project**.

---
