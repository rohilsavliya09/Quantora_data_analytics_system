# Quantora — The Data Analytics System

Quantora is a full-stack project with two parts:

1. **Quantora-Website** — Marketing & membership site (React + Express + MongoDB)
2. **Quantora-WebApplication** — Data analysis platform (React + Flask)

---

## 🚀 Features

### Website

* Landing pages (Home, About, Services, Contact)
* Membership plans & payments (Card + UPI)
* Login / Register (JWT, MongoDB)
* Contact & feedback forms
* Coupon system with popup offers

### WebApplication

* CSV upload + preview
* Data cleaning pipeline (remove duplicates, handle missing, convert dtypes)
* Download cleaned CSV
* Target column selection
* Model processing (Linear, KNN, Polynomial)
* Visualizations (Histogram, Heatmap, Pairplot, Bar, Pie, Line)
* Dashboard with performance metrics

---

## 🛠 Tech Stack

* **Frontend:** React.js (Website + WebApp)
* **Backend:** Express + MongoDB (Website), Flask + Python (WebApp)
* **Data:** pandas, scikit-learn, matplotlib/seaborn (Flask)
---

## ⚡ Setup

### Website

```bash
cd Quantora-Website
npm install
npm start
```

Backend (Express):

```bash
cd server
npm install
node server.js
```

### WebApplication

```bash
cd Quantora-WebApplication
npm install
npm start
```

Backend (Flask):

```bash
cd backend
pip install -r requirements.txt
flask run --port 5000
```

---

## 📌 Usage Flow

1. Website → Explore → Register/Login → Membership → Contact.
2. WebApp → Upload CSV → Clean Data → Select Target Column → Pick Models + Visualizations → Dashboard → Download results.

---

