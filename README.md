# 🧾 KYC Dashboard

A responsive and modular KYC dashboard built using **Next.js App Router**, **Tailwind CSS**, and **mock API routes**. Designed to match the assignment image with pixel-perfect UI and dynamic data rendering.

---

## 🚀 Features

- 📊 Total KYCs: New & Modified stats with trend arrows  
- 📈 Individual vs Non-Individual bar chart  
- 🧮 KYC Status cards (Initiated, Registered, Validated, etc.)  
- 📉 RI & NRI progress bars with percentage indicators  
- 🥧 PANs Solicited Overview (Doughnut chart)  
- 📦 PAN & Data Stats (With Image, Without Image, etc.)  
- 🌙 Dark mode support  
- ⚡ Skeleton loading states for smooth UX  

---

## 🛠️ Tech Stack

- **Framework**: Next.js (App Router)  
- **Styling**: Tailwind CSS  
- **Charts**: Chart.js + react-chartjs-2  
- **Icons**: Heroicons  
- **State Management**: React Hooks  
- **Mock API**: Next.js route handlers  

---

## 📁 Folder Structure

src/
├── app/
│   ├── dashboard/
│   │   ├── components/
│   │   │   ├── Sidebar.tsx
│   │   │   ├── Navbar.tsx
│   │   │   ├── KYCStats.tsx
│   │   │   ├── BarChart.tsx
│   │   │   ├── StatusCards.tsx
│   │   │   ├── ProgressBars.tsx
│   │   │   ├── CircularChart.tsx
│   │   │   └── PANStats.tsx
│   │   └── page.tsx
│
│   └── api/
│       └── mockData/
│           ├── kycs/
│           │   └── route.ts
│           ├── status/
│           │   └── route.ts
│           └── panStats/
│               └── route.ts
---

## 🧪 Getting Started

To run the project locally:

```bash
# Install dependencies
npm install

# Start the development server
npm run dev