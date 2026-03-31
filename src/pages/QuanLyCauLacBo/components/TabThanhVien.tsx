import React, { useState } from 'react';
import { Table, Button, Modal, Form, Select, Space, message, Tag } from 'antd';
import { Application, Club } from '../types';

const { Option } = Select;

interface Props {
  applications: Application[];
  setApplications: (a: Application[]) => void;
  clubs: Club[];
}

const TabThanhVien: React.FC<Props> = ({ applications, setApplications, clubs }) => {
  const [formChange] = Form.useForm();
  const [isChangeModalVisible, setIsChangeModalVisible] = useState(false);
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);

  // Chỉ lấy những người đã được Approved
  const approvedMembers = applications.filter(a => a.status === 'Approved');

  const handleChangeClub = (values: { newClubId: string }) => {
    setApplications(applications.map(a => selectedRowKeys.includes(a.id) ? { ...a, clubId: values.newClubId } : a));
    message.success(`Đã chuyển ${selectedRowKeys.length} thành viên sang CLB mới!`);
    setIsChangeModalVisible(false);
    formChange.resetFields();
    setSelectedRowKeys([]);
  };

  return (
    <>
      <Space style={{ marginBottom: 16 }}>
        <Button 
          type="primary" 
          disabled={selectedRowKeys.length === 0} 
          onClick={() => setIsChangeModalVisible(true)}
        >
          Đổi CLB cho {selectedRowKeys.length} thành viên đã chọn
        </Button>
      </Space>

      <Table 
        dataSource={approvedMembers} 
        rowKey="id" 
        rowSelection={{ selectedRowKeys, onChange: setSelectedRowKeys }}
        columns={[
          { title: 'Họ tên', dataIndex: 'fullName', render: val => <strong>{val}</strong> },
          { title: 'Email', dataIndex: 'email' },
          { title: 'SĐT', dataIndex: 'phone' },
          { title: 'Sở trường', dataIndex: 'talents' },
          { title: 'Câu lạc bộ hiện tại', render: (_, r) => {
             const club = clubs.find(c => c.id === r.clubId);
             return <Tag color="blue">{club?.name}</Tag>;
          }}
        ]} 
      />

      <Modal title={`Chuyển CLB cho ${selectedRowKeys.length} thành viên`} visible={isChangeModalVisible} onCancel={() => setIsChangeModalVisible(false)} onOk={() => formChange.submit()}>
        <Form form={formChange} onFinish={handleChangeClub} layout="vertical">
          <Form.Item name="newClubId" label="Chọn Câu lạc bộ muốn chuyển đến:" rules={[{ required: true }]}>
            <Select placeholder="Chọn CLB">
              {clubs.map(c => <Option key={c.id} value={c.id}>{c.name}</Option>)}
            </Select>
          </Form.Item>
        </Form>
      </Modal>
    </>
  );
};
export default TabThanhVien;