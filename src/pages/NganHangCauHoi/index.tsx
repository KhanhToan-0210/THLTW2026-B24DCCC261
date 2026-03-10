import React, { useState, useEffect } from 'react';
import { Tabs, Table, Button, Modal, Form, Input, Select, InputNumber, Space, Card, Tag, message, Popconfirm, Row, Col } from 'antd';
import { PlusOutlined, } from '@ant-design/icons';

const { TabPane } = Tabs;
const { Option } = Select;

// --- INTERFACES ---
interface Block { id: string; name: string; }
interface Subject { id: string; code: string; name: string; credits: number; }
interface Question { id: string; code: string; subjectId: string; blockId: string; difficulty: string; content: string; }
interface ExamStructure { id: string; name: string; subjectId: string; criteria: { blockId: string; difficulty: string; count: number }[]; }
interface Exam { id: string; name: string; subjectId: string; createdAt: string; questions: Question[]; }

const DIFFICULTIES = ['Dễ', 'Trung bình', 'Khó', 'Rất khó'];

const NganHangCauHoi: React.FC = () => {
  const [formSubject] = Form.useForm();
  const [formBlock] = Form.useForm();
  const [formQuestion] = Form.useForm();
  const [formStructure] = Form.useForm();

  // --- STATES ---
  const [blocks, setBlocks] = useState<Block[]>([]);
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [structures, setStructures] = useState<ExamStructure[]>([]);
  const [exams, setExams] = useState<Exam[]>([]);

  const [isQuestionModalVisible, setIsQuestionModalVisible] = useState(false);
  const [isStructureModalVisible, setIsStructureModalVisible] = useState(false);
  const [viewExamModalVisible, setViewExamModalVisible] = useState(false);
  const [currentExam, setCurrentExam] = useState<Exam | null>(null);

  // --- LOCAL STORAGE ---
  useEffect(() => {
    const load = (key: string, setter: any) => {
      const data = localStorage.getItem(key);
      if (data) setter(JSON.parse(data));
    };
    load('qb_blocks', setBlocks);
    load('qb_subjects', setSubjects);
    load('qb_questions', setQuestions);
    load('qb_structures', setStructures);
    load('qb_exams', setExams);
  }, []);

  useEffect(() => {
    localStorage.setItem('qb_blocks', JSON.stringify(blocks));
    localStorage.setItem('qb_subjects', JSON.stringify(subjects));
    localStorage.setItem('qb_questions', JSON.stringify(questions));
    localStorage.setItem('qb_structures', JSON.stringify(structures));
    localStorage.setItem('qb_exams', JSON.stringify(exams));
  }, [blocks, subjects, questions, structures, exams]);

  // --- HANDLERS: DANH MỤC ---
  const handleAddBlock = (values: any) => {
    setBlocks([...blocks, { id: Date.now().toString(), name: values.name }]);
    formBlock.resetFields();
    message.success('Thêm khối kiến thức thành công!');
  };

  const handleAddSubject = (values: any) => {
    setSubjects([...subjects, { id: Date.now().toString(), code: values.code, name: values.name, credits: values.credits }]);
    formSubject.resetFields();
    message.success('Thêm môn học thành công!');
  };

  // --- HANDLERS: CÂU HỎI ---
  const handleAddQuestion = (values: any) => {
    const newQ: Question = { id: Date.now().toString(), code: values.code, subjectId: values.subjectId, blockId: values.blockId, difficulty: values.difficulty, content: values.content };
    setQuestions([newQ, ...questions]);
    setIsQuestionModalVisible(false);
    formQuestion.resetFields();
    message.success('Đã thêm câu hỏi vào ngân hàng!');
  };

  const handleDeleteQuestion = (id: string) => {
    setQuestions(questions.filter(q => q.id !== id));
    message.success('Đã xóa câu hỏi!');
  };

  // --- HANDLERS: SINH ĐỀ THI ---
  const handleGenerateExam = (values: any) => {
    let selectedQuestions: Question[] = [];
    
    // Thuật toán bốc câu hỏi theo cấu trúc
    for (let i = 0; i < values.criteria.length; i++) {
      const crit = values.criteria[i];
      // Lọc các câu hỏi khớp Môn + Khối KT + Độ khó
      const matchingQuestions = questions.filter(
        q => q.subjectId === values.subjectId && q.blockId === crit.blockId && q.difficulty === crit.difficulty
      );

      // Báo lỗi nếu ngân hàng không đủ
      if (matchingQuestions.length < crit.count) {
        const blockName = blocks.find(b => b.id === crit.blockId)?.name;
        message.error(`❌ Lỗi: Không đủ câu hỏi! Yêu cầu ${crit.count} câu [${blockName} - ${crit.difficulty}], nhưng ngân hàng chỉ có ${matchingQuestions.length} câu.`);
        return; // Dừng việc tạo đề
      }

      // Xáo trộn mảng (Shuffle) và bốc đủ số lượng
      const shuffled = [...matchingQuestions].sort(() => 0.5 - Math.random());
      selectedQuestions.push(...shuffled.slice(0, crit.count));
    }

    // Nếu qua được vòng lặp tức là đủ câu hỏi
    const newStructure: ExamStructure = { id: Date.now().toString(), name: values.structureName, subjectId: values.subjectId, criteria: values.criteria };
    setStructures([...structures, newStructure]); // Lưu cấu trúc

    const newExam: Exam = { 
      id: Date.now().toString(), 
      name: `Đề thi: ${values.structureName}`, 
      subjectId: values.subjectId, 
      createdAt: new Date().toLocaleString('vi-VN'), 
      questions: selectedQuestions 
    };
    setExams([newExam, ...exams]); // Lưu đề thi

    setIsStructureModalVisible(false);
    formStructure.resetFields();
    message.success('🎉 Tạo đề thi thành công!');
  };

  const showExamDetails = (exam: Exam) => {
    setCurrentExam(exam);
    setViewExamModalVisible(true);
  };

  // --- GIAO DIỆN ---
  return (
    <div style={{ padding: 24, background: '#fff', minHeight: '80vh' }}>
      <h2>Hệ thống Ngân hàng Câu hỏi & Sinh đề thi</h2>
      
      <Tabs defaultActiveKey="3">
        {/* TAB 1 & 2: DANH MỤC */}
        <TabPane tab="Thiết lập Danh mục" key="1">
          <Row gutter={24}>
            <Col span={12}>
              <Card title="Khối kiến thức">
                <Form form={formBlock} onFinish={handleAddBlock} layout="inline" style={{ marginBottom: 16 }}>
                  <Form.Item name="name" rules={[{ required: true }]}><Input placeholder="Tên khối (VD: Tổng quan)" /></Form.Item>
                  <Button type="primary" htmlType="submit">Thêm khối</Button>
                </Form>
                <Table dataSource={blocks} columns={[{ title: 'Tên khối', dataIndex: 'name' }]} rowKey="id" size="small" />
              </Card>
            </Col>
            <Col span={12}>
              <Card title="Môn học">
                <Form form={formSubject} onFinish={handleAddSubject} layout="inline" style={{ marginBottom: 16 }}>
                  <Form.Item name="code" rules={[{ required: true }]}><Input placeholder="Mã môn" style={{ width: 100 }} /></Form.Item>
                  <Form.Item name="name" rules={[{ required: true }]}><Input placeholder="Tên môn" /></Form.Item>
                  <Form.Item name="credits" rules={[{ required: true }]}><InputNumber placeholder="Tín chỉ" min={1} /></Form.Item>
                  <Button type="primary" htmlType="submit">Thêm môn</Button>
                </Form>
                <Table dataSource={subjects} columns={[{ title: 'Mã', dataIndex: 'code' }, { title: 'Tên môn', dataIndex: 'name' }, { title: 'Tín chỉ', dataIndex: 'credits' }]} rowKey="id" size="small" />
              </Card>
            </Col>
          </Row>
        </TabPane>

        {/* TAB 3: NGÂN HÀNG CÂU HỎI */}
        <TabPane tab="Ngân hàng câu hỏi" key="3">
          <Button type="primary" icon={<PlusOutlined />} onClick={() => setIsQuestionModalVisible(true)} style={{ marginBottom: 16 }}>
            Thêm câu hỏi mới
          </Button>
          <Table 
            dataSource={questions} 
            rowKey="id" 
            columns={[
              { title: 'Mã CH', dataIndex: 'code', key: 'code', width: 100 },
              { title: 'Môn học', key: 'subject', render: (_: any, r: Question) => subjects.find(s => s.id === r.subjectId)?.name },
              { title: 'Khối KT', key: 'block', render: (_: any, r: Question) => blocks.find(b => b.id === r.blockId)?.name },
              { title: 'Độ khó', dataIndex: 'difficulty', key: 'difficulty', render: (text: string) => {
                  let color = text === 'Dễ' ? 'green' : text === 'Trung bình' ? 'blue' : text === 'Khó' ? 'orange' : 'red';
                  return <Tag color={color}>{text}</Tag>;
              }},
              { title: 'Nội dung', dataIndex: 'content', key: 'content', ellipsis: true },
              { title: 'Hành động', key: 'action', render: (_: any, r: Question) => (
                  <Popconfirm title="Xóa câu hỏi này?" onConfirm={() => handleDeleteQuestion(r.id)}>
                    <Button danger type="link">Xóa</Button>
                  </Popconfirm>
              )}
            ]} 
          />
        </TabPane>

        {/* TAB 4: ĐỀ THI ĐÃ TẠO */}
        <TabPane tab="Quản lý Đề thi" key="4">
          <Button type="primary" style={{ background: '#52c41a', borderColor: '#52c41a', marginBottom: 16 }} onClick={() => setIsStructureModalVisible(true)}>
            + Sinh đề thi tự động
          </Button>
          <Table 
            dataSource={exams} 
            rowKey="id"
            columns={[
              { title: 'Tên đề thi', dataIndex: 'name', key: 'name' },
              { title: 'Môn học', key: 'subject', render: (_: any, r: Exam) => subjects.find(s => s.id === r.subjectId)?.name },
              { title: 'Số câu hỏi', key: 'count', render: (_: any, r: Exam) => <Tag color="purple">{r.questions.length} câu</Tag> },
              { title: 'Ngày tạo', dataIndex: 'createdAt', key: 'createdAt' },
              { title: 'Hành động', key: 'action', render: (_: any, r: Exam) => (
                  <Button type="link" onClick={() => showExamDetails(r)}>Xem chi tiết</Button>
              )}
            ]}
          />
        </TabPane>
      </Tabs>

      {/* --- MODALS --- */}

      {/* Modal Thêm Câu Hỏi */}
      <Modal title="Thêm Câu Hỏi Mới" visible={isQuestionModalVisible} onCancel={() => setIsQuestionModalVisible(false)} onOk={() => formQuestion.submit()} width={600}>
        <Form form={formQuestion} onFinish={handleAddQuestion} layout="vertical">
          <Row gutter={16}>
            <Col span={8}><Form.Item name="code" label="Mã câu hỏi" rules={[{ required: true }]}><Input /></Form.Item></Col>
            <Col span={8}>
              <Form.Item name="subjectId" label="Môn học" rules={[{ required: true }]}>
                <Select>{subjects.map(s => <Option key={s.id} value={s.id}>{s.name}</Option>)}</Select>
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item name="blockId" label="Khối kiến thức" rules={[{ required: true }]}>
                <Select>{blocks.map(b => <Option key={b.id} value={b.id}>{b.name}</Option>)}</Select>
              </Form.Item>
            </Col>
          </Row>
          <Form.Item name="difficulty" label="Độ khó" rules={[{ required: true }]}>
            <Select>{DIFFICULTIES.map(d => <Option key={d} value={d}>{d}</Option>)}</Select>
          </Form.Item>
          <Form.Item name="content" label="Nội dung câu hỏi tự luận" rules={[{ required: true }]}>
            <Input.TextArea rows={4} />
          </Form.Item>
        </Form>
      </Modal>

      {/* Modal Cấu Trúc & Sinh Đề */}
      <Modal title="Tạo Cấu Trúc & Sinh Đề Thi" visible={isStructureModalVisible} onCancel={() => setIsStructureModalVisible(false)} onOk={() => formStructure.submit()} width={700}>
        <Form form={formStructure} onFinish={handleGenerateExam} layout="vertical">
          <Form.Item name="structureName" label="Tên cấu trúc (VD: Đề thi Cuối kỳ KHTN)" rules={[{ required: true }]}><Input /></Form.Item>
          <Form.Item name="subjectId" label="Môn học áp dụng" rules={[{ required: true }]}>
            <Select>{subjects.map(s => <Option key={s.id} value={s.id}>{s.name}</Option>)}</Select>
          </Form.Item>
          
          <div style={{ padding: 10, background: '#f5f5f5', borderRadius: 5 }}>
            <h4>Cấu trúc câu hỏi (Tiêu chí sinh đề):</h4>
            <Form.List name="criteria">
              {(fields, { add, remove }) => (
                <>
                  {fields.map(({ key, name, ...restField }) => (
                    <Space key={key} style={{ display: 'flex', marginBottom: 8 }} align="baseline">
                      <Form.Item {...restField} name={[name, 'blockId']} rules={[{ required: true, message: 'Chọn khối' }]}>
                        <Select placeholder="Khối kiến thức" style={{ width: 200 }}>{blocks.map(b => <Option key={b.id} value={b.id}>{b.name}</Option>)}</Select>
                      </Form.Item>
                      <Form.Item {...restField} name={[name, 'difficulty']} rules={[{ required: true, message: 'Chọn độ khó' }]}>
                        <Select placeholder="Độ khó" style={{ width: 130 }}>{DIFFICULTIES.map(d => <Option key={d} value={d}>{d}</Option>)}</Select>
                      </Form.Item>
                      <Form.Item {...restField} name={[name, 'count']} rules={[{ required: true, message: 'Nhập SL' }]}>
                        <InputNumber placeholder="Số lượng" min={1} />
                      </Form.Item>
                      <MinusCircleOutlined onClick={() => remove(name)} style={{ color: 'red' }} />
                    </Space>
                  ))}
                  <Form.Item>
                    <Button type="dashed" onClick={() => add()} block icon={<PlusOutlined />}>Thêm tiêu chí câu hỏi</Button>
                  </Form.Item>
                </>
              )}
            </Form.List>
          </div>
        </Form>
      </Modal>

      {/* Modal Xem Đề Thi Chi Tiết */}
      <Modal title={currentExam?.name} visible={viewExamModalVisible} onCancel={() => setViewExamModalVisible(false)} footer={<Button onClick={() => setViewExamModalVisible(false)}>Đóng</Button>} width={700}>
        {currentExam?.questions.map((q, index) => (
          <Card key={q.id} size="small" style={{ marginBottom: 10 }} title={`Câu ${index + 1} (${q.difficulty} - ${blocks.find(b => b.id === q.blockId)?.name}):`}>
            <p style={{ fontSize: '16px', whiteSpace: 'pre-wrap' }}>{q.content}</p>
          </Card>
        ))}
      </Modal>

    </div>
  );
};

import { MinusCircleOutlined } from '@ant-design/icons'; // Import bổ sung cho Form.List
export default NganHangCauHoi;