// components/Hero.js
import React, { useState, useEffect, useCallback } from 'react';
import '../style/Hero.css';

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  // 5 images de démonstration (remplacez par vos images)
  const slides = [
    {
      id: 1,
      image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=1600&h=900&fit=crop",
      title: "Collection Automne 2024",
      subtitle: "Découvrez nos nouveaux arrivages",
      cta: "Shop Now"
    },
    {
      id: 2,
      image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=1600&h=900&fit=crop",
      title: "Bijoux Fins",
      subtitle: "L'élégance à portée de main",
      cta: "Découvrir"
    },
    {
      id: 3,
      image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=1600&h=900&fit=crop",
      title: "Sacs Iconiques",
      subtitle: "Le style qui vous ressemble",
      cta: "Voir la collection"
    },
    {
      id: 4,
      image: "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?w=1600&h=900&fit=crop",
      title: "Accessoires de Luxe",
      subtitle: "Pour toutes les occasions",
      cta: "Explorer"
    },
    {
      id: 5,
      image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=1600&h=900&fit=crop",
      title: "Pièces Uniques",
      subtitle: "Faites-vous plaisir",
      cta: "Acheter"
    }
  ];

  // Définir nextSlide avec useCallback pour éviter les re-créations
  const nextSlide = useCallback(() => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrentSlide((prev) => (prev + 1) % slides.length);
    setTimeout(() => setIsTransitioning(false), 500);
  }, [isTransitioning, slides.length]);

  const prevSlide = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
    setTimeout(() => setIsTransitioning(false), 500);
  };

  const goToSlide = (index) => {
    if (isTransitioning || index === currentSlide) return;
    setIsTransitioning(true);
    setCurrentSlide(index);
    setTimeout(() => setIsTransitioning(false), 500);
  };

  // Changement automatique des slides
  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 5000); // Change toutes les 5 secondes

    return () => clearInterval(interval);
  }, [nextSlide]); // Maintenant nextSlide est inclus dans les dépendances

  return (
    <section className="hero">
      {/* Images carrousel */}
      <div className="hero-carousel">
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className={`hero-slide ${index === currentSlide ? 'active' : ''}`}
            style={{ backgroundImage: `url(${slide.image})` }}
          >
            <div className="hero-overlay"></div>
          </div>
        ))}
      </div>

      {/* Contenu texte */}
      <div className="hero-content">
        <div className="hero-text-container">
          <h1 className="hero-title">{slides[currentSlide].title}</h1>
          <p className="hero-subtitle">{slides[currentSlide].subtitle}</p>
          <button className="hero-cta">{slides[currentSlide].cta}</button>
        </div>
      </div>

      {/* Boutons navigation */}
      <button className="hero-prev" onClick={prevSlide}>
        ‹
      </button>
      <button className="hero-next" onClick={nextSlide}>
        ›
      </button>

      {/* Indicateurs */}
      <div className="hero-dots">
        {slides.map((_, index) => (
          <button
            key={index}
            className={`hero-dot ${index === currentSlide ? 'active' : ''}`}
            onClick={() => goToSlide(index)}
          />
        ))}
      </div>
    </section>
  );
};

export default Hero;