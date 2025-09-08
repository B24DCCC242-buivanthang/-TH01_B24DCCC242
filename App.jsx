import React from 'react';
import Demso from './components/Demso';
import Dsviec from './components/Dsviec';
import Doimau from './components/Doimau';
import Ttsv from './components/Ttsv';
import Dongho from './components/Dongho';

function App() {
  return (
    <div style={{ margin: '20px' }}>
      <section>
        <h3>Bài 1: Đếm số</h3>
        <Demso />
      </section>

      <section>
        <h3>Bài 2: Nhập công việc</h3>
        <Dsviec />
      </section>

      <section>
        <h3>Bài 3: Đổi màu</h3>
        <Doimau />
      </section>

      <section>
        <h3>Bài 4: Thông tin sinh viên</h3>
        <Ttsv />
      </section>

<section>
        <h3>Bài 5: Đồng hồ</h3>
        <Dongho />
      </section>

    </div>
  );
}

export default App;
