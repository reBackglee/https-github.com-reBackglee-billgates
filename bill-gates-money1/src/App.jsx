import { useState } from 'react';
import { productsData } from './products';
import './index.css';

// Para formatı için yardımcı fonksiyon
const formatMoney = (money) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(money);
};

function App() {
  const initialMoney = 100000000000; // 100 Milyar Dolar
  
  // State: Ürünleri ve her birinin sepetedeki adedini (count) tutuyoruz
  const [basket, setBasket] = useState(
    productsData.map((product) => ({ ...product, count: 0 }))
  );

  // Toplam harcanan parayı hesapla
  const totalSpent = basket.reduce((acc, item) => acc + (item.price * item.count), 0);
  
  // Kalan bakiyeyi hesapla
  const balance = initialMoney - totalSpent;

  // Satın Alma Fonksiyonu
  const buyItem = (id) => {
    const product = basket.find(item => item.id === id);
    if (balance >= product.price) {
      setBasket(basket.map(item => 
        item.id === id ? { ...item, count: item.count + 1 } : item
      ));
    }
  };

  // Satış Yapma Fonksiyonu
  const sellItem = (id) => {
    const product = basket.find(item => item.id === id);
    if (product.count > 0) {
      setBasket(basket.map(item => 
        item.id === id ? { ...item, count: item.count - 1 } : item
      ));
    }
  };

  return (
    <div className="app-container">
      {/* HEADER BÖLÜMÜ */}
      <header className="header">
        <img src="https://neal.fun/spend/billgates.jpg" alt="Bill Gates" className="gates-img"/>
        <h1>Spend Bill Gates' Money</h1>
      </header>
      
      {/* BAKİYE GÖSTERGESİ (Sticky) */}
      <div className="balance-bar">
        {formatMoney(balance)}
      </div>

      {/* ÜRÜN LİSTESİ */}
      <div className="product-grid">
        {basket.map((item) => (
          <div key={item.id} className="product-card">
            <img src={item.image} alt={item.name} />
            <h3>{item.name}</h3>
            <p className="price">${item.price.toLocaleString()}</p>
            
            <div className="controls">
              <button 
                className="btn-sell" 
                disabled={item.count === 0} 
                onClick={() => sellItem(item.id)}
              >
                Sell
              </button>
              
              <span className="count">{item.count}</span>
              
              <button 
                className="btn-buy" 
                disabled={balance < item.price} 
                onClick={() => buyItem(item.id)}
              >
                Buy
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* FİŞ / RECEIPT BÖLÜMÜ */}
      {totalSpent > 0 && (
        <div className="receipt-container">
          <h2>Your Receipt</h2>
          <div className="receipt">
            {basket.map((item) => (
              item.count > 0 && (
                <div key={item.id} className="receipt-item">
                  <span>{item.name} x {item.count}</span>
                  <span>${(item.price * item.count).toLocaleString()}</span>
                </div>
              )
            ))}
            <hr />
            <div className="receipt-total">
              <span>TOTAL</span>
              <span>${totalSpent.toLocaleString()}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;