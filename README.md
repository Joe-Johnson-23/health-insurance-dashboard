# Health Insurance by Education Dashboard

An interactive data visualization dashboard exploring the relationship between education level and health insurance coverage in the United States (2010-2024).

## 🔗 Live Demo

**[View the Dashboard →](https://joe-johnson-23.github.io/health-insurance-dashboard)**

---

## 📊 Overview

This dashboard visualizes data from the U.S. Census Bureau's American Community Survey (Table B27019), revealing how education level impacts health insurance coverage. Key findings include:

- Adults without a high school diploma are **5-6x more likely** to be uninsured than college graduates
- The Affordable Care Act (2014) dramatically reduced uninsured rates across all education levels
- Illinois consistently outperforms the national average in coverage rates

---

## ✨ Features

### Visualizations
- **Trend Charts** — Uninsured rates over time by education level
- **Stacked Bar Charts** — Coverage type breakdown (private, public, uninsured)
- **Doughnut Charts** — Illinois coverage distribution
- **Radar Charts** — Illinois 2010 vs 2024 comparison
- **Comparison Charts** — Illinois vs National side-by-side

### Interactivity
- 🎛️ Filter by education level (toggle on/off)
- 📅 Adjust year range with sliders
- ✨ Animated number counters
- 🎬 Scroll-triggered animations
- 📥 Download charts as PNG
- 📊 Data Explorer with CSV export

---

## 🛠️ Technologies

- **React** — UI framework
- **Chart.js + react-chartjs-2** — Data visualization
- **Framer Motion** — Animations
- **Vite** — Build tool
- **GitHub Pages** — Hosting

---

## 📁 Project Structure

```
src/
├── components/
│   ├── TrendChart.jsx        # Line charts
│   ├── StackedBarChart.jsx   # Stacked bar charts
│   ├── DoughnutChart.jsx     # Doughnut/pie charts
│   ├── RadarChart.jsx        # Radar charts
│   ├── StatCard.jsx          # Animated stat cards
│   ├── DataTable.jsx         # Data explorer tables
│   └── ...
├── data/
│   ├── healthInsurance.js    # National dataset
│   └── illinois.js           # Illinois dataset
└── App.jsx                   # Main dashboard
```

---

## 📈 Data Source

**U.S. Census Bureau, American Community Survey**  
Table B27019: Health Insurance Coverage by Educational Attainment  
Years: 2010-2024 (excluding 2020 due to COVID-19 survey disruption)

---

## 🚀 Run Locally

```bash
# Clone the repo
git clone https://github.com/Joe-Johnson-23/health-insurance-dashboard.git

# Install dependencies
cd health-insurance-dashboard
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Deploy to GitHub Pages
npm run deploy
```

---

## 👨‍💻 About the Developer

I'm Joe Johnson, a developer passionate about data visualization and making complex information accessible through interactive web experiences.

**[View More Projects →](https://github.com/Joe-Johnson-23)**

---

## 📄 License

MIT License — feel free to use this code for your own projects!
