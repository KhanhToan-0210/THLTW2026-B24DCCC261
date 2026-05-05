import React, { useEffect } from 'react';
import { Modal, Form, Input, Select, Row, Col, message } from 'antd';
import { Task, TaskStatus, TaskPriority } from '../types';

const { Option } = Select;

interface Props {
  visible: boolean;
  onCancel: () => void;
  onSave: (task: Omit<Task, 'id'>) => void;
  editingTask: Task | null;
}

const TaskFormModal: React.FC<Props> = ({ visible, onCancel, onSave, editingTask }) => {
  const [form] = Form.useForm();

  useEffect(() => {
    if (visible) {
      if (editingTask) {
        form.setFieldsValue(editingTask);
      } else {
        form.resetFields();
        form.setFieldsValue({ status: 'Cần làm', priority: 'Trung bình', tags: [] });
      }
    }
  }, [visible, editingTask, form]);

  const handleFinish = (values: Omit<Task, 'id'>) => {
    onSave(values);
    form.resetFields();
  };

  return (
    <Modal title={editingTask ? "Sửa Công Việc" : "Thêm Công Việc"} visible={visible} onCancel={onCancel} onOk={() => form.submit()} width={600} okText="Lưu lại" cancelText="Hủy">
      <Form form={form} onFinish={handleFinish} layout="vertical">
        <Form.Item name="title" label="Tên công việc" rules={[{ required: true, message: 'Vui lòng nhập tên!' }]}><Input /></Form.Item>
        <Form.Item name="description" label="Mô tả chi tiết"><Input.TextArea rows={3} /></Form.Item>
        
        <Row gutter={16}>
          <Col span={8}><Form.Item name="deadline" label="Hạn chót (Deadline)" rules={[{ required: true }]}><Input type="date" style={{ width: '100%', padding: '4px 11px', border: '1px solid #d9d9d9', borderRadius: 2 }} /></Form.Item></Col>
          <Col span={8}>
            <Form.Item name="priority" label="Mức độ ưu tiên">
              <Select><Option value="Cao">Cao</Option><Option value="Trung bình">Trung bình</Option><Option value="Thấp">Thấp</Option></Select>
            </Form.Item>
          </Col>
          <Col span={8}>
            <Form.Item name="status" label="Trạng thái">
              <Select><Option value="Cần làm">Cần làm</Option><Option value="Đang làm">Đang làm</Option><Option value="Hoàn thành">Hoàn thành</Option></Select>
            </Form.Item>
          </Col>
        </Row>
        
        <Form.Item name="tags" label="Thẻ (Tags)">
          <Select mode="tags" placeholder="Nhập tag và ấn Enter..."></Select>
        </Form.Item>
      </Form>
    </Modal>
  );
};
export default TaskFormModal;