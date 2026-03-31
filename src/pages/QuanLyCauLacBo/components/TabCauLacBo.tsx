import React, { useState } from 'react';
import { Table, Button, Modal, Form, Input, Select, Space, Popconfirm, message, Tag, Switch } from 'antd';
import { Club, Application } from '../types';

interface Props {
  clubs: Club[];
  setClubs: (c: Club[]) => void;
  applications: Application[];
}

interface ClubFormValues {
  avatar: string; name: string; foundedDate: string; description: string; president: string; isActive: boolean;
}

const TabCauLacBo: React.FC<Props> = ({ clubs, setClubs, applications }) => {
  const [form] = Form.useForm();
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [searchText, setSearchText] = useState('');
  
  // Modal xem thành viên
  const [viewMembersVisible, setViewMembersVisible] = useState(false);
  const [currentClubMembers, setCurrentClubMembers] = useState<Application[]>([]);

  const handleSave = (values: ClubFormValues) => {
    if (editingId) {
      setClubs(clubs.map(c => c.id === editingId ? { ...c, ...values } : c));
      message.success('Cập nhật CLB thành công!');
    } else {
      setClubs([{ id: Date.now().toString(), ...values }, ...clubs]);
      message.success('Thêm CLB thành công!');
    }
    setIsModalVisible(false);
    form.resetFields();
    setEditingId(null);
  };

  const openEdit = (record: Club) => {
    setEditingId(record.id);
    form.setFieldsValue(record);
    setIsModalVisible(true);
  };

  const handleDelete = (id: string) => {
    setClubs(clubs.filter(c => c.id !== id));
    message.success('Đã xóa CLB!');
  };

  const showMembers = (clubId: string) => {
    const members = applications.filter(a => a.clubId === clubId && a.status === 'Approved');
    setCurrentClubMembers(members);
    setViewMembersVisible(true);
  };

  const filteredClubs = clubs.filter(c => c.name.toLowerCase().includes(searchText.toLowerCase()));

  return (
    <>
      <Space style={{ marginBottom: 16, justifyContent: 'space-between', width: '100%' }}>
        <Input.Search placeholder="Tìm kiếm tên CLB..." allowClear onSearch={setSearchText} style={{ width: 300 }} />
        <Button type="primary" onClick={() => { setEditingId(null); form.resetFields(); setIsModalVisible(true); }}>
          + Thêm Câu Lạc Bộ
        </Button>
      </Space>

      <Table dataSource={filteredClubs} rowKey="id" columns={[
        { title: 'Ảnh ĐD', dataIndex: 'avatar', render: val => <img src={val} alt="avatar" style={{width: 40, height: 40, borderRadius: '50%', objectFit: 'cover'}} /> },
        { title: 'Tên CLB', dataIndex: 'name', sorter: (a, b) => a.name.localeCompare(b.name), render: val => <strong>{val}</strong> },
        { title: 'Chủ nhiệm', dataIndex: 'president' },
        { title: 'Ngày thành lập', dataIndex: 'foundedDate', sorter: (a, b) => new Date(a.foundedDate).getTime() - new Date(b.foundedDate).getTime() },
        { title: 'Hoạt động', dataIndex: 'isActive', render: val => <Tag color={val ? 'green' : 'red'}>{val ? 'Có' : 'Không'}</Tag> },
        { title: 'Thao tác', render: (_, r) => (
          <Space>
            <Button size="small" onClick={() => showMembers(r.id)}>Xem TV</Button>
            <Button size="small" type="dashed" onClick={() => openEdit(r)}>Sửa</Button>
            <Popconfirm title="Xóa CLB này?" onConfirm={() => handleDelete(r.id)}>
              <Button size="small" danger>Xóa</Button>
            </Popconfirm>
          </Space>
        )}
      ]} />

      <Modal title={editingId ? "Sửa CLB" : "Thêm CLB Mới"} visible={isModalVisible} onCancel={() => setIsModalVisible(false)} onOk={() => form.submit()}>
        <Form form={form} onFinish={handleSave} layout="vertical" initialValues={{ isActive: true }}>
          <Form.Item name="name" label="Tên CLB" rules={[{ required: true }]}><Input /></Form.Item>
          <Form.Item name="avatar" label="Link ảnh đại diện" rules={[{ required: true }]}><Input /></Form.Item>
          <Form.Item name="president" label="Chủ nhiệm" rules={[{ required: true }]}><Input /></Form.Item>
          <Form.Item name="foundedDate" label="Ngày thành lập" rules={[{ required: true }]}><Input type="date" style={{width: '100%', padding: '4px 11px', border: '1px solid #d9d9d9', borderRadius: '2px'}} /></Form.Item>
          <Form.Item name="description" label="Mô tả"><Input.TextArea rows={3} /></Form.Item>
          <Form.Item name="isActive" label="Đang hoạt động" valuePropName="checked"><Switch /></Form.Item>
        </Form>
      </Modal>

      <Modal title="Danh sách Thành viên" visible={viewMembersVisible} onCancel={() => setViewMembersVisible(false)} footer={null} width={600}>
        <Table dataSource={currentClubMembers} rowKey="id" size="small" columns={[
          { title: 'Họ tên', dataIndex: 'fullName' },
          { title: 'Email', dataIndex: 'email' },
          { title: 'Số ĐT', dataIndex: 'phone' }
        ]} locale={{ emptyText: 'Chưa có thành viên nào.' }} />
      </Modal>
    </>
  );
};
export default TabCauLacBo;