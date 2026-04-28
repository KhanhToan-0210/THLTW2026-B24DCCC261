import React, { useState } from 'react';
import { Table, Button, Modal, Form, Input, InputNumber, Space, Popconfirm, message, Tag, Card, Typography } from 'antd';
import { HealthMetric } from '../types';

const { Text } = Typography;

interface Props {
  metrics: HealthMetric[];
  setMetrics: (m: HealthMetric[]) => void;
}

const TabChiSoSucKhoe: React.FC<Props> = ({ metrics, setMetrics }) => {
  const [form] = Form.useForm();
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const calculateBMI = (weight: number, heightCm: number) => {
    if (!heightCm || !weight) return 0;
    const heightM = heightCm / 100;
    return Number((weight / (heightM * heightM)).toFixed(1));
  };

  const getBMITag = (bmi: number) => {
    if (bmi === 0) return <Tag>N/A</Tag>;
    if (bmi < 18.5) return <Tag color="blue">Thiếu cân ({bmi})</Tag>;
    if (bmi <= 24.9) return <Tag color="green">Bình thường ({bmi})</Tag>;
    if (bmi <= 29.9) return <Tag color="gold">Thừa cân ({bmi})</Tag>;
    return <Tag color="red">Béo phì ({bmi})</Tag>;
  };

  const handleSave = (values: Omit<HealthMetric, 'id'>) => {
    if (editingId) {
      setMetrics(metrics.map(m => m.id === editingId ? { ...m, ...values } : m));
      message.success('Cập nhật chỉ số thành công!');
    } else {
      setMetrics([{ id: Date.now().toString(), ...values }, ...metrics]);
      message.success('Thêm chỉ số thành công!');
    }
    setIsModalVisible(false);
    form.resetFields();
    setEditingId(null);
  };

  return (
    <Card bordered={false}>
      <Space style={{ marginBottom: 16, width: '100%', justifyContent: 'space-between' }}>
        <Text>Công thức tính BMI: BMI = Cân nặng (kg) / (Chiều cao (m))²</Text>
        <Button type="primary" onClick={() => { setEditingId(null); form.resetFields(); setIsModalVisible(true); }}>+ Ghi Nhận Chỉ Số</Button>
      </Space>

      <Table dataSource={metrics} rowKey="id" columns={[
        { title: 'Ngày', dataIndex: 'date', sorter: (a, b) => a.date.localeCompare(b.date) },
        { title: 'Cân nặng (kg)', dataIndex: 'weight' },
        { title: 'Chiều cao (cm)', dataIndex: 'height' },
        { title: 'Nhịp tim nghỉ (bpm)', dataIndex: 'restingHeartRate' },
        { title: 'Giờ ngủ', dataIndex: 'sleepHours', render: val => `${val}h` },
        { title: 'Chỉ số BMI', render: (_, r) => getBMITag(calculateBMI(r.weight, r.height)) },
        { title: 'Thao tác', render: (_, r) => (
          <Space>
            <Button size="small" onClick={() => { setEditingId(r.id); form.setFieldsValue(r); setIsModalVisible(true); }}>Sửa</Button>
            <Popconfirm title="Xóa bản ghi này?" onConfirm={() => {
              setMetrics(metrics.filter(m => m.id !== r.id));
              message.success('Đã xóa!');
            }}><Button size="small" danger>Xóa</Button></Popconfirm>
          </Space>
        )}
      ]} />

      <Modal title={editingId ? "Sửa Chỉ Số" : "Ghi Nhận Chỉ Số"} visible={isModalVisible} onCancel={() => setIsModalVisible(false)} onOk={() => form.submit()}>
        <Form form={form} onFinish={handleSave} layout="vertical">
          <Form.Item name="date" label="Ngày ghi nhận" rules={[{ required: true }]}><Input type="date" style={{ padding: '4px 11px', border: '1px solid #d9d9d9', borderRadius: 2, width: '100%' }} /></Form.Item>
          <Space>
            <Form.Item name="weight" label="Cân nặng (kg)" rules={[{ required: true }]}><InputNumber min={1} /></Form.Item>
            <Form.Item name="height" label="Chiều cao (cm)" rules={[{ required: true }]}><InputNumber min={1} /></Form.Item>
          </Space>
          <Space>
            <Form.Item name="restingHeartRate" label="Nhịp tim (bpm)"><InputNumber min={30} max={200} /></Form.Item>
            <Form.Item name="sleepHours" label="Giờ ngủ (h)"><InputNumber min={0} max={24} step={0.5} /></Form.Item>
          </Space>
        </Form>
      </Modal>
    </Card>
  );
};
export default TabChiSoSucKhoe;