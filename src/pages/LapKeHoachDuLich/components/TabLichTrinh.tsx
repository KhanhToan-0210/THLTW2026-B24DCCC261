import React, { useState } from 'react';
import { Row, Col, Card, Form, Input, Select, InputNumber, Button, Table, message, Space, Popconfirm, Tag} from 'antd';
import { Destination, Trip, ItineraryItem } from '../Types';

const { Option } = Select;

interface Props {
  destinations: Destination[];
  currentTrip: Trip;
  setCurrentTrip: (t: Trip) => void;
}

interface FormValues {
  destinationId: string;
  day: number;
}

const TabLichTrinh: React.FC<Props> = ({ destinations, currentTrip, setCurrentTrip }) => {
  const [formAdd] = Form.useForm();
  const [formTrip] = Form.useForm();

  const handleUpdateTripInfo = (values: { name: string; budget: number }) => {
    setCurrentTrip({ ...currentTrip, name: values.name, budget: values.budget });
    message.success('Cập nhật thông tin chuyến đi thành công!');
  };

  const handleAddItem = (values: FormValues) => {
    const newItem: ItineraryItem = {
      id: Date.now().toString(),
      destinationId: values.destinationId,
      day: values.day
    };
    setCurrentTrip({ ...currentTrip, items: [...currentTrip.items, newItem] });
    formAdd.resetFields(['destinationId']);
    message.success('Đã thêm vào lịch trình!');
  };

  const handleDeleteItem = (id: string) => {
    setCurrentTrip({ ...currentTrip, items: currentTrip.items.filter(i => i.id !== id) });
  };

  // Tính toán thời gian và ngân sách
  let totalTime = 0;
  let estimatedCost = 0;
  currentTrip.items.forEach(item => {
    const dest = destinations.find(d => d.id === item.destinationId);
    if (dest) {
      totalTime += dest.duration;
      estimatedCost += (dest.costFood + dest.costHotel + dest.costTransport);
    }
  });

  return (
    <Row gutter={[24, 24]}>
      <Col xs={24} md={8}>
        <Card title="Chuyến đi của bạn" bordered style={{ marginBottom: 24 }}>
          <Form form={formTrip} layout="vertical" onFinish={handleUpdateTripInfo} initialValues={{ name: currentTrip.name, budget: currentTrip.budget }}>
            <Form.Item name="name" label="Tên chuyến đi"><Input /></Form.Item>
            <Form.Item name="budget" label="Ngân sách dự kiến (VNĐ)"><InputNumber style={{ width: '100%' }} /></Form.Item>
            <Button type="primary" htmlType="submit" block>Lưu thông tin</Button>
          </Form>
        </Card>

        <Card title="Thêm điểm đến" bordered>
          <Form form={formAdd} layout="vertical" onFinish={handleAddItem} initialValues={{ day: 1 }}>
            <Form.Item name="destinationId" label="Chọn địa điểm" rules={[{ required: true }]}>
              <Select showSearch optionFilterProp="children">
                {destinations.map(d => <Option key={d.id} value={d.id}>{d.name}</Option>)}
              </Select>
            </Form.Item>
            <Form.Item name="day" label="Đi vào ngày thứ mấy?" rules={[{ required: true }]}>
              <InputNumber min={1} style={{ width: '100%' }} />
            </Form.Item>
            <Button type="dashed" htmlType="submit" block>+ Thêm vào lịch trình</Button>
          </Form>
        </Card>
      </Col>

      <Col xs={24} md={16}>
        <Card 
          title="Chi tiết lịch trình" 
          extra={<strong>Tổng thời gian: <span style={{color: '#1890ff'}}>{totalTime} giờ</span> | Ước tính: <span style={{color: '#cf1322'}}>{estimatedCost.toLocaleString()} đ</span></strong>}
        >
          <Table 
            dataSource={currentTrip.items} 
            rowKey="id"
            pagination={false}
            columns={[
              { title: 'Ngày', dataIndex: 'day', sorter: (a, b) => a.day - b.day, defaultSortOrder: 'ascend', render: val => <Tag color="blue">Ngày {val}</Tag> },
              { title: 'Điểm đến', render: (_, r) => <strong>{destinations.find(d => d.id === r.destinationId)?.name}</strong> },
              { title: 'Thời gian tham quan', render: (_, r) => `${destinations.find(d => d.id === r.destinationId)?.duration} giờ` },
              { title: 'Thao tác', render: (_, r) => (
                <Popconfirm title="Xóa khỏi lịch trình?" onConfirm={() => handleDeleteItem(r.id)}>
                  <Button danger type="link">Xóa</Button>
                </Popconfirm>
              )}
            ]}
          />
        </Card>
      </Col>
    </Row>
  );
};
export default TabLichTrinh;