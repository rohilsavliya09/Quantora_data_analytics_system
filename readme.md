# Quantora — The Data Analytics System

Quantora is a full-stack project with two parts:

1. **Quantora-Website** — Marketing & membership site (React + Express + MongoDB)
2. **Quantora-WebApplication** — Data analysis platform (React + Flask)

---

## 🚀 Features

### Website

* Landing pages (Home, About, Services, Contact)
* Membership plans & payments (Card + UPI)
* Login / Register ( MongoDB)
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
Mongodb (Website backend)
```Mongodb (Website backend)
cd Quantora-Website
cd my-app
cd src
cd core-component
cd Connect
node Connect.jsx
npm start
```


React (Website Frontend)
```React (Website Frontend):
cd Quantora-Website
cd my-app
set PORT=3000 && npm start
```

### WebApplication
React (WebApplication Frontend)
```React (WebApplication Frontend)
cd Quantora-WebApplication
cd my-app
set PORT=3001 && npm start
npm start
```

Flask (WebApplication Backend)
```Flask (WebApplication Backend)
cd Quantora-WebApplication
python app.py
```

---

## 📌 Usage Flow

1. Website → Explore → Register/Login → Membership → Contact.
2. WebApp → Upload CSV → Clean Data → Select Target Column → Pick Models + Visualizations → Dashboard → Download results.

---

