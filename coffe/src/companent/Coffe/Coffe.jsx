import React from 'react';
import { useTranslation } from 'react-i18next';
import CoffeeCard from './CoffeeCard';
import './Coffe.css';

const coffees = [
  { id: 'expresso_trad', price: 9.90, tags: ['traditional'], img: '/img/Image10.png' },
  { id: 'expresso_amer', price: 9.90, tags: ['traditional'], img: '/img/Image2.png' },
  { id: 'expresso_crem', price: 9.90, tags: ['traditional'], img: '/img/Image3.png' },
  { id: 'expresso_gel', price: 9.90, tags: ['traditional', 'cold'], img: '/img/Image4.png' },
  { id: 'cafe_com_leite', price: 9.90, tags: ['traditional', 'milk'], img: '/img/Image5.png' },
  { id: 'latte', price: 9.90, tags: ['traditional', 'milk'], img: '/img/Image6.png' },
  { id: 'capuccino', price: 9.90, tags: ['traditional', 'milk'], img: '/img/Image7.png' },
  { id: 'macchiato', price: 9.90, tags: ['traditional', 'milk'], img: '/img/Image8.png' },
  { id: 'mocaccino', price: 9.90, tags: ['traditional', 'milk'], img: '/img/Image9.png' },
  { id: 'hawaiian', price: 9.90, tags: ['special'], img: '/img/Image2.png' },
  
];


const Coffe = () => {
  const { t } = useTranslation();

  return (
    <section className="catalog">
      <div className="container">
        <h2 className="catalog-title">{t('catalog.title')}</h2>
        <div className="coffee-grid">
          {coffees.map((coffee) => (
            <CoffeeCard key={coffee.id} coffee={coffee} />
          ))}
            </div>
        </div>
    </section>
  );
};

export default Coffe;