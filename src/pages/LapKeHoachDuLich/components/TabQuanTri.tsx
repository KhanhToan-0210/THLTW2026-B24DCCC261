import React, { useState } from 'react';
import { Table, Button, Modal, Form, Input, Select, InputNumber, Space, Popconfirm, message, Card, Row, Col } from 'antd';
import { Column } from '@ant-design/charts';
import { Destination, Trip } from '../Types';

const { Option } = Select;

interface Props {
  destinations: Destination[];
  setDestinations: (d: Destination[]) => void;
  trips: Trip[]; // Giả lập có nhiều trips trong DB để thống kê
}

const TabQuanTri: React.FC<Props> = ({ destinations, setDestinations, trips }) => {
  const [form] = Form.useForm();
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const handleSave = (values: Record<string, any>) => {
    if (editingId) {
      setDestinations(destinations.map(d => d.id === editingId ? { ...d, ...values } as Destination : d));
      message.success('Cập nhật thành công!');
    } else {
      setDestinations([{ id: Date.now().toString(), ...values } as Destination, ...destinations]);
      message.success('Thêm địa điểm thành công!');
    }
    setIsModalVisible(false);
    form.resetFields();
    setEditingId(null);
  };

  const handleDelete = (id: string) => {
    setDestinations(destinations.filter(d => d.id !== id));
  };

  // Thống kê địa điểm phổ biến
  const popularData: { name: string; count: number }[] = [];
  destinations.forEach(dest => {
    let count = 0;
    trips.forEach(trip => {
      count += trip.items.filter(i => i.destinationId === dest.id).length;
    });
    popularData.push({ name: dest.name, count });
  });

  const columnConfig = {
    data: popularData.sort((a, b) => b.count - a.count).slice(0, 5), // Lấy Top 5
    xField: 'name',
    yField: 'count',
    label: { position: 'middle' as const, style: { fill: '#FFFFFF', opacity: 0.6 } },
    color: '#1890ff',
  };

  return (
    <>
      <Row gutter={[24, 24]} style={{ marginBottom: 24 }}>
        <Col xs={24} lg={12}>
          <Card title="Quản lý Điểm đến" extra={<Button type="primary" onClick={() => { setEditingId(null); form.resetFields(); setIsModalVisible(true); }}>Thêm Điểm Đến</Button>}>
            <Table dataSource={destinations} rowKey="id" scroll={{ x: 800 }} columns={[
              { title: 'Ảnh', dataIndex: 'image', render: val => <img src={val} alt="img" style={{width: 50, height: 30, objectFit: 'cover'}} /> },
              { title: 'Tên địa điểm', dataIndex: 'name' },
              { title: 'Loại hình', dataIndex: 'type' },
              { title: 'Thời gian', dataIndex: 'duration', render: val => `${val}h` },
              { title: 'Thao tác', fixed: 'right' as const, render: (_, r) => (
                <Space>
                  <Button size="small" onClick={() => { setEditingId(r.id); form.setFieldsValue(r); setIsModalVisible(true); }}>Sửa</Button>
                  <Popconfirm title="Xóa?" onConfirm={() => handleDelete(r.id)}><Button size="small" danger>Xóa</Button></Popconfirm>
                </Space>
              )}
            ]} />
          </Card>
        </Col>
        
        <Col xs={24} lg={12}>
          <Card title="Top 5 Điểm đến được đưa vào lịch trình nhiều nhất">
            <Column {...columnConfig} height={300} />
          </Card>
        </Col>
      </Row>

      <Modal title={editingId ? "Sửa Điểm Đến" : "Thêm Điểm Đến"} visible={isModalVisible} onCancel={() => setIsModalVisible(false)} onOk={() => form.submit()} width={700}>
        <Form form={form} onFinish={handleSave} layout="vertical">
          <Row gutter={16}>
            <Col span={12}><Form.Item name="name" label="Tên điểm đến" rules={[{ required: true }]}><Input /></Form.Item></Col>
            <Col span={12}>
              <Form.Item name="type" label="Loại hình" rules={[{ required: true }]}>
                <Select><Option value="Biển">Biển</Option><Option value="Núi">Núi</Option><Option value="Thành phố">Thành phố</Option></Select>
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={16}>
            <Col span={18}><Form.Item name="image" label="Link ảnh (URL)" rules={[{ required: true }]}><Input /></Form.Item></Col>
            <Col span={6}><Form.Item name="rating" label="Đánh giá (1-5)" rules={[{ required: true }]}><InputNumber min={1} max={5} step={0.1} style={{width: '100%'}} /></Form.Item></Col>
          </Row>
          <Form.Item name="description" label="Mô tả"><Input.TextArea rows={2} /></Form.Item>
          
          <div style={{ background: '#f5f5f5', padding: 15, borderRadius: 5 }}>
            <h4>Ước tính Chi phí & Thời gian:</h4>
            <Row gutter={16}>
              <Col span={6}><Form.Item name="duration" label="TG tham quan (h)"><InputNumber style={{width: '100%'}} /></Form.Item></Col>
              <Col span={6}><Form.Item name="costFood" label="Ăn uống (đ)"><InputNumber style={{width: '100%'}} /></Form.Item></Col>
              <Col span={6}><Form.Item name="costHotel" label="Lưu trú (đ)"><InputNumber style={{width: '100%'}} /></Form.Item></Col>
              <Col span={6}><Form.Item name="costTransport" label="Di chuyển (đ)"><InputNumber style={{width: '100%'}} /></Form.Item></Col>
            </Row>
          </div>
        </Form>
      </Modal>
    </>
  );
};
export default TabQuanTri;