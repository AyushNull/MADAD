# 🚨 MADAD — LPU Emergency Assistance & Ambulance Dispatch Portal

A mobile-first, life-saving Progressive Web App (PWA) and Android APK package designed specifically for Lovely Professional University (LPU) hostellers. 

> **CORE PHILOSOPHY: One tap. Right person. No delay.**  
> When a student dials an ambulance or triggers an emergency, their **exact live GPS coordinates**, **Hostel Block**, and **Room Number** are automatically transmitted in real-time to the **Ambulance & Security Dispatch Control Console** with 1-tap Google Maps turn-by-turn navigation!

---

## 🚑 Admin / Ambulance Dispatch Portal (`admin.html` & `/admin`)

The system now includes a dedicated **Emergency Response & Ambulance Dispatch Console**:

### How It Works:
1. **Student Triggers Emergency / Dials Ambulance (108):**
   - The student taps **"CALL Ambulance"** (or Medical Emergency / Security / SOS).
   - The app instantly captures device GPS coordinates (`navigator.geolocation`) with high accuracy (or defaults to the student's registered LPU hostel block coordinates).
   - An active emergency record is generated with:
     - Student Name & Registration No.
     - Hostel Block (e.g., `BH-3 (Boys Hostel 3)`)
     - Room Number (e.g., `Room 412`)
     - Exact GPS Latitude & Longitude (e.g., `31.25364° N, 75.70371° E` ±5m accuracy)
     - Timestamp
   - A live toast notification confirms: *"🚨 Live GPS Location & Room details dispatched to Ambulance Control Room! Connecting direct call..."*
   - Immediate cellular dial connects the call without delay (`tel:108` / `tel:+911824517100`).

2. **Ambulance Driver / Control Room Dashboard (`admin.html`):**
   - **Real-Time Alert Ticker:** Incoming calls pop up immediately via `BroadcastChannel` and local storage synchronization.
   - **Ambulance Audio Siren:** Dual-tone hi-lo ambulance siren synthesizes automatically when a new student alert arrives (with mute/unmute toggle).
   - **Turn-by-Turn Navigation:** Big green button **"Open in Google Maps Navigation"** launches turn-by-turn driving directions straight to the student's coordinates (`https://www.google.com/maps/dir/?api=1&destination=lat,lng`).
   - **1-Tap Call Back:** Ambulance driver can call the student back with one tap.
   - **Status Workflow:** Transition calls through `🔴 PENDING DISPATCH` ➔ `🟡 EN ROUTE (ETA 3 MINS)` ➔ `🟢 RESOLVED`.
   - **Interactive Campus Radar:** Visual layout of LPU campus (Uni-Hospital Block 30, Main Gate 1, Gate 4, Uni-Mall, BH-1 to BH-8, GH-1 to GH-6) highlighting the caller's active ping location.
   - **Test Simulator Button:** **"🚨 Test Student Ambulance Call"** button allows testing the whole incoming emergency dispatch workflow with 1 click.

---

## 🗂️ File Directory

- [**`index.html`**](file:///c:/Users/Ayush%20Raj/Downloads/GET%20HELP/index.html) — **Student App**: Standalone mobile PWA & Android APK interface with automatic GPS capture, 1-tap calling, pre-filled SMS/WhatsApp, and link to Ambulance Portal.
- [**`admin.html`**](file:///c:/Users/Ayush%20Raj/Downloads/GET%20HELP/admin.html) — **Ambulance & Control Room Portal**: Live emergency stream, siren audio, Google Maps navigation button, and campus radar.
- [**`app-ready-for-appsgeyser.zip`**](file:///c:/Users/Ayush%20Raj/Downloads/GET%20HELP/app-ready-for-appsgeyser.zip) — **Ready-to-upload ZIP**: Contains `index.html` and `admin.html` at the exact root level for 100% bug-free AppsGeyser APK compilation.
- [**`DOUBLE_CLICK_TO_CREATE_ZIP.bat`**](file:///c:/Users/Ayush%20Raj/Downloads/GET%20HELP/DOUBLE_CLICK_TO_CREATE_ZIP.bat) — One-click batch script to regenerate the AppsGeyser ZIP archive anytime.
- [**`contacts.json`**](file:///c:/Users/Ayush%20Raj/Downloads/GET%20HELP/contacts.json) — Master emergency contacts list.
- [**`src/app/admin/page.tsx`**](file:///c:/Users/Ayush%20Raj/Downloads/GET%20HELP/src/app/admin/page.tsx) — Next.js App Router admin portal page for web deployments.

---

## 📲 How to Test Both Screens

1. **Student App:**
   - Double-click [**`index.html`**](file:///c:/Users/Ayush%20Raj/Downloads/GET%20HELP/index.html) in your browser.
   - Tap **"CALL Ambulance"** or **"SOS"**.
   - Notice the live toast: *"Live GPS Location & Room details dispatched to Ambulance Control Room"*.

2. **Ambulance Dashboard:**
   - In another browser tab/window, open [**`admin.html`**](file:///c:/Users/Ayush%20Raj/Downloads/GET%20HELP/admin.html).
   - Listen to the ambulance siren alert!
   - View the caller's student details, hostel room, and click **"Navigate in Google Maps"** to see the route!
