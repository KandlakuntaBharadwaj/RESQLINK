# RESQLINK — Project Documentation

> **Tagline:** *Prepare. Respond. Recover. Rebuild.*  
> **Repository:** https://github.com/KandlakuntaBharadwaj/RESQLINK  
> **Package Name:** `resqlink` (`v0.0.0`)

---

## 1. Executive Summary & Project Overview

**RESQLINK** is a role-based web application for end-to-end **disaster preparedness, emergency response, relief logistics, and recovery coordination**. Built with React and Vite, it unifies four key disaster-management stakeholders—**Government Administrators**, **Citizens & Donors**, **NGO Coordinators**, and **Field Responders (Volunteers)**—around a shared real-time operational state.

The platform models an urban disaster scenario (pre-seeded with Hyderabad / Telangana data) and enables stakeholders to switch perspectives seamlessly from the top navigation bar to observe and execute the complete emergency lifecycle: from disaster declaration and citizen SOS requests to NGO triage, inventory allocation, last-mile volunteer delivery, and citizen verification feedback.

---

## 2. Problem Statement

During natural or urban emergencies (such as floods, cyclones, earthquakes, heatwaves, and severe rainfall), relief efforts frequently break down due to **fragmented communication and uncoordinated logistics**:

1. **Delayed & Scattered Warnings:** Citizens often lack a single, trustworthy view combining official disaster declarations, safe shelter bed capacities, water/food availability, and localized hazard/roadblock zones.
2. **Unstructured Emergency Requests:** Affected residents struggle to submit prioritized, trackable requests for critical supplies (drinking water, food, medicines, blankets, shelter, or rescue) and lack visibility into whether help is on the way.
3. **Blind Resource & Volunteer Dispatch:** NGOs managing relief warehouses need real-time visibility into incoming demand, stock shortfalls against minimum thresholds, and responder availability to avoid duplicate dispatches or stockouts.
4. **Lack of Last-Mile Accountability:** Without task-status handoffs, delivery confirmation proof, and beneficiary feedback, coordinators cannot verify whether aid reached the intended households or update inventory accurately.
5. **Low Pre-Disaster Readiness:** Families often remain unprepared before an event strikes due to the absence of accessible, actionable readiness checklists.

**RESQLINK's Solution:** Provide a unified, role-aware coordination portal where alerts, help requests, donation pledges, shelter capacities, warehouse inventories, and volunteer dispatches stay synchronized across every stakeholder in real time.

---

## 3. Stakeholders & Role Capabilities

RESQLINK supports four distinct stakeholder roles selectable via the switcher in [Navbar.jsx](src/components/Navbar.jsx) and routed by [App.jsx](src/App.jsx).

| Stakeholder | Role ID | Portal View | Primary Responsibilities |
| :--- | :--- | :--- | :--- |
| **Government Administrator** | `admin` | [AdminDashboard.jsx](src/views/AdminDashboard.jsx) | Declare disasters, broadcast official warnings, monitor shelter occupancy, verify NGOs, and reset demo state. |
| **Citizen / Donor** | `citizen` | [CitizenDashboard.jsx](src/views/CitizenDashboard.jsx) | View active alerts and live map, locate shelters/helplines, submit emergency requests, pledge donations, track deliveries, submit ratings/feedback, and complete family preparedness checklist. |
| **NGO Coordinator** | `ngo` | [NgoDashboard.jsx](src/views/NgoDashboard.jsx) | Triage and approve citizen requests, match/assign available volunteers, manage warehouse stock vs. target thresholds, and view responder availability. |
| **Field Responder (Volunteer)** | `volunteer` | [VolunteerDashboard.jsx](src/views/VolunteerDashboard.jsx) | Accept assigned field tasks, update delivery transit state, confirm drop-off with proof (automatically freeing responder capacity and deducting inventory), and review completed history. |

### Detailed Role Breakdown

#### 3.1 Government Administration Portal (`admin`)
- **Operational KPIs:** Displays counts for Active Disasters, Pending Requests, and Active Responders.
- **Disaster Declaration Console:** Supports declaring events (`Flood`, `Cyclone`, `Earthquake`, `Heatwave`, `Heavy Rain`) with target district/location, severity (`Low`, `Medium`, `High`, `Critical`), and warning text—immediately publishing to the shared alerts feed.
- **Published Warnings Feed:** Chronological log of active disaster warnings with severity styling and timestamps.
- **Relief Camps & Shelters Monitor:** Displays each camp's water/food status, total capacity, vacant beds, and computed occupancy progress bar.
- **NGO Verification Centre:** Lists partner NGOs (*Red Cross Hyderabad*, *Hope Foundation*, *Relief Now Trust*) and allows admins to verify pending organizations.

#### 3.2 Citizen Portal (`citizen`)
- **Tab 1 — Disaster Map & Alerts:**
  - Displays active warning banners with a one-click **"Request Emergency Help"** button that pre-populates the location and navigates to the request form.
  - Embeds [MockMap.jsx](src/components/MockMap.jsx) for live spatial awareness.
  - Lists nearby safe shelters/hospitals with vacant bed counts and water/food availability, alongside **Official Disaster Control Help Desks** (*GHMC Central Helpline*: `040-21111111`, *State Disaster Force*: `94944 61100`, *NDRF*: `011-24363260`).
- **Tab 2 — Request Help & Donate:**
  - **Emergency Help Request Form:** Captures requester name, precise location, help type (`Drinking Water`, `Food Packets`, `Medicines`, `Blankets`, `Shelter`, `Rescue`), quantity, urgency priority (`Low`, `Medium`, `High`), and situation description.
  - **Material Donation Pledge Form:** Allows citizens to pledge supplies (`Food Packets`, `Drinking Water`, `Clothes`, `Medicines`, `Blankets`, `Baby Products`), estimated quantity, pickup address, contact number, and item description.
- **Tab 3 — Track My Requests:**
  - Visual 4-stage progress tracker (`Created` → `Approved` → `Transit` → `Delivered`) for each request, showing assigned responder and delivery proof.
  - Post-delivery **1–5 Star Rating & Feedback** form for citizen verification.
  - Embeds [PreparednessChecklist.jsx](src/components/PreparednessChecklist.jsx) and displays the user's donation pledges log.

#### 3.3 NGO Relief Coordination Hub (`ngo`)
- **Tab 1 — Requests Inbox & Responders Matching Console:**
  - Lists all citizen requests with priority badges, status pills, and situation notes.
  - Enables approving `Pending` requests and opening the side-panel **Responders Matching Console** to assign an `Available` volunteer (marking that volunteer `Busy` and moving the request to `In Progress`).
- **Tab 2 — Warehouse Inventory Control:**
  - Tabular view of supplies (`Drinking Water`, `Food Packets`, `Blankets`, `Medicines`, `Baby Products`) comparing Available Stock against Required Minimum, auto-tagging items as `Available` or `Low`.
  - Inline forms to update existing stock/targets or register new inventory items.
- **Tab 3 — Field Responders Directory:**
  - Displays all registered volunteers (*Arjun*, *Kiran*, *Sania*, *Vikram*) with distance, phone number, and live availability (`Available` / `Busy`).

#### 3.4 First Responders Terminal (`volunteer`)
- Filtered for demo responder **Arjun**.
- **Tab 1 — My Active Tasks:** Displays assigned request details (drop location, priority, pickup point at `NGO Distribution Hub`, supply load, and citizen notes) and provides step-by-step action buttons (`Accept Task` → `Start Delivery Run` → `Mark as Delivered & Confirm Drop`). Also displays responder safety protocols.
- **Tab 2 — Completed Deliveries:** Archive of delivered tasks with recorded proof strings.

---

## 4. End-to-End Emergency Lifecycle Workflow

The application models a closed-loop 6-stage operational flow across stakeholders:

```mermaid
flowchart LR
    S1["1. Admin: Declare Disaster & Broadcast Alert"] --> S2["2. Citizen: View Alert & Submit Help Request"]
    S2 --> S3["3. NGO: Approve Request & Assign Volunteer"]
    S3 --> S4["4. Volunteer: Accept, Transit & Confirm Delivery"]
    S4 --> S5["5. Citizen: Verify Delivery, Rate & Give Feedback"]
    S5 --> S6["6. All Roles: Review Map, Shelters & Inventory"]
```

### Request State Machine

```mermaid
stateDiagram-v2
    [*] --> Pending : Citizen submits request
    Pending --> Approved : NGO approves request
    Approved --> In_Progress : NGO assigns Available volunteer
    In_Progress --> Delivered : Volunteer confirms drop-off
    Delivered --> [*] : Citizen submits rating & feedback
```

> [!NOTE]
> When a volunteer marks a task as `Delivered` in `updateTaskStatus`, [AppContext.jsx](src/context/AppContext.jsx#L332-L350) automatically releases the assigned volunteer back to `Available` and deducts the delivered quantity from matching items in the NGO warehouse inventory.

---

## 5. System Architecture & Key Modules

### 5.1 Directory Structure

```text
RESQLINK/
├── index.html                          # HTML entry point (title: resqlink)
├── package.json                        # Dependencies and Vite/Oxlint scripts
├── vite.config.js                      # Vite configuration with React & Tailwind plugins
├── .oxlintrc.json                      # Oxlint linter configuration
├── public/                             # Static public icons (favicon.svg, icons.svg)
└── src/
    ├── main.jsx                        # React 19 root mount
    ├── App.jsx                         # AppProvider wrapper, Navbar, and role-based DashboardRouter
    ├── App.css / index.css             # Styling and Tailwind CSS imports
    ├── context/
    │   └── AppContext.jsx              # Central state store, seed data, business actions, localStorage sync
    ├── components/
    │   ├── Navbar.jsx                  # Sticky header with RESQLINK branding & stakeholder role switcher
    │   ├── MockMap.jsx                 # Interactive SVG disaster map of Hyderabad with filters & detail card
    │   ├── PreparednessChecklist.jsx   # 6-item family preparedness checklist with score & status badge
    │   ├── ResourceCharts.jsx          # 4 Recharts analytics panels (inventory, types, funnel, hotspots)
    │   └── DemoController.jsx          # Floating 6-step walkthrough & auto-run demo guide widget
    └── views/
        ├── AdminDashboard.jsx          # Government administration portal
        ├── CitizenDashboard.jsx        # Citizen alerts, map, forms, tracking, checklist
        ├── NgoDashboard.jsx            # NGO inbox, responder matching, inventory, directory
        └── VolunteerDashboard.jsx      # First responder task execution & delivery history
```

### 5.2 Core Components Detail

- **Central State & Persistence ([AppContext.jsx](src/context/AppContext.jsx)):**
  - Uses React Context (`AppProvider` / `useApp`) with automatic `localStorage` synchronization for `resqlink_role`, `resqlink_alerts`, `resqlink_requests`, `resqlink_donations`, `resqlink_inventory`, `resqlink_volunteers`, `resqlink_shelters`, `resqlink_declared_disasters`, and `resqlink_demo_step`.
  - [PreparednessChecklist.jsx](src/components/PreparednessChecklist.jsx) persists checklist completion separately under `resqlink_preparedness_checklist`.
- **Interactive Disaster Map ([MockMap.jsx](src/components/MockMap.jsx)):**
  - Renders a stylized SVG map of Hyderabad (depicting *Hussain Sagar*, *NH65*, *Begumpet Rd*, *Nehru ORR*, *Kukatpally*, *Begumpet*, *Hitech City*, and *Charminar*).
  - Combines live state markers (shelters/hospitals and volunteers) with static hazard and aid points (*Musi River Flood Overflow Zone*, *Madhapur Metro Pillar 24 Roadblock*, *Charminar Community Kitchen*, *Jubilee Hills Water Distribution Hub*).
  - Includes 7 filter buttons (`All`, `Relief Camps`, `Hospitals`, `Food`, `Water`, `Danger`, `Volunteers`) and a clickable detail overlay showing status, coordinates, available resources, and phone contact.
- **Family Emergency Preparedness ([PreparednessChecklist.jsx](src/components/PreparednessChecklist.jsx)):**
  - Tracks 6 essential readiness items (emergency water, flashlight/torch, essential medicines, power bank, first aid kit, printed contacts).
  - Computes a completion percentage and assigns a readiness tier: `Vulnerable Status` (< 60%), `Moderately Prepared` (60–99%), or `Fully Prepared` (100%).
- **Analytics & Guided Demo Modules:**
  - [ResourceCharts.jsx](src/components/ResourceCharts.jsx): Implements 4 Recharts visualizations—Inventory Stocks vs. Requirements (`BarChart`), Requests by Resource Type (`PieChart`), Request Processing Funnel (`BarChart`), and Disaster Impact Hotspots (`AreaChart`).
  - [DemoController.jsx](src/components/DemoController.jsx): Implements a floating 6-step guided walkthrough widget with `Go to Role`, `Auto-Run`, and `Reset Demo` controls.
  - *Implementation Note:* Both `ResourceCharts.jsx` and `DemoController.jsx` are implemented as standalone modules in `src/components/`, though they are not currently imported or mounted in `App.jsx` or the four dashboard views.

---

## 6. Data Models (Client-Side State)

| Entity | Key Fields | Seed Count |
| :--- | :--- | :--- |
| **Alert** | `id`, `type`, `location`, `severity`, `status`, `message`, `timestamp` | 2 (`ALERT-001`, `ALERT-002`) |
| **Help Request** | `id`, `name`, `location`, `helpType`, `quantity`, `priority`, `description`, `status`, `volunteer`, `proof`, `rating`, `feedback`, `timestamp`, `deliveredAt` | 3 (`REQ-997`–`REQ-999`) |
| **Donation Pledge** | `id`, `donor`, `type`, `quantity`, `location`, `contact`, `description`, `status`, `timestamp` | 1 (`DON-901`) |
| **Inventory Item** | `resource`, `available`, `required`, `status` (`Available`/`Low`), `unit` | 5 items |
| **Shelter / Hospital** | `id`, `name`, `type`, `distance`, `capacity`, `available`, `water`, `food`, `lat`, `lng`, `phone` | 4 locations |
| **Volunteer** | `name`, `distance`, `status` (`Available`/`Busy`), `phone`, `lat`, `lng` | 4 responders |
| **Verified NGO** | `name`, `status` (`Verified`/`Pending Verification`), `activeRequests` | 3 NGOs |

---

## 7. Tech Stack & Development Setup

### Tech Stack
- **Frontend Framework:** React `19.2.8`
- **Build Tool:** Vite `8.2.2` (`@vitejs/plugin-react` `6.1.0`)
- **Styling:** Tailwind CSS `4.3.3` (`@tailwindcss/vite`)
- **Icons:** Lucide React `1.34.0`
- **Data Visualization:** Recharts `3.10.1`
- **Linter:** Oxlint `1.79.0`

### Available Commands
From [package.json](package.json):
- `npm install` — Install dependencies
- `npm run dev` — Start local Vite development server
- `npm run build` — Build production bundle into `dist/`
- `npm run preview` — Preview production build locally
- `npm run lint` — Run Oxlint checks

---

## 8. Current Scope, Limitations & Roadmap

### Current Prototype Scope
- **Client-Side Simulation:** All persistence uses browser `localStorage` with pre-seeded Hyderabad datasets; there is no backend server, authentication, or multi-user real-time sync across separate devices.
- **Stylized Map:** Uses an interactive SVG coordinate canvas (`lat`/`lng` percentages) rather than live GPS/GIS mapping tiles.
- **Single Demo Volunteer View:** `VolunteerDashboard` currently filters tasks assigned to `"Arjun"`.
- **Unmounted Components:** `ResourceCharts` and `DemoController` exist in `src/components/` and are ready to be wired into `AdminDashboard` / `NgoDashboard` / `App.jsx` if needed.
- **Repository README:** [README.md](README.md) currently retains the default Vite + React template text.

### Recommended Next Steps
1. Wire `ResourceCharts` into `AdminDashboard.jsx` / `NgoDashboard.jsx` and `DemoController` into `App.jsx` if analytics and guided walkthroughs are desired in the live UI.
2. Replace `README.md` with project-specific documentation and push the update to GitHub.
3. Add a backend (e.g., REST/WebSocket API + database) with role-based authentication and live GIS map integration (Leaflet or Mapbox) for multi-device production deployment.
