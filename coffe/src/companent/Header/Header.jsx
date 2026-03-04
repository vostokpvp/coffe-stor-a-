import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useCart } from '../Coffe/CartContext';
import './Header.css';

const Header = () => {
  const { i18n, t } = useTranslation();
  const { totalQuantity } = useCart();

  // Функция для смены языка
  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
  };

  return (
    <header className="header">
      <div className="container header-content">
        <Link to="/">
          <img src="/img/Logo.svg" alt="Coffee Delivery" />
        </Link>

        <div className="header-actions">
          {/* КНОПКИ ПЕРЕВОДА */}
          <div className="language-container">
            <button
              className={`lang-btn ${i18n.language === 'ru' ? 'active' : ''}`}
              onClick={() => changeLanguage('ru')}
            >
              RU
            </button>
            <span className="lang-separator">|</span>
            <button
              className={`lang-btn ${i18n.language === 'en' ? 'active' : ''}`}
              onClick={() => changeLanguage('en')}
            >
              EN
            </button>
          </div>

          <div className="location-tag">
            <img src="/img/Vector.svg" alt="" />
            <span>Porto Alegre, RS</span>
          </div>

          <Link to="/checkout" className="cart-button">
            <img src="/img/Vector1.svg" alt="Корзина" />
            {totalQuantity > 0 && (
              <span className="cart-badge">{totalQuantity}</span>
            )}
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;