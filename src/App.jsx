import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Box, Grid, Compass, Layers, BookOpen, BarChart3 } from 'lucide-react';
import { dashboards, categories } from './data/dashboards';
import './App.css';

const Navbar = ({ activeCategory, setActiveCategory }) => (
  <header className="site-header">
    <div className="header-top container">
      <div className="logo">
        <Box className="logo-icon" size={24} fill="black" />
        <span className="logo-text">SaaSFrame</span>
      </div>
    </div>

    <nav className="category-nav">
      <div className="container nav-scroll-wrapper">
        <div className="nav-links">
          {categories.map(cat => (
            <button 
              key={cat}
              className={`category-btn ${activeCategory === cat ? 'active' : ''}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>
    </nav>
  </header>
);

const DashboardCard = ({ dashboard }) => {
  const getIcon = () => {
    switch (dashboard.category) {
      case 'Dashboard': return <Grid size={14} color="#6366f1" />;
      case 'Pricing': return <BarChart3 size={14} color="#10b981" />;
      case 'Blog': return <Layers size={14} color="#f59e0b" />;
      case 'Academy': return <BookOpen size={14} color="#ec4899" />;
      default: return <Compass size={14} color="#8b5cf6" />;
    }
  };

  const hueShift = (dashboard.id * 45) % 360;
  const saturation = 80 + (dashboard.id % 40);
  const brightness = 95 + (dashboard.id % 10);
  
  const imgFilter = dashboard.noFilter ? 'none' : `hue-rotate(${hueShift}deg) saturate(${saturation}%) brightness(${brightness}%)`;

  return (
    <motion.div 
      layout
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="dashboard-card"
      onClick={() => window.open(dashboard.image, '_blank')}
    >
      <div className="card-preview">
        <img 
          src={dashboard.image} 
          alt={dashboard.title} 
          style={{ filter: imgFilter }}
          loading="lazy"
        />
      </div>
      <div className="card-meta">
        <div className="card-brand-icon">
          {getIcon()}
        </div>
        <div className="card-text">
          <h3>{dashboard.title}</h3>
          <div className="card-sub">
            <span className="cat-label">{dashboard.category}</span>
            <span className="dot">•</span>
            <span className="author">{dashboard.author}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

function App() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredDashboards = activeCategory === "All" 
    ? dashboards 
    : dashboards.filter(d => d.category === activeCategory);

  return (
    <div className="app-container">
      <Navbar activeCategory={activeCategory} setActiveCategory={setActiveCategory} />
      
      <main className="container main-content">
        <div className="grid-header">
          <h1>{activeCategory === "All" ? "Latest Inspiration" : `${activeCategory} Examples`}</h1>
          <p>Discover top-tier SaaS design patterns.</p>
        </div>

        <div className="dashboard-grid">
          <AnimatePresence mode='popLayout'>
            {filteredDashboards.map(dashboard => (
              <DashboardCard key={dashboard.id} dashboard={dashboard} />
            ))}
          </AnimatePresence>
        </div>
      </main>

      <footer className="simple-footer">
        <div className="container footer-grid">
          <p>© 2024 SaaSFrame. Minimalist Inspiration.</p>
          <div className="footer-links-group">
            <a href="#">Privacy</a>
            <a href="#">Terms</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
