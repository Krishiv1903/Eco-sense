# ECO-SENSE ♻️🌍

An intelligent waste management and recycling platform designed to promote cleaner cities through optimized waste collection, complaint management, pickup scheduling, and reward-based recycling incentives.

ECO-SENSE helps citizens, waste collectors, and administrators collaborate efficiently for smarter and sustainable waste management.

---

# 🚀 Features

## 🛣️ Optimized Waste Collection Routes

* Smart route optimization for garbage collectors
* Reduces fuel consumption and collection time
* Efficient path planning for pickups

## 📝 Complaint Management Board

* Users can report:

  * Overflowing bins
  * Uncollected garbage
  * Illegal dumping
  * Public cleanliness issues
* Real-time complaint tracking system

## 📅 Schedule Waste Pickups

* Users can schedule pickups for:

  * Dry waste
  * Wet waste
  * E-waste
  * Recyclables
* Easy pickup management system

## 🌱 Eco-Friendly Smart Platform

* Promotes cleaner and greener communities
* Digital waste management ecosystem

---

# 🛠️ Tech Stack

## Frontend

* React.js
* Vite
* JavaScript
* CSS

## Backend

* Node.js
* Express.js
* MongoDB

## Deployment

* Vercel

---

# 📂 Project Structure

```bash id="r5g9tt"
ECO-SENSE
│
├── backend
│   ├── init
│   ├── models
│   ├── node_modules
│   ├── routes
│   ├── utils
│   │
│   ├── .env
│   ├── .gitignore
│   ├── index.js
│   ├── package-lock.json
│   ├── package.json
│   └── vercel.json
│
├── frontend
│   ├── node_modules
│   ├── public
│   ├── src
│   │
│   ├── .eslintrc.cjs
│   ├── .gitignore
│   ├── index.html
│   ├── package-lock.json
│   ├── package.json
│   ├── README.md
│   └── vite.config.js
│
└── README.md
```

---

# ⚙️ Installation & Setup

## 1️⃣ Clone Repository

```bash id="3gq6p9"
git clone https://github.com/Krishiv1903/Eco-sense.git
cd Eco-sense
```

---

# 🔧 Backend Setup

Move to backend folder:

```bash id="s9z8bi"
cd backend
```

Install dependencies:

```bash id="4bx7z5"
npm install
```

Create `.env` file:

```env id="ck4qvq"
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Run backend server:

```bash id="ivv9c2"
npm start
```

or

```bash id="ylg0x9"
npm run dev
```

---

# 💻 Frontend Setup

Move to frontend folder:

```bash id="lx4zkf"
cd frontend
```

Install dependencies:

```bash id="r6lhut"
npm install
```

Run frontend:

```bash id="c33h4q"
npm run dev
```

---

# 🌐 Application Workflow

```bash id="zvr5lx"
Citizen/User
     ↓
Frontend (React + Vite)
     ↓
Backend API (Node.js + Express)
     ↓
Database (MongoDB)
```

---

# 📌 Core Modules

## ♻️ Waste Collection Management

* Collector route optimization
* Pickup assignment system
* Efficient waste tracking

## 📋 Complaint Board

* Submit and monitor complaints
* Complaint resolution tracking
* Admin management system

## 📅 Pickup Scheduling

* Book waste collection pickups
* Schedule recurring pickups
* Waste category selection

## 🎁 Incentive System

* Reward points for recycling
* Eco-participation tracking
* Sustainable engagement system

---

# 🔐 Environment Variables

Example `.env`

```env id="3vx3c0"
PORT=5000
MONGO_URI=your_database_url
JWT_SECRET=your_secret_key
```

---

# 📦 Important Dependencies

## Backend

```bash id="shicp6"
express
mongoose
cors
dotenv
nodemon
```

## Frontend

```bash id="h8m2mg"
react
vite
axios
react-router-dom
```

---

# 🚀 Future Enhancements

* AI-based waste classification
* Real-time GPS tracking for collectors
* Mobile application support
* Smart bin monitoring using IoT
* Analytics dashboard
* Carbon footprint tracking
* QR-based recycling rewards

---

# 🌍 Project Vision

ECO-SENSE aims to build a smarter and greener waste management ecosystem by integrating technology, sustainability, and community participation.

The platform focuses on:

* Cleaner cities
* Efficient waste collection
* Increased recycling participation
* Environmental awareness

