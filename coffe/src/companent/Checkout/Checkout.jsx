import React, { useState, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { useCart } from '../../companent/Coffe/CartContext'; 
import emailjs from '@emailjs/browser'; 
import './Checkout.css';

const Checkout = () => {
  const { t } = useTranslation();
  // Добавляем clearCart, чтобы корзина пустела после заказа
  const { cartItems, removeFromCart, updateQuantity, clearCart } = useCart();

  const [address, setAddress] = useState({
    cep: '', street: '', number: '', complement: '', district: '', city: '', uf: ''
  });

  // --- Твои конфиги (ИСПРАВЛЕНО) ---
  const TELEGRAM_BOT_TOKEN = '8148252521:AAEbX0F6Tni9y5nUZkqA3pfJFY54cbM7LCw';
  const TELEGRAM_CHAT_ID = '6711509493';
  
  const EMAILJS_SERVICE_ID = 'service_82w6z3m'; 
  const EMAILJS_TEMPLATE_ID = 'template_nv77djm'; 
  const EMAILJS_PUBLIC_KEY = 'eC0Ad4WDIvLvdIj8M'; // Пробел в конце удален!

  const { totalItemsPrice, deliveryPrice, totalPrice } = useMemo(() => {
    const itemsTotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
    const delivery = itemsTotal > 0 ? 3.50 : 0;
    return {
      totalItemsPrice: itemsTotal,
      deliveryPrice: delivery,
      totalPrice: itemsTotal + delivery
    };
  }, [cartItems]);

  const handleConfirmOrder = async () => {
    if (cartItems.length === 0) return alert("Ваша корзина пуста!");
    if (!address.street || !address.number) return alert("Пожалуйста, заполните адрес!");

    const itemsList = cartItems
      .map(item => `${t(`catalog.items.${item.id}`)} (x${item.quantity})`)
      .join(', ');

    const fullAddress = `${address.street}, ${address.number}, ${address.district}, ${address.city} - ${address.uf}`;

    const tgMessage = `📦 НОВЫЙ ЗАКАЗ\nАдрес: ${fullAddress}\nТовары: ${itemsList}\nИТОГО: R$ ${totalPrice.toFixed(2)}`;
    
    try {
      // 1. Отправка в Telegram
      await fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ chat_id: TELEGRAM_CHAT_ID, text: tgMessage }),
      });

      // 2. Отправка на EMAIL (EmailJS)
      const emailParams = {
        message: itemsList,      // для {{message}} в шаблоне
        total: totalPrice.toFixed(2), // для {{total}}
        address: fullAddress     // для {{address}}
      };

      await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, emailParams, EMAILJS_PUBLIC_KEY);

      alert('Заказ успешно отправлен в Telegram и на почту! 🚀');
      
      // Очищаем корзину после успешной отправки
      if (clearCart) clearCart();
      
    } catch (err) {
      console.error("Order Error:", err);
      alert('Ошибка при отправке заказа.');
    }
  };

  // Автозаполнение CEP (ViaCEP)
  const handleCepBlur = async (e) => {
    const cep = e.target.value.replace(/\D/g, '');
    if (cep.length === 8) {
      try {
        const res = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
        const data = await res.json();
        if (!data.erro) {
          setAddress(prev => ({ 
            ...prev, 
            street: data.logradouro, 
            district: data.bairro, 
            city: data.localidade, 
            uf: data.uf 
          }));
        } else {
          alert("CEP не найден!");
        }
      } catch (err) { console.error("CEP error", err); }
    }
  };

  return (
    <div className="checkout-container container">
      <div className="complete-order-section">
        <h3 className="section-title">{t('checkout.title')}</h3>
        <div className="address-form-box">
          <div className="box-header">
            <span className="icon-orange">📍</span>
            <div>
              <p>{t('checkout.address_title')}</p>
              <span>{t('checkout.address_subtitle')}</span>
            </div>
          </div>
          <form className="address-inputs">
            {/* Поле CEP с обработчиком handleCepBlur для автозаполнения */}
            <input 
              name="cep" 
              placeholder="CEP" 
              className="input-cep" 
              onBlur={handleCepBlur} 
              onChange={(e) => setAddress({...address, cep: e.target.value})} 
              value={address.cep} 
            />
            <input 
              name="street" 
              placeholder={t('checkout.inputs.street')} 
              className="input-full" 
              value={address.street} 
              onChange={(e) => setAddress({...address, street: e.target.value})} 
            />
            <div className="input-row">
              <input 
                name="number" 
                placeholder={t('checkout.inputs.number')} 
                value={address.number} 
                onChange={(e) => setAddress({...address, number: e.target.value})} 
              />
              <div className="input-wrapper">
                <input 
                  name="complement" 
                  placeholder={t('checkout.inputs.complement')} 
                  className="input-full" 
                  value={address.complement} 
                  onChange={(e) => setAddress({...address, complement: e.target.value})} 
                />
                <i className="optional-tag">{t('checkout.inputs.optional')}</i>
              </div>
            </div>
            <div className="input-row">
              <input 
                name="district" 
                placeholder={t('checkout.inputs.district')} 
                value={address.district} 
                onChange={(e) => setAddress({...address, district: e.target.value})} 
              />
              {/* Поля города и штата только для чтения, заполняются автоматически */}
              <input name="city" placeholder={t('checkout.inputs.city')} className="input-city" value={address.city} readOnly />
              <input name="uf" placeholder="UF" className="input-uf" value={address.uf} readOnly />
            </div>
          </form>
        </div>
      </div>

      <div className="selected-coffees-section">
        <h3 className="section-title">{t('checkout.cart_title')}</h3>
        <div className="cart-summary-box">
          <div className="selected-coffees-list">
            {cartItems.map((item) => (
              <div key={item.id} className="selected-coffee-item">
                <div className="item-info">
                  <img src={item.img} alt="" className="item-img-small" />
                  <div className="item-details">
                    <p>{t(`catalog.items.${item.id}`)}</p>
                    <div className="item-actions">
                      <div className="counter-small">
                        <button type="button" onClick={() => updateQuantity(item.id, item.quantity - 1)}>−</button>
                        <span>{item.quantity}</span>
                        <button type="button" onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                      </div>
                      <button type="button" className="remove-btn" onClick={() => removeFromCart(item.id)}>
                        <span className="purple-trash">🗑</span> {t('checkout.remove_button')}
                      </button>
                    </div>
                  </div>
                </div>
                <strong className="item-price">R$ {(item.price * item.quantity).toFixed(2)}</strong>
              </div>
            ))}
          </div>
          <div className="totals">
            <div><span>{t('checkout.summary.total_items')}</span><span>R$ {totalItemsPrice.toFixed(2)}</span></div>
            <div><span>{t('checkout.summary.delivery')}</span><span>R$ {deliveryPrice.toFixed(2)}</span></div>
            <div className="final-total">
              <strong>{t('checkout.summary.total')}</strong>
              <strong>R$ {totalPrice.toFixed(2)}</strong>
            </div>
          </div>
          <button className="confirm-order-btn" type="button" onClick={handleConfirmOrder}>
            {t('checkout.confirm_button')}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Checkout;