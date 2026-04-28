import React, { useState } from 'react';
import { Table, Button, Modal, Form, Input, Select, InputNumber, Space, Popconfirm, message, Tag, Card } from 'antd';
import { WorkoutLog, ExerciseType, Status } from '../types';

const { Option } = Select;

interface Props {
  workouts: WorkoutLog[];
  setWorkouts: (w: WorkoutLog[]) => void;
}

const TabNhatKyTapLuyen: React.FC<Props> = ({ workouts, setWorkouts }) => {
  const [form] = Form.useForm();
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const [searchKey, setSearchKey] = useState('');
  const [filterType, setFilterType] = useState<string>('All');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  const handleSave = (values: Omit<WorkoutLog, 'id'>) => {
    if (editingId) {
      setWorkouts(workouts.map(w => w.id === editingId ? { ...w, ...values } : w));
      message.success('Cập nhật buổi tập thành công!');
    } else {
      setWorkouts([{ id: Date.now().toString(), ...values }, ...workouts]);
      message.success('Thêm buổi tập thành công!');
    }
    setIsModalVisible(false);
    form.resetFields();
    setEditingId(null);
  };

  const handleDelete = (id: string) => {
    setWorkouts(workouts.filter(w => w.id !== id));
    message.success('Đã xóa buổi tập!');
  };

  const filteredWorkouts = workouts.filter(w => {
    const matchSearch = w.notes.toLowerCase().includes(searchKey.toLowerCase());
    const matchType = filterType === 'All' || w.type === filterType;
    const matchDate = (!startDate || w.date >= startDate) && (!endDate || w.date <= endDate);
    return matchSearch && matchType && matchDate;
  });

  return (
    <Card bordered={false}>
      <Space wrap style={{ marginBottom: 16, justifyContent: 'space-between', width: '100%' }}>
        <Space wrap>
          <Input.Search placeholder="Tìm trong ghi chú..." onSearch={setSearchKey} allowClear style={{ width: 200 }} />
          <Select defaultValue="All" style={{ width: 120 }} onChange={setFilterType}>
            <Option value="All">Tất cả loại</Option>
            <Option value="Cardio">Cardio</Option><Option value="Strength">Strength</Option>
            <Option value="Yoga">Yoga</Option><Option value="HIIT">HIIT</Option>
            <Option value="Other">Other</Option>
          </Select>
          <Space>
            <Input type="date" onChange={e => setStartDate(e.target.value)} />
            <span>đến</span>
            <Input type="date" onChange={e => setEndDate(e.target.value)} />
          </Space>
        </Space>
        <Button type="primary" onClick={() => { setEditingId(null); form.resetFields(); setIsModalVisible(true); }}>+ Thêm Buổi Tập</Button>
      </Space>

      <Table dataSource={filteredWorkouts} rowKey="id" scroll={{ x: 800 }} columns={[
        { title: 'Ngày', dataIndex: 'date', sorter: (a, b) => a.date.localeCompare(b.date) },
        { title: 'Loại bài tập', dataIndex: 'type', render: val => <strong>{val}</strong> },
        { title: 'Thời lượng', dataIndex: 'duration', render: val => `${val} phút` },
        { title: 'Calo đốt', dataIndex: 'calories', render: val => <span style={{ color: '#cf1322' }}>{val} kcal</span> },
        { title: 'Ghi chú', dataIndex: 'notes' },
        { title: 'Trạng thái', dataIndex: 'status', render: val => <Tag color={val === 'Hoàn thành' ? 'success' : 'error'}>{val}</Tag> },
        { title: 'Thao tác', fixed: 'right' as const, render: (_, r) => (
          <Space>
            <Button size="small" onClick={() => { setEditingId(r.id); form.setFieldsValue(r); setIsModalVisible(true); }}>Sửa</Button>
            <Popconfirm title="Xóa buổi tập này?" onConfirm={() => handleDelete(r.id)}><Button size="small" danger>Xóa</Button></Popconfirm>
          </Space>
        )}
      ]} />

      <Modal title={editingId ? "Sửa Buổi Tập" : "Thêm Buổi Tập Mới"} visible={isModalVisible} onCancel={() => setIsModalVisible(false)} onOk={() => form.submit()}>
        <Form form={form} onFinish={handleSave} layout="vertical" initialValues={{ status: 'Hoàn thành', type: 'Cardio' }}>
          <Form.Item name="date" label="Ngày tập" rules={[{ required: true }]}><Input type="date" style={{ padding: '4px 11px', border: '1px solid #d9d9d9', borderRadius: 2, width: '100%' }} /></Form.Item>
          <Form.Item name="type" label="Loại bài tập" rules={[{ required: true }]}>
            <Select>
              <Option value="Cardio">Cardio</Option><Option value="Strength">Strength</Option>
              <Option value="Yoga">Yoga</Option><Option value="HIIT">HIIT</Option><Option value="Other">Other</Option>
            </Select>
          </Form.Item>
          <Space>
            <Form.Item name="duration" label="Thời lượng (phút)" rules={[{ required: true }]}><InputNumber min={1} /></Form.Item>
            <Form.Item name="calories" label="Calo đốt (kcal)" rules={[{ required: true }]}><InputNumber min={0} /></Form.Item>
          </Space>
          <Form.Item name="status" label="Trạng thái" rules={[{ required: true }]}>
            <Select><Option value="Hoàn thành">Hoàn thành</Option><Option value="Bỏ lỡ">Bỏ lỡ</Option></Select>
          </Form.Item>
          <Form.Item name="notes" label="Ghi chú"><Input.TextArea rows={2} /></Form.Item>
        </Form>
      </Modal>
    </Card>
  );
};
export default TabNhatKyTapLuyen;