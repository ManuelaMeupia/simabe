// components/Footer.js
import React from 'react';
import { 
  FaFacebook, 
  FaTiktok, 
  FaWhatsapp,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaCreditCard,
  FaMobileAlt,
  FaMoneyBillWave,
  FaPaperPlane,
  FaChevronRight,
  FaUser,
  FaBox,
  FaTruck,
  FaSyncAlt,
  FaQuestionCircle,
  FaFileAlt
} from 'react-icons/fa';
import '../style/Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      name: "Facebook",
      icon: FaFacebook,
      url: "https://facebook.com/simabefashionstore"
    },
    {
      name: "TikTok",
      icon: FaTiktok,
      url: "https://tiktok.com/@simabefashionstore"
    },
    {
      name: "WhatsApp",
      icon: FaWhatsapp,
      url: "https://wa.me/237693830605"
    }
  ];

  const quickLinks = [
    { name: "Accueil", url: "#", icon: FaChevronRight },
    { name: "Boucles d'oreilles", url: "#", icon: FaChevronRight },
    { name: "Colliers", url: "#", icon: FaChevronRight },
    { name: "Bracelets", url: "#", icon: FaChevronRight },
    { name: "Sacs", url: "#", icon: FaChevronRight },
    { name: "Montres", url: "#", icon: FaChevronRight }
  ];

  const customerLinks = [
    { name: "Mon compte", url: "#", icon: FaUser },
    { name: "Suivi de commande", url: "#", icon: FaBox },
    { name: "Livraison", url: "#", icon: FaTruck },
    { name: "Retours", url: "#", icon: FaSyncAlt },
    { name: "FAQ", url: "#", icon: FaQuestionCircle },
    { name: "Conditions générales", url: "#", icon: FaFileAlt }
  ];

  return (
    <footer className="footer">
      <div className="footer-container">
        {/* À propos / Brand */}
        <div className="footer-section">
          <h3 className="footer-logo">SIMABE</h3>
          <p className="footer-description">
            SIMABE Fashion Store - Votre destination premium pour les accessoires 
            de mode élégants et de qualité. Découvrez notre collection unique de 
            bijoux, sacs et accessoires pour femmes.
          </p>
          <div className="footer-social">
            {socialLinks.map((social) => {
              const Icon = social.icon;
              return (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-link"
                  aria-label={social.name}
                >
                  <Icon size={20} />
                </a>
              );
            })}
          </div>
        </div>

        {/* Liens rapides */}
        <div className="footer-section">
          <h4 className="footer-title">Nos produits</h4>
          <ul className="footer-links">
            {quickLinks.map((link) => {
              const Icon = link.icon;
              return (
                <li key={link.name}>
                  <a href={link.url}>
                    <Icon size={12} className="link-icon" />
                    {link.name}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Service client */}
        <div className="footer-section">
          <h4 className="footer-title">Service client</h4>
          <ul className="footer-links">
            {customerLinks.map((link) => {
              const Icon = link.icon;
              return (
                <li key={link.name}>
                  <a href={link.url}>
                    <Icon size={12} className="link-icon" />
                    {link.name}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Contact */}
        <div className="footer-section">
          <h4 className="footer-title">Contact</h4>
          <div className="footer-contact">
            <div className="contact-item">
              <FaEnvelope size={16} className="contact-icon" />
              <a href="mailto:simabefashionstore@gmail.com">simabefashionstore@gmail.com</a>
            </div>
            <div className="contact-item">
              <FaPhone size={16} className="contact-icon" />
              <a href="tel:+237693830605">+237 6 93 83 06 05</a>
            </div>
            <div className="contact-item">
              <FaWhatsapp size={16} className="contact-icon" />
              <span>WhatsApp & Appels</span>
            </div>
            <div className="contact-item">
              <FaMapMarkerAlt size={16} className="contact-icon" />
              <span>Omnisport, Yaoundé - Cameroun</span>
            </div>
          </div>
        </div>
      </div>

      {/* Newsletter */}
      <div className="footer-newsletter">
        <div className="newsletter-container">
          <h4 className="newsletter-title">Newsletter</h4>
          <p className="newsletter-text">
            Recevez nos offres exclusives et nouveautés
          </p>
          <form className="newsletter-form-footer" onSubmit={(e) => e.preventDefault()}>
            <input 
              type="email" 
              placeholder="Votre adresse email" 
              className="newsletter-input-footer"
              required
            />
            <button type="submit" className="newsletter-button-footer">
              S'abonner
              <FaPaperPlane size={14} />
            </button>
          </form>
        </div>
      </div>

      {/* Copyright */}
      <div className="footer-bottom">
        <div className="footer-bottom-container">
          <p className="copyright">
            © {currentYear} SIMABE Fashion Store. Tous droits réservés.
          </p>
          <div className="payment-methods">
            <FaCreditCard size={20} />
            <FaMobileAlt size={20} />
            <FaMoneyBillWave size={20} />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;