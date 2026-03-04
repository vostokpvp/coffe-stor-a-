import React from 'react';
import './Success.css';

const Success = () => {
  return (
    <div className="container success-container">
      <div className="success-header">
        <h1>Уху! Заказ подтвержден</h1>
        <p>Теперь просто подождите, скоро кофе приедет к вам</p>
      </div>

      <div className="success-content">
        <div className="order-info-card">
          <div className="info-item">
            <div className="icon loc">📍</div>
            <p>Доставка по адресу <strong>ул. Пушкина, 10</strong><br/>Ташкент, Узбекистан</p>
          </div>
          <div className="info-item">
            <div className="icon time">⏰</div>
            <p>Прогноз доставки<br/><strong>20 мин - 30 мин</strong></p>
          </div>
          <div className="info-item">
            <div className="icon pay">💵</div>
            <p>Оплата при доставке<br/><strong>Кредитная карта</strong></p>
          </div>
        </div>

        <div className="success-image">
          {/* Проверь имя файла в папке img, должно быть Illustration.svg или похожее */}
          <img src="/img/Illustration.svg" alt="Courier on scooter" />
        </div>
      </div>
    </div>
  );
};

export default Success;