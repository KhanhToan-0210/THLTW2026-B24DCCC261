import React, { useEffect } from 'react';
import { Modal, Form, Input, Select, InputNumber, Row, Col, message } from 'antd';
import { Course, Instructor } from '../types';

const { Option } = Select;

interface Props {
  visible: boolean;
  onCancel: () => void;
  onSave: (courseData: Omit<Course, 'id'>) => void;
  editingCourse: Course | null;
  instructors: Instructor[];
  courses: Course[];
}

const CourseFormModal: React.FC<Props> = ({ visible, onCancel, onSave, editingCourse, instructors, courses }) => {
  const [form] = Form.useForm();

  useEffect(() => {
    if (visible) {
      if (editingCourse) {
        form.setFieldsValue(editingCourse);
      } else {
        form.resetFields();
        form.setFieldsValue({ studentCount: 0, status: 'Đang mở' });
      }
    }
  }, [visible, editingCourse, form]);

  const handleFinish = (values: Omit<Course, 'id'>) => {
    onSave(values);
  };

  return (
    <Modal 
      title={editingCourse ? "Chỉnh sửa Khóa học" : "Thêm Khóa học mới"} 
      visible={visible} 
      onCancel={onCancel} 
      onOk={() => form.submit()} 
      width={700}
      okText="Lưu lại"
      cancelText="Hủy bỏ"
    >
      <Form form={form} onFinish={handleFinish} layout="vertical">
        <Row gutter={16}>
          <Col span={16}>
            <Form.Item 
              name="name" 
              label="Tên khóa học" 
              rules={[
                { required: true, message: 'Vui lòng nhập tên khóa học!' },
                { max: 100, message: 'Tên khóa học không được vượt quá 100 ký tự!' },
                () => ({
                  validator(_, value) {
                    if (!value) return Promise.resolve();
                    const isDuplicate = courses.some(c => c.name.toLowerCase() === value.trim().toLowerCase() && c.id !== editingCourse?.id);
                    if (isDuplicate) {
                      return Promise.reject(new Error('Tên khóa học này đã tồn tại trong hệ thống!'));
                    }
                    return Promise.resolve();
                  },
                }),
              ]}
            >
              <Input placeholder="Nhập tên khóa học..." />
            </Form.Item>
          </Col>
          <Col span={8}>
            <Form.Item name="instructorId" label="Giảng viên" rules={[{ required: true, message: 'Chọn giảng viên!' }]}>
              <Select placeholder="Chọn GV">
                {instructors.map(i => <Option key={i.id} value={i.id}>{i.name}</Option>)}
              </Select>
            </Form.Item>
          </Col>
        </Row>

        <Row gutter={16}>
          <Col span={8}>
            <Form.Item name="studentCount" label="Số lượng học viên" rules={[{ required: true, message: 'Nhập SL!' }]}>
              <InputNumber min={0} style={{ width: '100%' }} />
            </Form.Item>
          </Col>
          <Col span={8}>
            <Form.Item name="status" label="Trạng thái" rules={[{ required: true }]}>
              <Select>
                <Option value="Đang mở">Đang mở</Option>
                <Option value="Tạm dừng">Tạm dừng</Option>
                <Option value="Đã kết thúc">Đã kết thúc</Option>
              </Select>
            </Form.Item>
          </Col>
        </Row>

        <Form.Item name="description" label="Mô tả khóa học (Hỗ trợ mã HTML)">
          <Input.TextArea rows={4} placeholder="Ví dụ: <b>Khóa học lập trình ReactJS</b> từ cơ bản đến nâng cao..." />
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default CourseFormModal;