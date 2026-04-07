import React from 'react';
import { Row, Col, Card, Statistic, Alert } from 'antd';
import { Pie } from '@ant-design/charts';
import { Destination, Trip } from '../Types';

interface Props {
  destinations: Destination[];
  currentTrip: Trip;
}

const TabNganSach: React.FC<Props> = ({ destinations, currentTrip }) => {
  let sumFood = 0;
  let sumHotel = 0;
  let sumTransport = 0;

  currentTrip.items.forEach(item => {
    const dest = destinations.find(d => d.id === item.destinationId);
    if (dest) {
      sumFood += dest.costFood;
      sumHotel += dest.costHotel;
      sumTransport += dest.costTransport;
    }
  });

  const totalCost = sumFood + sumHotel + sumTransport;
  const overBudget = totalCost > currentTrip.budget;

  const data = [
    { type: 'Ăn uống', value: sumFood },
    { type: 'Lưu trú', value: sumHotel },
    { type: 'Di chuyển', value: sumTransport },
  ];

  const config = {
    appendPadding: 10,
    data,
    angleField: 'value',
    colorField: 'type',
    radius: 0.8,
    label: { type: 'outer', content: '{name} {percentage}' },
    interactions: [{ type: 'element-active' }],
  };

  return (
    <div>
      <Row gutter={[24, 24]} style={{ marginBottom: 24 }}>
        <Col xs={24} md={8}><Card><Statistic title="Ngân sách cho phép" value={currentTrip.budget} suffix="VNĐ" valueStyle={{ color: '#1890ff' }} /></Card></Col>
        <Col xs={24} md={8}><Card><Statistic title="Tổng chi phí ước tính" value={totalCost} suffix="VNĐ" valueStyle={{ color: overBudget ? '#cf1322' : '#52c41a' }} /></Card></Col>
        <Col xs={24} md={8}><Card><Statistic title="Số dư" value={currentTrip.budget - totalCost} suffix="VNĐ" /></Card></Col>
      </Row>

      {overBudget && (
        <Alert 
          message="Cảnh báo vượt ngân sách!" 
          description={`Lịch trình hiện tại đang vượt ngân sách ${(totalCost - currentTrip.budget).toLocaleString()} VNĐ. Vui lòng cân nhắc loại bỏ bớt điểm đến hoặc tăng ngân sách.`} 
          type="error" 
          showIcon 
          style={{ marginBottom: 24 }} 
        />
      )}

      <Card title="Biểu đồ Phân bổ chi phí">
        {totalCost > 0 ? <Pie {...config} height={350} /> : <div style={{ textAlign: 'center', padding: 50 }}>Chưa có dữ liệu lịch trình</div>}
      </Card>
    </div>
  );
};
export default TabNganSach;