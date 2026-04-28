import React, { useState } from 'react';
import { Row, Col, Card, Button, Modal, Form, Input, Select, InputNumber, Space, Popconfirm, message, Typography, Tag } from 'antd';
import { Exercise, MuscleGroup, Difficulty } from '../types';

const { Option } = Select;
const { Text, Paragraph, Title } = Typography;

interface Props {
  exercises: Exercise[];
  setExercises: (e: Exercise[]) => void;
}

const TabThuVienBaiTap: React.FC<Props> = ({ exercises, setExercises }) => {
  const [form] = Form.useForm();
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [viewingDetail, setViewingDetail] = useState<Exercise | null>(null);

  const [searchKey, setSearchKey] = useState('');
  const [filterMuscle, setFilterMuscle] = useState<string>('All');
  const [filterDiff, setFilterDiff] = useState<string>('All');

  const handleSave = (values: Omit<Exercise, 'id'>) => {
    if (editingId) {
      setExercises(exercises.map(e => e.id === editingId ? { ...e, ...values } : e));
      message.success('Cập nhật thành công!');
    } else {
      setExercises([{ id: Date.now().toString(), ...values }, ...exercises]);
      message.success('Thêm bài tập thành công!');
    }
    setIsModalVisible(false);
    form.resetFields();
    setEditingId(null);
  };

  const filteredExercises = exercises.filter(e => {
    const matchSearch = e.name.toLowerCase().includes(searchKey.toLowerCase());
    const matchMuscle = filterMuscle === 'All' || e.muscleGroup === filterMuscle;
    const matchDiff = filterDiff === 'All' || e.difficulty === filterDiff;
    return matchSearch && matchMuscle && matchDiff;
  });

  return (
    <div>
      <Space wrap style={{ marginBottom: 24, width: '100%', justifyContent: 'space-between' }}>
        <Space wrap>
          <Input.Search placeholder="Tìm bài tập..." onSearch={setSearchKey} allowClear style={{ width: 200 }} />
          <Select defaultValue="All" style={{ width: 150 }} onChange={setFilterMuscle}>
            <Option value="All">Tất cả Nhóm cơ</Option>
            <Option value="Chest">Chest</Option><Option value="Back">Back</Option><Option value="Legs">Legs</Option>
            <Option value="Shoulders">Shoulders</Option><Option value="Arms">Arms</Option><Option value="Core">Core</Option><Option value="Full Body">Full Body</Option>
          </Select>
          <Select defaultValue="All" style={{ width: 150 }} onChange={setFilterDiff}>
            <Option value="All">Mọi độ khó</Option>
            <Option value="Dễ">Dễ</Option><Option value="Trung bình">Trung bình</Option><Option value="Khó">Khó</Option>
          </Select>
        </Space>
        <Button type="primary" onClick={() => { setEditingId(null); form.resetFields(); setIsModalVisible(true); }}>+ Thêm Bài Tập</Button>
      </Space>

      <Row gutter={[16, 16]}>
        {filteredExercises.map(e => (
          <Col xs={24} md={12} lg={8} key={e.id}>
            <Card 
              hoverable 
              onClick={() => setViewingDetail(e)}
              title={e.name}
              extra={<Tag color={e.difficulty === 'Dễ' ? 'green' : e.difficulty === 'Khó' ? 'red' : 'gold'}>{e.difficulty}</Tag>}
            >
              <Paragraph ellipsis={{ rows: 2 }} type="secondary">{e.description}</Paragraph>
              <Space style={{ width: '100%', justifyContent: 'space-between' }}>
                <Text strong>Nhóm cơ: <span style={{ color: '#1890ff' }}>{e.muscleGroup}</span></Text>
                <Text type="danger">{e.caloriesPerHour} kcal/h</Text>
              </Space>
              
              <div style={{ marginTop: 16, display: 'flex', justifyContent: 'flex-end', gap: 8 }} onClick={ev => ev.stopPropagation()}>
                <Button size="small" onClick={() => { setEditingId(e.id); form.setFieldsValue(e); setIsModalVisible(true); }}>Sửa</Button>
                <Popconfirm title="Xóa bài tập này?" onConfirm={() => { setExercises(exercises.filter(ex => ex.id !== e.id)); message.success('Đã xóa!'); }}>
                  <Button size="small" danger>Xóa</Button>
                </Popconfirm>
              </div>
            </Card>
          </Col>
        ))}
      </Row>

      <Modal title={editingId ? "Sửa Bài Tập" : "Thêm Bài Tập"} visible={isModalVisible} onCancel={() => setIsModalVisible(false)} onOk={() => form.submit()}>
        <Form form={form} onFinish={handleSave} layout="vertical" initialValues={{ difficulty: 'Trung bình', muscleGroup: 'Full Body' }}>
          <Form.Item name="name" label="Tên bài tập" rules={[{ required: true }]}><Input /></Form.Item>
          <Space>
            <Form.Item name="muscleGroup" label="Nhóm cơ chính">
              <Select><Option value="Chest">Chest</Option><Option value="Back">Back</Option><Option value="Legs">Legs</Option><Option value="Shoulders">Shoulders</Option><Option value="Arms">Arms</Option><Option value="Core">Core</Option><Option value="Full Body">Full Body</Option></Select>
            </Form.Item>
            <Form.Item name="difficulty" label="Độ khó">
              <Select><Option value="Dễ">Dễ</Option><Option value="Trung bình">Trung bình</Option><Option value="Khó">Khó</Option></Select>
            </Form.Item>
            <Form.Item name="caloriesPerHour" label="Calo đốt / giờ" rules={[{ required: true }]}><InputNumber min={0} /></Form.Item>
          </Space>
          <Form.Item name="description" label="Hướng dẫn chi tiết"><Input.TextArea rows={4} /></Form.Item>
        </Form>
      </Modal>

      <Modal title={viewingDetail?.name} visible={!!viewingDetail} footer={null} onCancel={() => setViewingDetail(null)}>
        {viewingDetail && (
          <div>
            <Space style={{ marginBottom: 16 }}>
              <Tag color="blue">{viewingDetail.muscleGroup}</Tag>
              <Tag color={viewingDetail.difficulty === 'Dễ' ? 'green' : viewingDetail.difficulty === 'Khó' ? 'red' : 'gold'}>{viewingDetail.difficulty}</Tag>
              <Text type="danger">{viewingDetail.caloriesPerHour} kcal/h</Text>
            </Space>
            <Title level={5}>Hướng dẫn thực hiện:</Title>
            <Paragraph style={{ whiteSpace: 'pre-wrap' }}>{viewingDetail.description}</Paragraph>
          </div>
        )}
      </Modal>
    </div>
  );
};
export default TabThuVienBaiTap;