import React, { useState } from 'react';

const products = [
  { name: 'Sách', price: 10000 },
  { name: 'Bút', price: 5000 },
  { name: 'Vở', price: 7000 },
];

function Cart() {
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart([product, ...cart]);
  };

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div style={{ marginTop: 32 }}>
      <h2>Bài 3: Giỏ hàng</h2>
      <div>
        <b>Sản phẩm</b>
        <div style={{ margin: '12px 0' }}>
          {products.map((p, idx) => (
            <div key={idx} style={{ marginBottom: 6 }}>
              {p.name} - {p.price.toLocaleString()}₫
              <button style={{ marginLeft: 8 }} onClick={() => addToCart(p)}>
                Thêm vào giỏ
              </button>
            </div>
          ))}
        </div>
      </div>
      <div style={{ marginTop: 32 }}>
        <b>Giỏ hàng</b>
        <ul>
          {cart.map((item, idx) => (
            <li key={idx}>
              {item.name} - {item.price.toLocaleString()}₫
            </li>
          ))}
        </ul>
        <div style={{ marginTop: 8 }}>
          <b>Tổng tiền: {total.toLocaleString()}₫</b>
        </div>
      </div>
    </div>
  );
}

export default Cart;
