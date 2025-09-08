import React, { useState } from 'react';

function Ttsv({ ten, tuoi, lop }) {
  const [showDetail, setShowDetail] = useState(true);

  return (
    <div style={{ border: '1px solid #585757ff', padding: '10px', marginBottom: '10px' }}>
      <h3>BÙI VĂN THẮNG</h3>
      <button onClick={() => setShowDetail(!showDetail)}>
        {showDetail ? 'Ẩn chi tiết' : 'Xem chi tiết'}
      </button>
      {showDetail && (
        
        <div style={{ marginTop: '8px' }}>
          <p>Tuổi: 20</p>
          <p>Lớp: CC02</p>
        </div>
      )}
    </div>
  );
}

export default Ttsv;

