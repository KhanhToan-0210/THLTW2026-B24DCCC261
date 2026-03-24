import React, { useState } from 'react';
import { Table, Button, Modal, Form, Input, Select, Tag, message } from 'antd';
import { FieldConfig } from '../types';

const { Option } = Select;

interface Props {
  fields: FieldConfig[];
  setFields: (fields: FieldConfig[]) => void;
}

const TabCauHinh: React.FC<Props> = ({ fields, setFields }) => {
  const [formField] = Form.useForm();
  const [isFieldModalVisible, setIsFieldModalVisible] = useState(false);

  const handleAddField = (values: Record<string, any>) => {
    setFields([...fields, { id: Date.now().toString(), name: values.name, type: values.type as any }]);
    formField.resetFields();
    setIsFieldModalVisible(false);
    message.success('Đã thêm trường thông tin mới!');
  };

  const handleDeleteField = (id: string) => {
    setFields(fields.filter(f => f.id !== id));
    message.success('Đã xóa cấu hình!');
  };

  return (
    <>
      <Button type="primary" onClick={() => setIsFieldModalVisible(true)} style={{ marginBottom: 16 }}>Thêm Trường Thông Tin</Button>
      <Table dataSource={fields} rowKey="id" columns={[
        { title: 'Tên trường dữ liệu', dataIndex: 'name' },
        { title: 'Kiểu dữ liệu', dataIndex: 'type', render: val => <Tag color="cyan">{val}</Tag> },
        { title: 'Thao tác', render: (_, r) => <Button danger type="link" onClick={() => handleDeleteField(r.id)}>Xóa</Button> }
      ]} />

      <Modal title="Cấu hình Biểu mẫu Phụ lục" visible={isFieldModalVisible} onCancel={() => setIsFieldModalVisible(false)} onOk={() => formField.submit()}>
        <Form form={formField} onFinish={handleAddField} layout="vertical">
          <Form.Item name="name" label="Tên trường (VD: Dân tộc, Điểm TB...)" rules={[{ required: true }]}><Input /></Form.Item>
          <Form.Item name="type" label="Kiểu dữ liệu" rules={[{ required: true }]}>
            <Select>
              <Option value="String">Văn bản (String)</Option>
              <Option value="Number">Số học (Number)</Option>
              <Option value="Date">Ngày tháng (Date)</Option>
            </Select>
          </Form.Item>
        </Form>
      </Modal>
    </>
  );
};
export default TabCauHinh;