import React, { useState } from 'react';

const DoanSo = () => {
  const [soNgauNhien, setSoNgauNhien] = useState(Math.floor(Math.random() * 100) + 1);
  const [soDuDoan, setSoDuDoan] = useState('');
  const [thongBao, setThongBao] = useState('Hệ thống đã chọn một số từ 1 đến 100. Chúc may mắn!');
  const [luotConLai, setLuotConLai] = useState(10);
  const [ketThuc, setKetThuc] = useState(false);

  const xuLyDoan = () => {
    if (ketThuc || soDuDoan === '') return;
    const so = parseInt(soDuDoan, 10);
    if (isNaN(so)) {
      setThongBao('Vui lòng chỉ nhập số!');
      return;
    }

    const luotMoi = luotConLai - 1;
    setLuotConLai(luotMoi);

    if (so === soNgauNhien) {
      setThongBao(`🎉 Chúc mừng! Bạn đã đoán đúng số ${soNgauNhien}!`);
      setKetThuc(true);
    } else if (luotMoi === 0) {
      setThongBao(`❌ Bạn đã hết lượt! Số đúng là ${soNgauNhien}.`);
      setKetThuc(true);
    } else if (so < soNgauNhien) {
      setThongBao(`📉 Bạn đoán quá thấp! Còn ${luotMoi} lượt.`);
    } else {
      setThongBao(`📈 Bạn đoán quá cao! Còn ${luotMoi} lượt.`);
    }
    setSoDuDoan('');
  };

  const choiLai = () => {
    setSoNgauNhien(Math.floor(Math.random() * 100) + 1);
    setSoDuDoan('');
    setThongBao('Hệ thống đã chọn một số từ 1 đến 100. Chúc may mắn!');
    setLuotConLai(10);
    setKetThuc(false);
  };

  return (
    <div style={{ background: '#fff', padding: '24px', minHeight: '80vh', textAlign: 'center' }}>
      <h2>Trò chơi Đoán Số</h2>
      <p style={{ fontSize: '18px', fontWeight: 'bold', color: '#d32f2f' }}>{thongBao}</p>
      
      <div style={{ marginTop: '20px' }}>
        <input 
          type="number" 
          value={soDuDoan}
          onChange={(e) => setSoDuDoan(e.target.value)}
          disabled={ketThuc}
          placeholder="Nhập số từ 1-100"
          style={{ padding: '8px', width: '200px', marginRight: '10px', borderRadius: '4px', border: '1px solid #ccc' }}
        />
        <button 
          onClick={xuLyDoan} 
          disabled={ketThuc}
          style={{ padding: '8px 20px', cursor: 'pointer', backgroundColor: '#1890ff', color: 'white', border: 'none', borderRadius: '4px' }}
        >
          Đoán
        </button>
      </div>

      {ketThuc && (
        <button 
          onClick={choiLai}
          style={{ marginTop: '20px', padding: '8px 20px', cursor: 'pointer', backgroundColor: '#52c41a', color: 'white', border: 'none', borderRadius: '4px' }}
        >
          Chơi lại
        </button>
      )}
    </div>
  );
};

export default DoanSo;