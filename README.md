# Roadmate — Full-Stack Roadside Assistance Platform (Frontend Prototype)

> **Roadside help, wherever the road takes you.**

Roadmate is a modern, high-performance on-demand roadside assistance platform prototype built with **React**, **React Router**, **Tailwind CSS**, **Lucide Icons**, **Leaflet**, and **Axios**.

It is architected **API-first** to communicate with a **Django REST Framework (DRF)** + **PostgreSQL** backend using **JWT Authentication**, role-based authorization, and real-time mobility workflows.

---

## 🌟 Key Product Capabilities

### 1. 🚗 Commuter Experience (Emergency First)
- **Immediate Rescue CTA**: High-visibility emergency dispatch trigger from the dashboard.
- **Multi-Step Breakdown Flow**:
  1. *Vehicle Selection*: Choose from registered vehicles or enter temporary vehicle.
  2. *Problem Category*: 10 specialized categories (Tyre, Dead Battery, Won't Start, Engine, Overheating, Fuel, Electrical, EV Boost, Flatbed Towing, Diagnostic).
  3. *Detailed Symptoms*: Guided error symptom chips and roadside safety tips.
  4. *Pin-Drop Telemetry*: Dark interactive map with GPS coordinates and highway landmark input.
  5. *Radar Coverage Sweep*: Simulated search expanding from 10 km to 35 km.
  6. *Specialist Matched*: Verified ITI / Field technician profile, ETA, callout tariff, and one-tap dispatch.
- **Active Assistance & Live Map**: Real-time specialist vehicle GPS movement, ETA countdown, direct phone/SMS simulation, and status timeline (`Requested` → `Accepted` → `Travelling` → `Arrived` → `In Service` → `Completed`).
- **Review & Rating**: 5-star rating, feedback tag picker, and review ledger.
- **Vehicle Garage**: Full CRUD management with fuel types (Petrol, Diesel, CNG, EV, Hybrid) and primary vehicle flagging.

### 2. 🛠️ Provider Experience (Operations & Dispatch)
- **Availability Controller**: Instant toggle between `Online / Available`, `On Active Job / Busy`, and `Offline`.
- **Incoming Job Dispatch Alerts**: Real-time distance, travel time, earnings, and Accept/Decline actions.
- **Turn-by-Turn Active Job Controller**: Step progression (`Start Journey` → `Mark as Arrived` → `Start Service` → `Complete & Bill`).
- **6-Step Onboarding Wizard**: ITI Trade Certificate or Field-Tested experience verification, skills matrix, service van details, and coverage radius configuration.
- **Earnings Ledger**: Today's payout, weekly volume, and completed job ledger.

### 3. 🛡️ Admin Experience (Fleet Command Room)
- **Operations Dashboard**: KPIs (Active Requests, Available Fleet, Pending ITI Reviews, Revenue, Response Times).
- **Live Regional Fleet Map**: Interactive map displaying all active specialist units and incident signals.
- **Specialist Verification Ledger**: Review qualifications, documents, and 1-click Approve/Reject.
- **Fleet Requests Audit Log**: Search, filter by status, and full breakdown timelines.
- **Analytics & SLA Settings**: Category distributions, weekly volume charts, and dispatch radius controls.

---

## 🏗️ Technical Architecture

```text
React 18 Frontend (Vite)
       ↓
REST API (Axios Client with JWT Interceptors & Token Refresh)
       ↓
Django REST Framework (DRF)
       ↓
Django & PostgreSQL Database
```

### Centralized Service Layer (`src/services/api/`)
All backend communications pass through dedicated service modules matching exact Django REST Framework endpoint contracts:

| Service File | DRF Endpoint Contract | Description |
|---|---|---|
| `authService.js` | `POST /api/auth/register/`<br>`POST /api/auth/login/`<br>`POST /api/auth/refresh/`<br>`GET /api/auth/me/`<br>`POST /api/auth/logout/` | JWT Authentication & Session Restore |
| `vehicleService.js` | `GET/POST /api/vehicles/`<br>`GET/PATCH/DELETE /api/vehicles/{id}/` | Commuter Vehicle CRUD |
| `serviceService.js` | `GET /api/services/`<br>`GET /api/services/{id}/` | Breakdown Service Categories & Base Rates |
| `assistanceService.js` | `GET/POST /api/assistance/`<br>`GET/PATCH /api/assistance/{id}/`<br>`POST /api/assistance/{id}/cancel/`<br>`POST /api/assistance/{id}/complete/` | Full Request Lifecycle & Status Transitions |
| `providerService.js` | `GET /api/providers/`<br>`GET /api/providers/{id}/`<br>`PATCH /api/providers/availability/` | Specialist Fleet & Availability Controller |
| `reviewService.js` | `GET /api/reviews/`<br>`POST /api/reviews/` | 5-Star Ratings & Tag Reviews |
| `notificationService.js` | `GET /api/notifications/`<br>`PATCH /api/notifications/{id}/read/` | Toast & Notification Drawer Inbox |
| `adminService.js` | `GET /api/admin/users/`<br>`GET /api/admin/providers/`<br>`GET /api/admin/requests/`<br>`GET /api/admin/analytics/`<br>`POST /api/admin/providers/{id}/approve/` | Admin Fleet Management & Analytics |

---

## ⚡ Standalone Demo Simulation Mode
For recruiters, reviewers, or local testing when a Django server is not actively running, Roadmate includes an automatic **API Fallback Interceptor** (`mockApiInterceptor.js`) that persists changes to `localStorage` and replicates realistic network latency (200-400ms).

A **Quick Role Switcher** is present in the top navigation bar to seamlessly hop between **Commuter**, **Provider**, and **Admin** accounts with one click!

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18+)
- npm or yarn

### 1. Installation
```bash
npm install
```

### 2. Environment Configuration
Create a `.env` file (or copy `.env.example`):
```env
VITE_API_BASE_URL=http://localhost:8000/api
VITE_ENABLE_MOCK_FALLBACK=true
```

### 3. Run Development Server
```bash
npm run dev
```
Open `http://localhost:5173` in your browser.

### 4. Build for Production
```bash
npm run build
```
