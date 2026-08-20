import React, { useState } from 'react';

interface Coffee {
  id: number;
  name: string;
  price: string;
  desc: string;
}

const COFFEES: Coffee[] = [
  { id: 1, name: 'Espresso', price: '70 ₺', desc: 'Yoğun ve zengin aroma.' },
  { id: 2, name: 'Latte', price: '95 ₺', desc: 'Yumuşak içimli, bol sütlü.' },
  { id: 3, name: 'Iced Americano', price: '85 ₺', desc: 'Ferahlatıcı soğuk espresso.' },
  { id: 4, name: 'Cappuccino', price: '95 ₺', desc: 'Yoğun süt köpüğü ile.' },
];

export default function App() {
  const [cart, setCart] = useState<Coffee[]>([]);

  const addToCart = (coffee: Coffee) => {
    setCart([...cart, coffee]);
  };

  return (
    <div style={{ fontFamily: 'sans-serif', padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
      <header style={{ borderBottom: '2px solid #6f4e37', paddingBottom: '10px', marginBottom: '20px' }}>
        <h1 style={{ color: '#6f4e37', margin: 0 }}>☕ Bean & Brew Coffee</h1>
        <p style={{ margin: '5px 0 0 0', color: '#666' }}>En taze çekirdeklerden fincanınıza.</p>
      </header>

      <main style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '20px' }}>
        <section>
          <h2>Menü</h2>
          <div style={{ display: 'grid', gap: '15px' }}>
            {COFFEES.map((item) => (
              <div key={item.id} style={{ border: '1px solid #ddd', borderRadius: '8px', padding: '15px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <h3 style={{ margin: '0 0 5px 0' }}>{item.name}</h3>
                  <p style={{ margin: '0 0 5px 0', color: '#666', fontSize: '14px' }}>{item.desc}</p>
                  <strong>{item.price}</strong>
                </div>
                <button 
                  onClick={() => addToCart(item)}
                  style={{ backgroundColor: '#6f4e37', color: 'white', border: 'none', padding: '8px 12px', borderRadius: '5px', cursor: 'pointer' }}
                >
                  Sepete Ekle
                </button>
              </div>
            ))}
          </div>
        </section>

        <aside style={{ background: '#f9f9f9', padding: '15px', borderRadius: '8px', height: 'fit-content' }}>
          <h2>Sepetim ({cart.length})</h2>
          {cart.length === 0 ? (
            <p style={{ color: '#888' }}>Sepetiniz henüz boş.</p>
          ) : (
            <ul style={{ paddingLeft: '20px' }}>
              {cart.map((item, index) => (
                <li key={index} style={{ marginBottom: '8px' }}>
                  {item.name} - {item.price}
                </li>
              ))}
            </ul>
          )}
        </aside>
      </main>
    </div>
  );
}