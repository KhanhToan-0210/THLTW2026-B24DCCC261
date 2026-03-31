import React, { useState } from 'react';
import { Table, Button, Modal, Form, Input, Select, Space, Popconfirm, message, Tag, Drawer } from 'antd';
import { Application, Club, ActionHistory, AppStatus } from '../types';

const { Option } = Select;

interface Props {
  applications: Application[];
  setApplications: (a: Application[]) => void;
  clubs: Club[];
  histories: ActionHistory[];
  setHistories: (h: ActionHistory[]) => void;
}

const TabDonDangKy: React.FC<Props> = ({ applications, setApplications, clubs, histories, setHistories }) => {
  const [form] = Form.useForm();
  const [formReject] = Form.useForm();
  
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [isRejectModalVisible, setIsRejectModalVisible] = useState(false);
  const [isHistoryVisible, setIsHistoryVisible] = useState(false);
  
  const [editingId, setEditingId] = useState<string | null>(null);
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);

  // Lưu lịch sử
  const logAction = (appIds: React.Key[], action: string, note: string = '') => {
    const timestamp = new Date().toLocaleString('vi-VN');
    const newLogs = appIds.map(id => {
      const app = applications.find(a => a.id === id);
      return {
        id: Date.now().toString() + Math.random(),
        applicationId: String(id),
        applicantName: app?.fullName || 'Unknown',
        action, timestamp, note
      };
    });
    setHistories([...newLogs, ...histories]);
  };

  const handleSave = (values: Record<string, any>) => {
    if (editingId) {
      setApplications(applications.map(a => a.id === editingId ? { ...a, ...values } as Application : a));
      message.success('Cập nhật đơn thành công!');
    } else {
      setApplications([{ id: Date.now().toString(), status: 'Pending', ...values } as Application, ...applications]);
      message.success('Thêm đơn thành công!');
    }
    setIsModalVisible(false);
    form.resetFields();
    setEditingId(null);
  };

  // Duyệt đơn
  const handleApprove = (ids: React.Key[]) => {
    setApplications(applications.map(a => ids.includes(a.id) ? { ...a, status: 'Approved' } : a));
    logAction(ids, 'Approved', 'Đủ điều kiện tham gia');
    message.success(`Đã duyệt ${ids.length} đơn!`);
    setSelectedRowKeys([]);
  };

  // Từ chối đơn
  const handleRejectSubmit = (values: { reason: string }) => {
    setApplications(applications.map(a => selectedRowKeys.includes(a.id) ? { ...a, status: 'Rejected', rejectReason: values.reason } : a));
    logAction(selectedRowKeys, 'Rejected', values.reason);
    message.success(`Đã từ chối ${selectedRowKeys.length} đơn!`);
    setIsRejectModalVisible(false);
    formReject.resetFields();
    setSelectedRowKeys([]);
  };

  return (
    <>
      <Space style={{ marginBottom: 16 }}>
        <Button type="primary" onClick={() => { setEditingId(null); form.resetFields(); setIsModalVisible(true); }}>+ Thêm Đơn</Button>
        <Button onClick={() => setIsHistoryVisible(true)}>Xem Lịch sử thao tác</Button>
        
        {selectedRowKeys.length > 0 && (
          <>
            <Button type="primary" style={{ background: '#52c41a', borderColor: '#52c41a' }} onClick={() => handleApprove(selectedRowKeys)}>
              Duyệt {selectedRowKeys.length} đơn đã chọn
            </Button>
            <Button danger onClick={() => setIsRejectModalVisible(true)}>
              Từ chối {selectedRowKeys.length} đơn đã chọn
            </Button>
          </>
        )}
      </Space>

      <Table 
        dataSource={applications} 
        rowKey="id" 
        rowSelection={{ selectedRowKeys, onChange: setSelectedRowKeys }}
        scroll={{ x: 'max-content' }}
        columns={[
          { title: 'Họ tên', dataIndex: 'fullName', fixed: 'left' as const, render: val => <strong>{val}</strong> },
          { title: 'Email', dataIndex: 'email' },
          { title: 'SĐT', dataIndex: 'phone' },
          { title: 'CLB Đăng ký', render: (_, r) => clubs.find(c => c.id === r.clubId)?.name },
          { title: 'Trạng thái', dataIndex: 'status', render: val => (
              <Tag color={val === 'Pending' ? 'orange' : val === 'Approved' ? 'green' : 'red'}>{val}</Tag>
          )},
          { title: 'Ghi chú (Lý do)', dataIndex: 'rejectReason' },
          { title: 'Thao tác', fixed: 'right' as const, render: (_, r) => (
            <Space>
              <Button size="small" onClick={() => { setEditingId(r.id); form.setFieldsValue(r); setIsModalVisible(true); }}>Sửa</Button>
              {r.status === 'Pending' && (
                <>
                  <Button size="small" type="primary" onClick={() => handleApprove([r.id])}>Duyệt</Button>
                  <Button size="small" danger onClick={() => { setSelectedRowKeys([r.id]); setIsRejectModalVisible(true); }}>Từ chối</Button>
                </>
              )}
            </Space>
          )}
        ]} 
      />

      {/* Form Thêm/Sửa Đơn */}
      <Modal title={editingId ? "Sửa Đơn" : "Tạo Đơn Mới"} visible={isModalVisible} onCancel={() => setIsModalVisible(false)} onOk={() => form.submit()} width={600}>
        <Form form={form} onFinish={handleSave} layout="vertical">
          <Form.Item name="fullName" label="Họ tên" rules={[{ required: true }]}><Input /></Form.Item>
          <Space style={{ display: 'flex' }}>
            <Form.Item name="email" label="Email" rules={[{ required: true }]}><Input /></Form.Item>
            <Form.Item name="phone" label="SĐT" rules={[{ required: true }]}><Input /></Form.Item>
            <Form.Item name="gender" label="Giới tính" rules={[{ required: true }]}>
              <Select style={{ width: 100 }}><Option value="Nam">Nam</Option><Option value="Nữ">Nữ</Option></Select>
            </Form.Item>
          </Space>
          <Form.Item name="clubId" label="Câu lạc bộ" rules={[{ required: true }]}>
            <Select>{clubs.map(c => <Option key={c.id} value={c.id}>{c.name}</Option>)}</Select>
          </Form.Item>
          <Form.Item name="address" label="Địa chỉ"><Input /></Form.Item>
          <Form.Item name="talents" label="Sở trường"><Input /></Form.Item>
          <Form.Item name="reason" label="Lý do đăng ký"><Input.TextArea rows={2} /></Form.Item>
        </Form>
      </Modal>

      {/* Form Từ Chối (Bắt buộc nhập lý do) */}
      <Modal title="Lý do từ chối" visible={isRejectModalVisible} onCancel={() => setIsRejectModalVisible(false)} onOk={() => formReject.submit()}>
        <Form form={formReject} onFinish={handleRejectSubmit} layout="vertical">
          <Form.Item name="reason" label="Bắt buộc nhập lý do từ chối để thông báo cho ứng viên:" rules={[{ required: true, message: 'Vui lòng nhập lý do!' }]}>
            <Input.TextArea rows={3} placeholder="VD: Không phù hợp với định hướng CLB..." />
          </Form.Item>
        </Form>
      </Modal>

      {/* Lịch sử thao tác */}
      <Drawer title="Lịch sử duyệt đơn" placement="right" onClose={() => setIsHistoryVisible(false)} visible={isHistoryVisible} width={400}>
        {histories.map(h => (
          <div key={h.id} style={{ marginBottom: 16, paddingBottom: 16, borderBottom: '1px solid #f0f0f0' }}>
            <div><strong>Thời gian:</strong> {h.timestamp}</div>
            <div><strong>Ứng viên:</strong> {h.applicantName}</div>
            <div>
              <strong>Thao tác:</strong> <Tag color={h.action === 'Approved' ? 'green' : 'red'}>Admin đã {h.action}</Tag>
            </div>
            <div><strong>Lý do/Ghi chú:</strong> <em>{h.note}</em></div>
          </div>
        ))}
        {histories.length === 0 && <p>Chưa có lịch sử thao tác nào.</p>}
      </Drawer>
    </>
  );
};
export default TabDonDangKy;