import React, { useState, useEffect } from 'react';
import { Tabs, Table, Button, Modal, Form, Input, InputNumber, Select, Popconfirm, Progress, Card, Row, Col, message, Space } from 'antd';

const { TabPane } = Tabs;
const { Option } = Select;

// 1. KHAI BÁO KIỂU DỮ LIỆU
interface Subject {
  id: string;
  name: string;
}

interface Session {
  id: string;
  subjectId: string;
  date: string;
  monthKey: string;
  duration: number;
  content: string;
  notes: string;
}

const defaultSubjects: Subject[] = [
  { id: '1', name: 'Toán rời rạc' },
  { id: '2', name: 'Lập trình Java' },
  { id: '3', name: 'Tiếng Anh' },
  { id: '4', name: 'Khoa học Máy tính' },
];

const QuanLyHocTap: React.FC = () => {
  const [formSubject] = Form.useForm();
  const [formSession] = Form.useForm();
  const [formGoal] = Form.useForm();

  // 2. STATES DỮ LIỆU
  const [subjects, setSubjects] = useState<Subject[]>(defaultSubjects);
  const [sessions, setSessions] = useState<Session[]>([]);
  const [goals, setGoals] = useState<Record<string, number>>({});

  // 3. STATES ĐIỀU KHIỂN MODAL & TRẠNG THÁI SỬA
  const [isSubjectModalVisible, setIsSubjectModalVisible] = useState(false);
  const [isSessionModalVisible, setIsSessionModalVisible] = useState(false);
  const [isGoalModalVisible, setIsGoalModalVisible] = useState(false);

  // Lưu trữ ID của mục đang được sửa (Nếu null nghĩa là đang Thêm mới)
  const [editingSubject, setEditingSubject] = useState<Subject | null>(null);
  const [editingSession, setEditingSession] = useState<Session | null>(null);

  // 4. ĐỌC / LƯU LOCAL STORAGE
  useEffect(() => {
    const savedSubjects = localStorage.getItem('study_subjects');
    const savedSessions = localStorage.getItem('study_sessions');
    const savedGoals = localStorage.getItem('study_goals');
    
    if (savedSubjects) setSubjects(JSON.parse(savedSubjects));
    if (savedSessions) setSessions(JSON.parse(savedSessions));
    if (savedGoals) setGoals(JSON.parse(savedGoals));
  }, []);

  useEffect(() => {
    localStorage.setItem('study_subjects', JSON.stringify(subjects));
    localStorage.setItem('study_sessions', JSON.stringify(sessions));
    localStorage.setItem('study_goals', JSON.stringify(goals));
  }, [subjects, sessions, goals]);

  // --- HANDLERS: MÔN HỌC ---
  const handleOpenEditSubject = (record: Subject) => {
    setEditingSubject(record);
    formSubject.setFieldsValue(record); // Điền dữ liệu cũ vào form
    setIsSubjectModalVisible(true);
  };

  const handleSaveSubject = (values: any) => {
    if (editingSubject) {
      // Đang ở chế độ Sửa
      setSubjects(subjects.map(sub => sub.id === editingSubject.id ? { ...sub, name: values.name } : sub));
      message.success('Cập nhật môn học thành công!');
    } else {
      // Đang ở chế độ Thêm mới
      const newSubject: Subject = { id: Date.now().toString(), name: values.name };
      setSubjects([...subjects, newSubject]);
      message.success('Thêm môn học thành công!');
    }
    closeSubjectModal();
  };

  const handleDeleteSubject = (id: string) => {
    setSubjects(subjects.filter(sub => sub.id !== id));
    message.success('Đã xóa môn học!');
  };

  const closeSubjectModal = () => {
    setIsSubjectModalVisible(false);
    setEditingSubject(null);
    formSubject.resetFields();
  };

  // --- HANDLERS: BUỔI HỌC ---
  const handleOpenEditSession = (record: Session) => {
    setEditingSession(record);
    formSession.setFieldsValue(record); // Điền dữ liệu cũ vào form
    setIsSessionModalVisible(true);
  };

  const handleSaveSession = (values: any) => {
    if (editingSession) {
      // Cập nhật buổi học cũ (giữ nguyên ngày giờ gốc)
      setSessions(sessions.map(ses => ses.id === editingSession.id ? {
        ...ses,
        subjectId: values.subjectId,
        duration: values.duration,
        content: values.content,
        notes: values.notes || ''
      } : ses));
      message.success('Cập nhật tiến độ thành công!');
    } else {
      // Thêm buổi học mới
      const today = new Date();
      const currentMonth = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}`;
      const newSession: Session = {
        id: Date.now().toString(),
        subjectId: values.subjectId,
        date: today.toLocaleString('vi-VN'),
        monthKey: currentMonth,
        duration: values.duration,
        content: values.content,
        notes: values.notes || '',
      };
      setSessions([...sessions, newSession]);
      message.success('Đã lưu tiến độ học tập!');
    }
    closeSessionModal();
  };

  const handleDeleteSession = (id: string) => {
    setSessions(sessions.filter(ses => ses.id !== id));
    message.success('Đã xóa phiên học!');
  };

  const closeSessionModal = () => {
    setIsSessionModalVisible(false);
    setEditingSession(null);
    formSession.resetFields();
  };

  // --- HANDLERS: MỤC TIÊU ---
  const handleSetGoal = (values: any) => {
    const today = new Date();
    const currentMonth = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}`;
    const goalKey = `${values.subjectId}-${currentMonth}`;
    
    setGoals({ ...goals, [goalKey]: values.targetDuration });
    setIsGoalModalVisible(false);
    formGoal.resetFields();
    message.success('Thiết lập mục tiêu thành công!');
  };

  const getSubjectProgress = (subjectId: string, monthKey: string) => {
    const target = goals[`${subjectId}-${monthKey}`] || 0;
    if (target === 0) return { target: 0, current: 0, percent: 0 };

    const currentDuration = sessions
      .filter(ses => ses.subjectId === subjectId && ses.monthKey === monthKey)
      .reduce((total, ses) => total + ses.duration, 0);

    const percent = Math.min(Math.round((currentDuration / target) * 100), 100);
    return { target, current: currentDuration, percent };
  };

  // 5. CẤU HÌNH CỘT CHO BẢNG
  const subjectColumns = [
    { title: 'Tên môn học', dataIndex: 'name', key: 'name' },
    {
      title: 'Hành động', key: 'action',
      render: (_: any, record: Subject) => (
        <Space>
          <Button type="link" onClick={() => handleOpenEditSubject(record)}>Sửa</Button>
          <Popconfirm title="Bạn có chắc muốn xóa?" onConfirm={() => handleDeleteSubject(record.id)}>
            <Button danger type="link">Xóa</Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  const sessionColumns = [
    { 
      title: 'Môn học', dataIndex: 'subjectId', key: 'subjectId',
      render: (id: string) => subjects.find(s => s.id === id)?.name || 'Không rõ'
    },
    { title: 'Thời gian', dataIndex: 'date', key: 'date' },
    { title: 'Thời lượng (phút)', dataIndex: 'duration', key: 'duration' },
    { title: 'Nội dung', dataIndex: 'content', key: 'content' },
    { title: 'Ghi chú', dataIndex: 'notes', key: 'notes' },
    {
      title: 'Hành động', key: 'action',
      render: (_: any, record: Session) => (
        <Space>
          <Button type="link" onClick={() => handleOpenEditSession(record)}>Sửa</Button>
          <Popconfirm title="Bạn có chắc muốn xóa?" onConfirm={() => handleDeleteSession(record.id)}>
            <Button danger type="link">Xóa</Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  const today = new Date();
  const currentMonthStr = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}`;

  // 6. GIAO DIỆN CHÍNH
  return (
    <div style={{ padding: 24, background: '#fff', minHeight: '80vh' }}>
      <h2>Quản lý Tiến độ Học tập</h2>
      
      <Tabs defaultActiveKey="1">
        <TabPane tab="Tiến độ học tập" key="1">
          <Button type="primary" onClick={() => setIsSessionModalVisible(true)} style={{ marginBottom: 16 }}>
            + Thêm buổi học
          </Button>
          <Table dataSource={sessions} columns={sessionColumns} rowKey="id" />
        </TabPane>

        <TabPane tab="Mục tiêu tháng này" key="2">
          <Button type="primary" onClick={() => setIsGoalModalVisible(true)} style={{ marginBottom: 16 }}>
            Thiết lập mục tiêu
          </Button>
          <Row gutter={[16, 16]}>
            {subjects.map(sub => {
              const progress = getSubjectProgress(sub.id, currentMonthStr);
              if (progress.target === 0) return null;
              return (
                <Col span={8} key={sub.id}>
                  <Card title={`Mục tiêu: ${sub.name}`}>
                    <p>Đã học: {progress.current} / {progress.target} phút</p>
                    <Progress 
                      percent={progress.percent} 
                      status={progress.percent >= 100 ? "success" : "active"} 
                    />
                  </Card>
                </Col>
              );
            })}
          </Row>
        </TabPane>

        <TabPane tab="Quản lý Môn học" key="3">
          <Button type="primary" onClick={() => setIsSubjectModalVisible(true)} style={{ marginBottom: 16 }}>
            + Thêm môn học
          </Button>
          <Table dataSource={subjects} columns={subjectColumns} rowKey="id" style={{ maxWidth: 600 }} />
        </TabPane>
      </Tabs>

      {/* --- CÁC CỬA SỔ BẬT LÊN (MODALS) --- */}
      
      {/* Modal Môn Học */}
      <Modal 
        title={editingSubject ? "Sửa môn học" : "Thêm môn học"} 
        visible={isSubjectModalVisible} 
        onCancel={closeSubjectModal} 
        onOk={() => formSubject.submit()}
      >
        <Form form={formSubject} onFinish={handleSaveSubject} layout="vertical">
          <Form.Item name="name" label="Tên môn" rules={[{ required: true, message: 'Vui lòng nhập tên môn!' }]}>
            <Input placeholder="Nhập tên môn học..." />
          </Form.Item>
        </Form>
      </Modal>

      {/* Modal Buổi Học */}
      <Modal 
        title={editingSession ? "Sửa buổi học" : "Thêm buổi học"} 
        visible={isSessionModalVisible} 
        onCancel={closeSessionModal} 
        onOk={() => formSession.submit()}
      >
        <Form form={formSession} onFinish={handleSaveSession} layout="vertical">
          <Form.Item name="subjectId" label="Môn học" rules={[{ required: true, message: 'Vui lòng chọn môn!' }]}>
            <Select placeholder="Chọn môn">
              {subjects.map(sub => <Option key={sub.id} value={sub.id}>{sub.name}</Option>)}
            </Select>
          </Form.Item>
          <Form.Item name="duration" label="Thời lượng (phút)" rules={[{ required: true, message: 'Vui lòng nhập thời lượng!' }]}>
            <InputNumber min={1} style={{ width: '100%' }} />
          </Form.Item>
          <Form.Item name="content" label="Nội dung" rules={[{ required: true, message: 'Vui lòng nhập nội dung!' }]}>
            <Input.TextArea rows={2} />
          </Form.Item>
          <Form.Item name="notes" label="Ghi chú">
            <Input />
          </Form.Item>
        </Form>
      </Modal>

      {/* Modal Mục Tiêu */}
      <Modal 
        title="Thiết lập mục tiêu" 
        visible={isGoalModalVisible} 
        onCancel={() => setIsGoalModalVisible(false)} 
        onOk={() => formGoal.submit()}
      >
        <Form form={formGoal} onFinish={handleSetGoal} layout="vertical">
          <Form.Item name="subjectId" label="Môn học" rules={[{ required: true, message: 'Vui lòng chọn môn!' }]}>
            <Select placeholder="Chọn môn">
              {subjects.map(sub => <Option key={sub.id} value={sub.id}>{sub.name}</Option>)}
            </Select>
          </Form.Item>
          <Form.Item name="targetDuration" label="Mục tiêu (phút/tháng)" rules={[{ required: true, message: 'Vui lòng nhập mục tiêu!' }]}>
            <InputNumber min={1} style={{ width: '100%' }} />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default QuanLyHocTap;