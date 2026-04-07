import React, { useState } from 'react';
import { Row, Col, Card, Select, InputNumber, Space, Rate, Typography, Tag } from 'antd';
import { Destination } from '../Types';

const { Option } = Select;
const { Meta } = Card;
const { Text } = Typography;

interface Props {
  destinations: Destination[];
}

const TabKhamPha: React.FC<Props> = ({ destinations }) => {
  const [filterType, setFilterType] = useState<string>('All');
  const [maxPrice, setMaxPrice] = useState<number | null>(null);
  const [sortBy, setSortBy] = useState<string>('rating'); // 'rating' | 'price'

  // Lọc và Sắp xếp dữ liệu
  let displayData = [...destinations];

  if (filterType !== 'All') {
    displayData = displayData.filter(d => d.type === filterType);
  }
  if (maxPrice) {
    displayData = displayData.filter(d => (d.costFood + d.costHotel + d.costTransport) <= maxPrice);
  }

  displayData.sort((a, b) => {
    if (sortBy === 'rating') return b.rating - a.rating;
    const priceA = a.costFood + a.costHotel + a.costTransport;
    const priceB = b.costFood + b.costHotel + b.costTransport;
    return priceA - priceB;
  });

  return (
    <div style={{ padding: '10px 0' }}>
      <Card style={{ marginBottom: 20, background: '#fafafa' }}>
        <Space wrap>
          <Select defaultValue="All" style={{ width: 150 }} onChange={setFilterType}>
            <Option value="All">Tất cả địa hình</Option>
            <Option value="Biển">Biển</Option>
            <Option value="Núi">Núi</Option>
            <Option value="Thành phố">Thành phố</Option>
          </Select>
          <InputNumber placeholder="Mức giá tối đa (VNĐ)" style={{ width: 200 }} onChange={val => setMaxPrice(val ? Number(val) : null)} />
          <Select defaultValue="rating" style={{ width: 150 }} onChange={setSortBy}>
            <Option value="rating">Đánh giá cao nhất</Option>
            <Option value="price">Giá thấp nhất</Option>
          </Select>
        </Space>
      </Card>

      <Row gutter={[16, 16]}>
        {displayData.map(dest => {
          const totalPrice = dest.costFood + dest.costHotel + dest.costTransport;
          return (
            // Responsive Grid: Mobile chiếm 24 cột (100%), Tablet 12 (50%), Desktop 8 (33%), Màn to 6 (25%)
            <Col xs={24} sm={12} md={8} lg={6} key={dest.id}>
              <Card
                hoverable
                cover={<img alt={dest.name} src={dest.image} style={{ height: 200, objectFit: 'cover' }} />}
              >
                <Meta 
                  title={<Space>{dest.name} <Tag color={dest.type === 'Biển' ? 'blue' : dest.type === 'Núi' ? 'green' : 'orange'}>{dest.type}</Tag></Space>} 
                  description={<Text type="secondary" ellipsis>{dest.description}</Text>} 
                />
                <div style={{ marginTop: 16 }}>
                  <Rate disabled defaultValue={dest.rating} allowHalf style={{ fontSize: 14 }} />
                  <div style={{ marginTop: 8, fontWeight: 'bold', color: '#cf1322' }}>
                    Chi phí ước tính: {totalPrice.toLocaleString()} đ
                  </div>
                </div>
              </Card>
            </Col>
          );
        })}
      </Row>
    </div>
  );
};
export default TabKhamPha;