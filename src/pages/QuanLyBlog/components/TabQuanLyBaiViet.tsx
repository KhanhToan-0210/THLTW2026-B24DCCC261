import React, { useState } from 'react';
import { Table, Button, Modal, Form, Input, Select, Space, Popconfirm, Tag, message } from 'antd';
import { Post, TagDef, PostStatus } from '../types';

const { Option } = Select;

interface Props {
  posts: Post[];
  setPosts: (p: Post[]) => void;
  tags: TagDef[];
}

interface PostFormValues {
  title: string; slug: string; coverImage: string; summary: string; content: string; tags: string[]; status: PostStatus;
}

const TabQuanLyBaiViet: React.FC<Props> = ({ posts, setPosts, tags }) => {
  const [form] = Form.useForm();
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const [searchKey, setSearchKey] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('All');

  const handleSave = (values: PostFormValues) => {
    if (editingId) {
      setPosts(posts.map(p => p.id === editingId ? { ...p, ...values } : p));
      message.success('Cập nhật bài viết thành công!');
    } else {
      const newPost: Post = {
        id: Date.now().toString(), ...values, views: 0,
        createdAt: new Date().toLocaleDateString('vi-VN'),
        author: 'Admin'
      };
      setPosts([newPost, ...posts]);
      message.success('Thêm bài viết mới thành công!');
    }
    setIsModalVisible(false);
    form.resetFields();
    setEditingId(null);
  };

  const handleDelete = (id: string) => {
    setPosts(posts.filter(p => p.id !== id));
    message.success('Đã xóa bài viết!');
  };

  const handleAutoSlug = (e: React.ChangeEvent<HTMLInputElement>) => {
    const title = e.target.value;
    const slug = title.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9 ]/g, '').replace(/\s+/g, '-');
    form.setFieldsValue({ slug });
  };

  const filteredPosts = posts.filter(p => {
    const matchSearch = p.title.toLowerCase().includes(searchKey.toLowerCase());
    const matchStatus = filterStatus === 'All' || p.status === filterStatus;
    return matchSearch && matchStatus;
  });

  return (
    <>
      <Space style={{ marginBottom: 16, width: '100%', justifyContent: 'space-between' }}>
        <Space>
          <Input.Search placeholder="Tìm theo tiêu đề..." allowClear onSearch={setSearchKey} style={{ width: 300 }} />
          <Select defaultValue="All" style={{ width: 150 }} onChange={setFilterStatus}>
            <Option value="All">Tất cả trạng thái</Option>
            <Option value="Nháp">Nháp</Option>
            <Option value="Đã đăng">Đã đăng</Option>
          </Select>
        </Space>
        <Button type="primary" onClick={() => { setEditingId(null); form.resetFields(); setIsModalVisible(true); }}>+ Viết Bài Mới</Button>
      </Space>

      <Table dataSource={filteredPosts} rowKey="id" columns={[
        { title: 'Tiêu đề', dataIndex: 'title', width: 300, render: val => <strong>{val}</strong> },
        { title: 'Trạng thái', dataIndex: 'status', render: val => <Tag color={val === 'Đã đăng' ? 'green' : 'orange'}>{val}</Tag> },
        { title: 'Thẻ (Tags)', dataIndex: 'tags', render: (tags: string[]) => tags.map(t => <Tag key={t}>{t}</Tag>) },
        { title: 'Lượt xem', dataIndex: 'views' },
        { title: 'Ngày tạo', dataIndex: 'createdAt' },
        { title: 'Thao tác', render: (_, r) => (
          <Space>
            <Button size="small" onClick={() => { setEditingId(r.id); form.setFieldsValue(r); setIsModalVisible(true); }}>Sửa</Button>
            <Popconfirm title="Chắc chắn xóa bài này?" onConfirm={() => handleDelete(r.id)}><Button size="small" danger>Xóa</Button></Popconfirm>
          </Space>
        )}
      ]} />

      <Modal title={editingId ? "Sửa Bài Viết" : "Viết Bài Mới"} visible={isModalVisible} onCancel={() => setIsModalVisible(false)} onOk={() => form.submit()} width={900}>
        <Form form={form} onFinish={handleSave} layout="vertical" initialValues={{ status: 'Nháp' }}>
          <Form.Item name="title" label="Tiêu đề bài viết" rules={[{ required: true }]}><Input onChange={!editingId ? handleAutoSlug : undefined} /></Form.Item>
          <Form.Item name="slug" label="Đường dẫn (Slug)" rules={[{ required: true }]}><Input /></Form.Item>
          <Form.Item name="coverImage" label="URL Ảnh đại diện" rules={[{ required: true }]}><Input /></Form.Item>
          <Form.Item name="summary" label="Tóm tắt ngắn" rules={[{ required: true }]}><Input.TextArea rows={2} /></Form.Item>
          <Form.Item name="content" label="Nội dung (Hỗ trợ Markdown)" rules={[{ required: true }]}><Input.TextArea rows={10} style={{ fontFamily: 'monospace' }} placeholder="# Tiêu đề cấp 1&#10;Viết nội dung Markdown tại đây..." /></Form.Item>
          <Space style={{ display: 'flex' }}>
            <Form.Item name="tags" label="Gắn thẻ" style={{ width: 400 }}>
              <Select mode="multiple" placeholder="Chọn các thẻ">
                {tags.map(t => <Option key={t.name} value={t.name}>{t.name}</Option>)}
              </Select>
            </Form.Item>
            <Form.Item name="status" label="Trạng thái xuất bản">
              <Select style={{ width: 150 }}><Option value="Nháp">Nháp</Option><Option value="Đã đăng">Đã đăng</Option></Select>
            </Form.Item>
          </Space>
        </Form>
      </Modal>
    </>
  );
};
export default TabQuanLyBaiViet;