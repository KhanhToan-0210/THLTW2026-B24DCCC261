import React, { useState } from 'react';
import { Table, Button, Modal, Form, Input, Space, Popconfirm, message, Tag } from 'antd';
import { TagDef, Post } from '../types';

interface Props {
  tags: TagDef[];
  setTags: (t: TagDef[]) => void;
  posts: Post[];
}

const TabQuanLyThe: React.FC<Props> = ({ tags, setTags, posts }) => {
  const [form] = Form.useForm();
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const handleSave = (values: { name: string }) => {
    // Kiểm tra trùng lặp
    if (tags.some(t => t.name.toLowerCase() === values.name.toLowerCase() && t.id !== editingId)) {
      return message.error('Tên thẻ đã tồn tại!');
    }

    if (editingId) {
      setTags(tags.map(t => t.id === editingId ? { ...t, name: values.name } : t));
      message.success('Sửa thẻ thành công!');
    } else {
      setTags([{ id: Date.now().toString(), name: values.name }, ...tags]);
      message.success('Thêm thẻ mới thành công!');
    }
    setIsModalVisible(false);
    form.resetFields();
    setEditingId(null);
  };

  const handleDelete = (id: string, name: string) => {
    const isUsed = posts.some(p => p.tags.includes(name));
    if (isUsed) return message.error('Không thể xóa thẻ đang được sử dụng trong bài viết!');
    
    setTags(tags.filter(t => t.id !== id));
    message.success('Đã xóa thẻ!');
  };

  return (
    <>
      <Button type="primary" onClick={() => { setEditingId(null); form.resetFields(); setIsModalVisible(true); }} style={{ marginBottom: 16 }}>+ Thêm Thẻ Mới</Button>

      <Table dataSource={tags} rowKey="id" columns={[
        { title: 'Tên Thẻ', dataIndex: 'name', render: val => <Tag color="blue">{val}</Tag> },
        { title: 'Số bài viết sử dụng', render: (_, r) => {
            const count = posts.filter(p => p.tags.includes(r.name)).length;
            return <strong>{count} bài</strong>;
        }},
        { title: 'Thao tác', render: (_, r) => (
          <Space>
            <Button size="small" onClick={() => { setEditingId(r.id); form.setFieldsValue(r); setIsModalVisible(true); }}>Sửa</Button>
            <Popconfirm title="Bạn có chắc muốn xóa thẻ này?" onConfirm={() => handleDelete(r.id, r.name)}>
              <Button size="small" danger>Xóa</Button>
            </Popconfirm>
          </Space>
        )}
      ]} />

      <Modal title={editingId ? "Sửa Thẻ" : "Thêm Thẻ"} visible={isModalVisible} onCancel={() => setIsModalVisible(false)} onOk={() => form.submit()}>
        <Form form={form} onFinish={handleSave} layout="vertical">
          <Form.Item name="name" label="Tên thẻ" rules={[{ required: true }]}><Input placeholder="VD: ReactJS, Lập trình..." /></Form.Item>
        </Form>
      </Modal>
    </>
  );
};
export default TabQuanLyThe;