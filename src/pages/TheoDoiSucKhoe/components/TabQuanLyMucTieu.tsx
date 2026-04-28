import React, { useState } from 'react';
import { Row, Col, Card, Button, Form, Input, Select, InputNumber, Space, Popconfirm, message, Progress, Drawer, Segmented, Typography } from 'antd';
import { Goal, GoalType, GoalStatus } from '../types';

const { Option } = Select;
const { Text } = Typography;

interface Props {
  goals: Goal[];
  setGoals: (g: Goal[]) => void;
}

const TabQuanLyMucTieu: React.FC<Props> = ({ goals, setGoals }) => {
  const [form] = Form.useForm();
  const [isDrawerVisible, setIsDrawerVisible] = useState(false);
  const [filterStatus, setFilterStatus] = useState<string>('Tất cả');

  const handleSave = (values: Omit<Goal, 'id' | 'currentValue'>) => {
    setGoals([{ id: Date.now().toString(), currentValue: 0, ...values }, ...goals]);
    message.success('Thêm mục tiêu mới thành công!');
    setIsDrawerVisible(false);
    form.resetFields();
  };

  const handleDelete = (id: string) => {
    setGoals(goals.filter(g => g.id !== id));
    message.success('Đã xóa mục tiêu!');
  };

  const updateCurrentValue = (id: string, newVal: number) => {
    setGoals(goals.map(g => {
      if (g.id === id) {
        const updated = { ...g, currentValue: newVal };
        // Tự động chuyển trạng thái nếu đạt mục tiêu
        if (newVal >= g.targetValue && g.status === 'Đang thực hiện') updated.status = 'Đã đạt';
        return updated;
      }
      return g;
    }));
  };

  const filteredGoals = goals.filter(g => filterStatus === 'Tất cả' || g.status === filterStatus);

  return (
    <div>
      <Space style={{ marginBottom: 24, width: '100%', justifyContent: 'space-between' }}>
        <Segmented 
          options={['Tất cả', 'Đang thực hiện', 'Đã đạt', 'Đã hủy']} 
          value={filterStatus} 
          onChange={(val) => setFilterStatus(String(val))} 
        />
        <Button type="primary" onClick={() => setIsDrawerVisible(true)}>+ Thêm Mục Tiêu</Button>
      </Space>

      <Row gutter={[16, 16]}>
        {filteredGoals.map(g => {
          const percent = Math.min(Math.round((g.currentValue / g.targetValue) * 100), 100);
          return (
            <Col xs={24} md={12} lg={8} key={g.id}>
              <Card 
                title={g.name} 
                extra={<Popconfirm title="Xóa?" onConfirm={() => handleDelete(g.id)}><Button type="text" danger>Xóa</Button></Popconfirm>}
              >
                <Text type="secondary">Loại: {g.type}</Text><br />
                <Text type="secondary">Deadline: {g.deadline}</Text>
                
                <div style={{ marginTop: 16 }}>
                  <Progress percent={percent} status={g.status === 'Đã đạt' ? 'success' : g.status === 'Đã hủy' ? 'exception' : 'active'} />
                </div>
                
                <div style={{ marginTop: 16, display: 'flex', alignItems: 'center', gap: 8 }}>
                  <Text>Hiện tại:</Text>
                  <InputNumber 
                    min={0} 
                    value={g.currentValue} 
                    onChange={val => updateCurrentValue(g.id, Number(val))} 
                    style={{ width: 80 }} 
                  />
                  <Text> / {g.targetValue}</Text>
                </div>
              </Card>
            </Col>
          );
        })}
        {filteredGoals.length === 0 && <Col span={24}><Text type="secondary">Không có mục tiêu nào.</Text></Col>}
      </Row>

      <Drawer title="Thêm Mục Tiêu Mới" width={400} onClose={() => setIsDrawerVisible(false)} visible={isDrawerVisible} bodyStyle={{ paddingBottom: 80 }}>
        <Form form={form} layout="vertical" onFinish={handleSave} initialValues={{ status: 'Đang thực hiện', type: 'Giảm cân' }}>
          <Form.Item name="name" label="Tên mục tiêu" rules={[{ required: true }]}><Input /></Form.Item>
          <Form.Item name="type" label="Phân loại">
            <Select>
              <Option value="Giảm cân">Giảm cân</Option><Option value="Tăng cơ">Tăng cơ</Option>
              <Option value="Cải thiện sức bền">Cải thiện sức bền</Option><Option value="Khác">Khác</Option>
            </Select>
          </Form.Item>
          <Form.Item name="targetValue" label="Con số mục tiêu cần đạt" rules={[{ required: true }]}><InputNumber min={1} style={{ width: '100%' }} /></Form.Item>
          <Form.Item name="deadline" label="Hạn chót (Deadline)" rules={[{ required: true }]}><Input type="date" style={{ padding: '4px 11px', border: '1px solid #d9d9d9', borderRadius: 2, width: '100%' }} /></Form.Item>
          <Form.Item name="status" label="Trạng thái"><Select><Option value="Đang thực hiện">Đang thực hiện</Option></Select></Form.Item>
          <Button type="primary" htmlType="submit" block>Lưu Mục Tiêu</Button>
        </Form>
      </Drawer>
    </div>
  );
};
export default TabQuanLyMucTieu;