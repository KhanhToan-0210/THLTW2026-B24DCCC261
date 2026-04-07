import React, { useState, useEffect } from 'react';
import { Tabs, Card, Typography } from 'antd';
import { Destination, Trip } from './Types';

import TabKhamPha from './components/TabKhamPha';
import TabLichTrinh from './components/TabLichTrinh';
import TabNganSach from './components/TabNganSach';
import TabQuanTri from './components/TabQuanTri';

const { TabPane } = Tabs;
const { Title } = Typography;

// Dữ liệu mẫu ban đầu để giao diện không bị trống
const defaultDestinations: Destination[] = [
  { id: '1', name: 'Vịnh Hạ Long', type: 'Biển', image: 'https://images.unsplash.com/photo-1528127269322-539801943592?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', rating: 4.8, description: 'Kỳ quan thiên nhiên thế giới với hàng ngàn hòn đảo kỳ vĩ.', duration: 5, costFood: 500000, costHotel: 1200000, costTransport: 300000 },
  { id: '2', name: 'Sapa', type: 'Núi', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSAiLSF4NNyAOWEsVML4q7ZexMM7RJxasideQ&s', rating: 4.6, description: 'Thị trấn trong sương, ruộng bậc thang tuyệt đẹp.', duration: 8, costFood: 400000, costHotel: 800000, costTransport: 500000 },
  { id: '3', name: 'Đà Nẵng', type: 'Thành phố', image: 'https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', rating: 4.9, description: 'Phố cổ yên bình rực rỡ đèn lồng về đêm.', duration: 4, costFood: 300000, costHotel: 600000, costTransport: 100000 },
];

const LapKeHoachDuLich: React.FC = () => {
  const [destinations, setDestinations] = useState<Destination[]>(defaultDestinations);
  const [currentTrip, setCurrentTrip] = useState<Trip>({ id: 'trip1', name: 'Chuyến đi mùa hè', budget: 5000000, items: [] });
  // Lưu lịch sử các chuyến đi để admin thống kê
  const [allTrips, setAllTrips] = useState<Trip[]>([]);

  useEffect(() => {
    const d = localStorage.getItem('dl_destinations');
    const t = localStorage.getItem('dl_currentTrip');
    const a = localStorage.getItem('dl_allTrips');
    if (d) setDestinations(JSON.parse(d));
    if (t) setCurrentTrip(JSON.parse(t));
    if (a) setAllTrips(JSON.parse(a));
  }, []);

  useEffect(() => {
    localStorage.setItem('dl_destinations', JSON.stringify(destinations));
    localStorage.setItem('dl_currentTrip', JSON.stringify(currentTrip));
    // Mỗi khi trip hiện tại thay đổi, ta cập nhật/lưu vào mảng allTrips để giả lập CSDL
    const updateAll = allTrips.filter(t => t.id !== currentTrip.id);
    updateAll.push(currentTrip);
    setAllTrips(updateAll);
    localStorage.setItem('dl_allTrips', JSON.stringify(updateAll));
  }, [destinations, currentTrip]);

  return (
    <div style={{ padding: 24, background: '#f5f7fa', minHeight: '80vh' }}>
      <div style={{ background: '#fff', padding: 20, borderRadius: 8, marginBottom: 20, boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
        <Title level={3} style={{ color: '#1890ff', margin: 0 }}>✈️ Ứng Dụng Lập Kế Hoạch Du Lịch</Title>
      </div>

      <Card bordered={false} style={{ borderRadius: 8 }}>
        <Tabs defaultActiveKey="1" size="large">
          <TabPane tab="🌍 Khám phá" key="1">
            <TabKhamPha destinations={destinations} />
          </TabPane>
          <TabPane tab="🗓️ Tạo lịch trình" key="2">
            <TabLichTrinh destinations={destinations} currentTrip={currentTrip} setCurrentTrip={setCurrentTrip} />
          </TabPane>
          <TabPane tab="💰 Ngân sách" key="3">
            <TabNganSach destinations={destinations} currentTrip={currentTrip} />
          </TabPane>
          <TabPane tab="⚙️ Quản trị (Admin)" key="4">
            <TabQuanTri destinations={destinations} setDestinations={setDestinations} trips={allTrips} />
          </TabPane>
        </Tabs>
      </Card>
    </div>
  );
};

export default LapKeHoachDuLich;