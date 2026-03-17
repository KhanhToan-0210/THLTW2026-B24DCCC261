import React, { useState, useEffect } from 'react';
import { Tabs, Table, Button, Modal, Form, Input, Select, InputNumber, Tag, message, Card, Row, Col, Rate, Statistic, DatePicker, TimePicker, List, Space } from 'antd';
import { PlusOutlined, EditOutlined, MessageOutlined } from '@ant-design/icons';

const { TabPane } = Tabs;
const { Option } = Select;

interface Staff { id: string; name: string; limit: number; schedule: string; }
interface Service { id: string; name: string; price: number; duration: number; }
interface Appointment { id: string; customerName: string; phone: string; serviceId: string; staffId: string; date: string; time: string; status: string; }
interface Review { id: string; appointmentId: string; staffId: string; rating: number; comment: string; reply: string; }

const STATUSES = ['Chờ duyệt', 'Xác nhận', 'Hoàn thành', 'Hủy'];

const DatLichDichVu: React.FC = () => {
  const [formStaff] = Form.useForm();
  const [formService] = Form.useForm();
  const [formAppt] = Form.useForm();
  const [formReview] = Form.useForm();
  const [formReply] = Form.useForm();

  const [staffs, setStaffs] = useState<Staff[]>([]);
  const [services, setServices] = useState<Service[]>([]);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);

  const [isStaffModalVisible, setIsStaffModalVisible] = useState(false);
  const [isServiceModalVisible, setIsServiceModalVisible] = useState(false);
  const [isApptModalVisible, setIsApptModalVisible] = useState(false);
  const [isReviewModalVisible, setIsReviewModalVisible] = useState(false);
  const [isReplyModalVisible, setIsReplyModalVisible] = useState(false);

  const [currentApptId, setCurrentApptId] = useState<string>('');
  const [currentReviewId, setCurrentReviewId] = useState<string>('');

  useEffect(() => {
    const load = (key: string, setter: any) => {
      const data = localStorage.getItem(key);
      if (data) setter(JSON.parse(data));
    };
    load('spa_staffs', setStaffs);
    load('spa_services', setServices);
    load('spa_appts', setAppointments);
    load('spa_reviews', setReviews);
  }, []);

  useEffect(() => {
    localStorage.setItem('spa_staffs', JSON.stringify(staffs));
    localStorage.setItem('spa_services', JSON.stringify(services));
    localStorage.setItem('spa_appts', JSON.stringify(appointments));
    localStorage.setItem('spa_reviews', JSON.stringify(reviews));
  }, [staffs, services, appointments, reviews]);

  const handleAddStaff = (values: any) => {
    setStaffs([...staffs, { id: Date.now().toString(), ...values }]);
    formStaff.resetFields();
    setIsStaffModalVisible(false);
    message.success('Thêm nhân viên thành công!');
  };

  const handleAddService = (values: any) => {
    setServices([...services, { id: Date.now().toString(), ...values }]);
    formService.resetFields();
    setIsServiceModalVisible(false);
    message.success('Thêm dịch vụ thành công!');
  };

  const handleBookAppt = (values: any) => {
    const dateStr = values.date.format('YYYY-MM-DD');
    const timeStr = values.time.format('HH:mm');

    const staff = staffs.find(s => s.id === values.staffId);
    const dailyAppts = appointments.filter(a => a.staffId === values.staffId && a.date === dateStr && a.status !== 'Hủy');
    if (staff && dailyAppts.length >= staff.limit) {
      message.error(`Nhân viên đã đạt giới hạn ${staff.limit} khách trong ngày ${dateStr}!`);
      return;
    }

    const isConflict = dailyAppts.some(a => a.time === timeStr);
    if (isConflict) {
      message.error('Nhân viên đã có lịch hẹn vào khung giờ này!');
      return;
    }

    const newAppt: Appointment = {
      id: Date.now().toString(),
      customerName: values.customerName,
      phone: values.phone,
      serviceId: values.serviceId,
      staffId: values.staffId,
      date: dateStr,
      time: timeStr,
      status: 'Chờ duyệt'
    };
    
    setAppointments([newAppt, ...appointments]);
    formAppt.resetFields();
    setIsApptModalVisible(false);
    message.success('Đặt lịch thành công!');
  };

  const handleChangeStatus = (id: string, newStatus: string) => {
    setAppointments(appointments.map(a => a.id === id ? { ...a, status: newStatus } : a));
    message.success(`Trạng thái cập nhật: ${newStatus}`);
  };

  const handleReview = (values: any) => {
    const appt = appointments.find(a => a.id === currentApptId);
    if (appt) {
      setReviews([{ id: Date.now().toString(), appointmentId: appt.id, staffId: appt.staffId, rating: values.rating, comment: values.comment, reply: '' }, ...reviews]);
      formReview.resetFields();
      setIsReviewModalVisible(false);
      message.success('Cảm ơn bạn đã đánh giá!');
    }
  };

  const handleReply = (values: any) => {
    setReviews(reviews.map(r => r.id === currentReviewId ? { ...r, reply: values.reply } : r));
    formReply.resetFields();
    setIsReplyModalVisible(false);
    message.success('Đã gửi phản hồi!');
  };

  return (
    <div style={{ padding: '24px', background: '#f0f2f5', minHeight: '80vh' }}>
      <div style={{ background: '#fff', padding: '20px', borderRadius: '8px', marginBottom: '24px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
        <h2 style={{ margin: 0, color: '#1890ff' }}>Quản Lý Dịch Vụ & Đặt Lịch Hẹn</h2>
        <p style={{ color: '#888', marginTop: '8px' }}>Hệ thống quản lý nhân viên, khách hàng và lịch hẹn chuyên nghiệp.</p>
      </div>
      
      <Card bordered={false} style={{ borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
        <Tabs defaultActiveKey="2" size="large">

          <TabPane tab="👥 Nhân viên & Dịch vụ" key="1">
            <Row gutter={[24, 24]}>
              <Col xs={24} lg={12}>
                <Card 
                  title="Danh sách Dịch vụ" 
                  bordered
                  extra={<Button type="primary" icon={<PlusOutlined />} onClick={() => setIsServiceModalVisible(true)}>Thêm dịch vụ</Button>}
                >
                  <Table dataSource={services} rowKey="id" pagination={{ pageSize: 5 }} columns={[
                    { title: 'Tên dịch vụ', dataIndex: 'name', key: 'name', render: (text) => <strong>{text}</strong> },
                    { title: 'Giá', dataIndex: 'price', key: 'price', render: val => <span style={{color: '#cf1322'}}>{val.toLocaleString()} đ</span> },
                    { title: 'Thời gian', dataIndex: 'duration', key: 'duration', render: val => `${val} phút` }
                  ]} />
                </Card>
              </Col>
              <Col xs={24} lg={12}>
                <Card 
                  title="Danh sách Nhân viên" 
                  bordered
                  extra={<Button type="primary" icon={<PlusOutlined />} onClick={() => setIsStaffModalVisible(true)}>Thêm nhân viên</Button>}
                >
                  <Table dataSource={staffs} rowKey="id" pagination={{ pageSize: 5 }} columns={[
                    { title: 'Tên NV', dataIndex: 'name', key: 'name' },
                    { title: 'Giới hạn', dataIndex: 'limit', key: 'limit', render: val => <Tag color="blue">{val} khách/ngày</Tag> },
                    { title: 'Lịch làm việc', dataIndex: 'schedule', key: 'schedule' },
                    { title: 'Đánh giá', key: 'rating', render: (_, r) => {
                        const staffReviews = reviews.filter(rev => rev.staffId === r.id);
                        const avg = staffReviews.length ? (staffReviews.reduce((sum, rev) => sum + rev.rating, 0) / staffReviews.length).toFixed(1) : 0;
                        return <Space><Rate disabled value={Number(avg)} style={{fontSize: 12}} /> <span style={{fontSize: 12}}>({avg})</span></Space>;
                    }}
                  ]} />
                </Card>
              </Col>
            </Row>
          </TabPane>

          <TabPane tab="📅 Lịch hẹn Khách hàng" key="2">
            <div style={{ marginBottom: 16 }}>
              <Button type="primary" size="large" icon={<PlusOutlined />} onClick={() => setIsApptModalVisible(true)}>
                Tạo lịch hẹn mới
              </Button>
            </div>
            <Table dataSource={appointments} rowKey="id" bordered columns={[
              { title: 'Khách hàng', dataIndex: 'customerName', key: 'customerName', render: (text, record) => <div><strong>{text}</strong><br/><span style={{fontSize: 12, color: '#888'}}>{record.phone}</span></div> },
              { title: 'Dịch vụ', key: 'service', render: (_, r) => services.find(s => s.id === r.serviceId)?.name || 'N/A' },
              { title: 'Nhân viên phụ trách', key: 'staff', render: (_, r) => staffs.find(s => s.id === r.staffId)?.name || 'N/A' },
              { title: 'Thời gian', key: 'datetime', render: (_, r) => <Tag color="geekblue">{r.time} | {r.date}</Tag> },
              { title: 'Trạng thái', dataIndex: 'status', key: 'status', render: val => (
                  <Tag color={val === 'Chờ duyệt' ? 'warning' : val === 'Xác nhận' ? 'processing' : val === 'Hoàn thành' ? 'success' : 'error'}>{val}</Tag>
              )},
              { title: 'Thao tác', key: 'action', render: (_, r) => (
                <Select value={r.status} style={{ width: 130 }} onChange={(val) => handleChangeStatus(r.id, val)}>
                  {STATUSES.map(st => <Option key={st} value={st}>{st}</Option>)}
                </Select>
              )}
            ]} />
          </TabPane>

          <TabPane tab="⭐ Đánh giá & Phản hồi" key="3">
            <Row gutter={[24, 24]}>
              <Col xs={24} md={10}>
                <Card title="Khách chờ đánh giá" bordered>
                  <Table 
                    dataSource={appointments.filter(a => a.status === 'Hoàn thành' && !reviews.some(r => r.appointmentId === a.id))} 
                    rowKey="id" 
                    pagination={{ pageSize: 5 }}
                    columns={[
                      { title: 'Khách', dataIndex: 'customerName' },
                      { title: 'Ngày hoàn thành', dataIndex: 'date' },
                      { title: '', render: (_, r) => <Button type="dashed" icon={<EditOutlined />} onClick={() => { setCurrentApptId(r.id); setIsReviewModalVisible(true); }}>Viết ĐG</Button> }
                    ]} 
                  />
                </Card>
              </Col>
              <Col xs={24} md={14}>
                <Card title="Phản hồi từ khách hàng" bordered>
                  <List
                    itemLayout="vertical"
                    dataSource={reviews}
                    renderItem={item => {
                      const appt = appointments.find(a => a.id === item.appointmentId);
                      return (
                        <List.Item style={{ background: '#fafafa', padding: 16, marginBottom: 12, borderRadius: 8 }}>
                          <List.Item.Meta
                            title={<div><strong>{appt?.customerName || 'Khách hàng'}</strong> đã đánh giá <Rate disabled defaultValue={item.rating} style={{fontSize: 14, marginLeft: 8}} /></div>}
                            description={<div style={{ color: '#333', marginTop: 8 }}>{item.comment}</div>}
                          />
                          {item.reply ? (
                            <div style={{ background: '#e6f7ff', padding: '8px 12px', borderLeft: '3px solid #1890ff', marginTop: 10 }}>
                              <strong>Cửa hàng phản hồi: </strong> {item.reply}
                            </div>
                          ) : (
                            <Button type="link" icon={<MessageOutlined />} onClick={() => { setCurrentReviewId(item.id); setIsReplyModalVisible(true); }} style={{ padding: 0, marginTop: 8 }}>
                              Trả lời khách hàng
                            </Button>
                          )}
                        </List.Item>
                      );
                    }}
                  />
                </Card>
              </Col>
            </Row>
          </TabPane>

          <TabPane tab="📊 Thống kê" key="4">
            <Row gutter={[24, 24]}>
              <Col xs={24} sm={12}>
                <Card bordered={false} style={{ background: '#f6ffed', border: '1px solid #b7eb8f' }}>
                  <Statistic 
                    title="Tổng số lượt khách đã phục vụ (Hoàn thành)" 
                    value={appointments.filter(a => a.status === 'Hoàn thành').length} 
                    suffix="lượt" 
                    valueStyle={{ color: '#3f8600' }}
                  />
                </Card>
              </Col>
              <Col xs={24} sm={12}>
                <Card bordered={false} style={{ background: '#e6f7ff', border: '1px solid #91d5ff' }}>
                  <Statistic 
                    title="Tổng doanh thu dự kiến" 
                    value={appointments.filter(a => a.status === 'Hoàn thành').reduce((sum, appt) => {
                        const srv = services.find(s => s.id === appt.serviceId);
                        return sum + (srv ? srv.price : 0);
                    }, 0)} 
                    suffix="VNĐ" 
                    valueStyle={{ color: '#1890ff' }}
                  />
                </Card>
              </Col>
            </Row>
          </TabPane>

        </Tabs>
      </Card>

      <Modal title="Thêm Dịch Vụ Mới" visible={isServiceModalVisible} onCancel={() => setIsServiceModalVisible(false)} onOk={() => formService.submit()}>
        <Form form={formService} onFinish={handleAddService} layout="vertical">
          <Form.Item name="name" label="Tên dịch vụ" rules={[{ required: true }]}><Input placeholder="VD: Cắt tóc nam" /></Form.Item>
          <Form.Item name="price" label="Giá tiền (VNĐ)" rules={[{ required: true }]}><InputNumber style={{width: '100%'}} placeholder="VD: 50000" /></Form.Item>
          <Form.Item name="duration" label="Thời gian thực hiện (phút)" rules={[{ required: true }]}><InputNumber style={{width: '100%'}} placeholder="VD: 30" /></Form.Item>
        </Form>
      </Modal>

      <Modal title="Thêm Nhân Viên Mới" visible={isStaffModalVisible} onCancel={() => setIsStaffModalVisible(false)} onOk={() => formStaff.submit()}>
        <Form form={formStaff} onFinish={handleAddStaff} layout="vertical">
          <Form.Item name="name" label="Tên nhân viên" rules={[{ required: true }]}><Input placeholder="Nhập tên nhân viên" /></Form.Item>
          <Form.Item name="limit" label="Giới hạn khách tối đa / ngày" rules={[{ required: true }]}><InputNumber min={1} style={{width: '100%'}} placeholder="VD: 10" /></Form.Item>
          <Form.Item name="schedule" label="Lịch làm việc" rules={[{ required: true }]}><Input placeholder="VD: 9h-17h Thứ 2 - Thứ 6" /></Form.Item>
        </Form>
      </Modal>

      <Modal title="Tạo Lịch Hẹn Mới" visible={isApptModalVisible} onCancel={() => setIsApptModalVisible(false)} onOk={() => formAppt.submit()} width={600}>
        <Form form={formAppt} onFinish={handleBookAppt} layout="vertical">
          <Row gutter={16}>
            <Col span={12}><Form.Item name="customerName" label="Tên khách hàng" rules={[{ required: true }]}><Input placeholder="Nhập tên khách" /></Form.Item></Col>
            <Col span={12}><Form.Item name="phone" label="Số điện thoại" rules={[{ required: true }]}><Input placeholder="Nhập SĐT" /></Form.Item></Col>
          </Row>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item name="serviceId" label="Dịch vụ cần làm" rules={[{ required: true }]}>
                <Select placeholder="Chọn dịch vụ">{services.map(s => <Option key={s.id} value={s.id}>{s.name} - {s.price.toLocaleString()}đ</Option>)}</Select>
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item name="staffId" label="Nhân viên phụ trách" rules={[{ required: true }]}>
                <Select placeholder="Chọn nhân viên">{staffs.map(s => <Option key={s.id} value={s.id}>{s.name}</Option>)}</Select>
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={16}>
            <Col span={12}><Form.Item name="date" label="Ngày hẹn" rules={[{ required: true }]}><DatePicker style={{width: '100%'}} format="YYYY-MM-DD" placeholder="Chọn ngày" /></Form.Item></Col>
            <Col span={12}><Form.Item name="time" label="Giờ hẹn" rules={[{ required: true }]}><TimePicker style={{width: '100%'}} format="HH:mm" placeholder="Chọn giờ" /></Form.Item></Col>
          </Row>
        </Form>
      </Modal>

      <Modal title="Khách hàng Đánh giá" visible={isReviewModalVisible} onCancel={() => setIsReviewModalVisible(false)} onOk={() => formReview.submit()}>
        <Form form={formReview} onFinish={handleReview} layout="vertical">
          <Form.Item name="rating" label="Chấm điểm dịch vụ" rules={[{ required: true }]}><Rate /></Form.Item>
          <Form.Item name="comment" label="Nhận xét của khách" rules={[{ required: true }]}><Input.TextArea rows={4} placeholder="Nhập nhận xét..." /></Form.Item>
        </Form>
      </Modal>

      <Modal title="Phản hồi đánh giá" visible={isReplyModalVisible} onCancel={() => setIsReplyModalVisible(false)} onOk={() => formReply.submit()}>
        <Form form={formReply} onFinish={handleReply} layout="vertical">
          <Form.Item name="reply" label="Nội dung trả lời khách hàng" rules={[{ required: true }]}><Input.TextArea rows={4} placeholder="Nhập nội dung phản hồi..." /></Form.Item>
        </Form>
      </Modal>

    </div>
  );
};

export default DatLichDichVu;