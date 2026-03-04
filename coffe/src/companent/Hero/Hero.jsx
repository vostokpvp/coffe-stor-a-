import React from 'react';
import { useTranslation } from 'react-i18next';
import './Hero.css';

const Hero = () => {
  const { t } = useTranslation();

  return (
    <div className="hero">
      <div className="hero-container">
        
        <div className="hero-content">
          <h1>{t('hero.title1')}</h1>
          <p className="subtitle1">{t('hero.subtitle')}</p>

          <div className="benefits-grid">
            <div className="benefit-item">
              <img src="/img/Icon.svg" alt="" className="icon-orange" />
              <span>{t('hero.secure1')}</span>
            </div>
            <div className="benefit-item">
              <img src="/img/Icon1.svg" alt="" className="icon-gray" />
              <span>{t('hero.package')}</span>
            </div>
            <div className="benefit-item">
              <img src="/img/Icon2.svg" alt="" className="icon-yellow" />
              <span>{t('hero.delivery1')}</span>
            </div>
            <div className="benefit-item">
              <img src="/img/Icon3.svg" alt="" className="icon-purple" />
              <span>{t('hero.fresh')}</span>
            </div>
          </div>
        </div>

        <div className="hero-image">
          {/* Твой PNG файл из папки public/img/ */}
          <img src="/img/Imagem.png" alt="Coffee Cup" />
        </div>

      </div>
    </div>
  );
};

export default Hero;