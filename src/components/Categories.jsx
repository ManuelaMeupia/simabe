// components/Categories.js
import React, { useState } from 'react';
import '../style/Categories.css';

const Categories = () => {
  const [hoveredCat, setHoveredCat] = useState(null);

  const categories = [
    {
      id: 1,
      name: "Boucles d'oreilles",
      count: 45,
      image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600&h=700&fit=crop",
      icon: "💎",
      color: "#c68677"
    },
    {
      id: 2,
      name: "Colliers",
      count: 32,
      image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600&h=700&fit=crop",
      icon: "✨",
      color: "#5c2abd"
    },
    {
      id: 3,
      name: "Bracelets",
      count: 28,
      image: "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?w=600&h=700&fit=crop",
      icon: "⭐",
      color: "#c68677"
    },
    {
      id: 4,
      name: "Sacs",
      count: 24,
      image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600&h=700&fit=crop",
      icon: "👜",
      color: "#5c2abd"
    },
    {
      id: 5,
      name: "Montres",
      count: 18,
      image: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=600&h=700&fit=crop",
      icon: "⌚",
      color: "#c68677"
    },
    {
      id: 6,
      name: "Accessoires cheveux",
      count: 36,
      image: "https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?w=600&h=700&fit=crop",
      icon: "🎀",
      color: "#5c2abd"
    }
  ];

  return (
    <section className="categories-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Catégories</h2>
          <p className="section-subtitle">Explorez notre collection par catégorie</p>
        </div>

        <div className="categories-grid">
          {categories.map((category) => (
            <div
              key={category.id}
              className="category-card"
              onMouseEnter={() => setHoveredCat(category.id)}
              onMouseLeave={() => setHoveredCat(null)}
            >
              <div className="category-image-container">
                <img 
                  src={category.image} 
                  alt={category.name} 
                  className="category-image"
                  style={{
                    transform: hoveredCat === category.id ? 'scale(1.1)' : 'scale(1)'
                  }}
                />
                <div className="category-overlay" style={{
                  background: `linear-gradient(135deg, ${category.color}CC, ${category.color}99)`
                }}>
                  <div className="category-content">
                    <span className="category-icon">{category.icon}</span>
                    <h3 className="category-name">{category.name}</h3>
                    <p className="category-count">{category.count} produits</p>
                    <button className="category-btn" style={{
                      borderColor: category.color,
                      color: category.color
                    }}>
                      Découvrir →
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;