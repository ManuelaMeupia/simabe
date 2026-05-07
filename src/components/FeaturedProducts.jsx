// components/FeaturedProducts.js
import React, { useState } from 'react';
import '../style/FeaturedProducts.css';

const FeaturedProducts = () => {
  const [hoveredProduct, setHoveredProduct] = useState(null);

  const products = [
    {
      id: 1,
      name: "Boucles d'oreilles en or",
      price: "89€",
      oldPrice: "129€",
      image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=400&h=500&fit=crop",
      category: "Boucles",
      isNew: true
    },
    {
      id: 2,
      name: "Collier en perles fines",
      price: "149€",
      oldPrice: null,
      image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400&h=500&fit=crop",
      category: "Colliers",
      isNew: false
    },
    {
      id: 3,
      name: "Bracelet en argent",
      price: "59€",
      oldPrice: "89€",
      image: "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?w=400&h=500&fit=crop",
      category: "Bracelets",
      isNew: true
    },
    {
      id: 4,
      name: "Sac à main élégant",
      price: "199€",
      oldPrice: null,
      image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400&h=500&fit=crop",
      category: "Sacs",
      isNew: false
    }
  ];

  return (
    <section className="featured-products">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Nos Produits Vedettes</h2>
          <p className="section-subtitle">Découvrez nos articles les plus populaires</p>
        </div>

        <div className="products-grid">
          {products.map((product) => (
            <div 
              key={product.id}
              className="product-card"
              onMouseEnter={() => setHoveredProduct(product.id)}
              onMouseLeave={() => setHoveredProduct(null)}
            >
              <div className="product-image-container">
                <img src={product.image} alt={product.name} className="product-image" />
                {product.isNew && <span className="product-badge">Nouveau</span>}
                {product.oldPrice && (
                  <span className="product-sale">-{Math.round((1 - product.price.replace('€', '') / product.oldPrice.replace('€', '')) * 100)}%</span>
                )}
                <div className={`product-overlay ${hoveredProduct === product.id ? 'show' : ''}`}>
                  <button className="quick-view-btn">Aperçu rapide</button>
                  <button className="add-to-cart-btn">Ajouter au panier</button>
                </div>
              </div>
              <div className="product-info">
                <span className="product-category">{product.category}</span>
                <h3 className="product-name">{product.name}</h3>
                <div className="product-price">
                  <span className="current-price">{product.price}</span>
                  {product.oldPrice && (
                    <span className="old-price">{product.oldPrice}</span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="view-all-container">
          <button className="view-all-btn">Voir toute la collection →</button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;