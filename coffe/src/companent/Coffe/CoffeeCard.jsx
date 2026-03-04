import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useCart } from './CartContext'; // Если сделал контекст

const CoffeeCard = ({ coffee }) => {
  const { t } = useTranslation();
  const { addToCart } = useCart(); // подключаем корзину
  const [quantity, setQuantity] = useState(1);

  const handleIncrease = () => setQuantity(q => q + 1);
  const handleDecrease = () => {
    if (quantity > 1) setQuantity(q => q - 1);
  };

  const handleAdd = () => {
    addToCart({ ...coffee, quantity, name: t(`catalog.items.${coffee.id}`) });
  };

  return (
    <div className="coffee-card">
      <img src={coffee.img} alt="" className="coffee-img" />
      <div className="tags">
        {coffee.tags.map(tag => (
          <span key={tag} className="tag">{t(`catalog.categories.${tag}`)}</span>
        ))}
      </div>
      <h3>{t(`catalog.items.${coffee.id}`)}</h3>
      <p className="description">{t(`catalog.items.${coffee.id}_desc`)}</p>

      <div className="card-footer">
        <div className="price">
          <span>R$</span>
          <strong>{coffee.price.toFixed(2).replace('.', ',')}</strong>
        </div>
        <div className="actions">
          <div className="counter">
            <button onClick={handleDecrease}>-</button>
            <span>{quantity}</span>
            <button onClick={handleIncrease}>+</button>
          </div>
          <button className="cart-btn" onClick={handleAdd}>
            <img src="/img/Vector1.svg" alt="buy" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default CoffeeCard;