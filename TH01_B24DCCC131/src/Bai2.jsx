import React, { useState } from 'react';

function ColorBox({ color }) {
  return (
    <div
      style={{
        width: 130,
        height: 130,
        background: color,
        border: '2px solid #222',
        marginTop: 16,
      }}
    />
  );
}

function ColorPicker() {
  const [color, setColor] = useState('red');
  return (
    <div>
      <h2>Bài 2: Color Picker</h2>
      <div>
        <button onClick={() => setColor('red')}>Đỏ</button>
        <button onClick={() => setColor('green')} style={{ marginLeft: 4 }}>Xanh</button>
        <button onClick={() => setColor('yellow')} style={{ marginLeft: 4 }}>Vàng</button>
      </div>
      <ColorBox color={color} />
    </div>
  );
}

export default ColorPicker;
