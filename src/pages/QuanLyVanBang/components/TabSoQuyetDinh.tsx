import React, { useState } from 'react';
import { Table, Button, Modal, Form, Input, Select, InputNumber, Card, Row, Col, Tag, message } from 'antd';
import { DiplomaBook, Decision } from '../types';

const { Option } = Select;

interface Props {
  books: DiplomaBook[];
  setBooks: (books: DiplomaBook[]) => void;
  decisions: Decision[];
  setDecisions: (decisions: Decision[]) => void;
}

const TabSoQuyetDinh: React.FC<Props> = ({ books, setBooks, decisions, setDecisions }) => {
  const [formBook] = Form.useForm();
  const [formDecision] = Form.useForm();
  const [isBookModalVisible, setIsBookModalVisible] = useState(false);
  const [isDecisionModalVisible, setIsDecisionModalVisible] = useState(false);

  // Đã sửa 'any' thành Record<string, any>
  const handleAddBook = (values: Record<string, any>) => {
    if (books.some(b => b.year === values.year)) return message.error('Năm này đã có sổ văn bằng!');
    setBooks([...books, { id: Date.now().toString(), year: values.year, currentRegNumber: 1 }]);
    formBook.resetFields();
    setIsBookModalVisible(false);
    message.success('Mở sổ mới thành công!');
  };

  const handleAddDecision = (values: Record<string, any>) => {
    setDecisions([...decisions, { 
      id: Date.now().toString(), decisionNo: values.decisionNo, 
      date: values.date, summary: values.summary || '', 
      bookId: values.bookId, searchCount: 0 
    }]);
    formDecision.resetFields();
    setIsDecisionModalVisible(false);
    message.success('Thêm Quyết định thành công!');
  };

  return (
    <>
      <Row gutter={24}>
        <Col span={10}>
          <Card title="Sổ Văn Bằng" extra={<Button type="primary" onClick={() => setIsBookModalVisible(true)}>Mở Sổ Mới</Button>}>
            <Table dataSource={books} rowKey="id" size="small" columns={[
              { title: 'Năm cấp', dataIndex: 'year', render: val => <strong>{val}</strong> },
              { title: 'Số chuẩn bị cấp', dataIndex: 'currentRegNumber', render: val => <Tag color="blue">{val}</Tag> }
            ]} />
          </Card>
        </Col>
        <Col span={14}>
          <Card title="Quyết Định Tốt Nghiệp" extra={<Button type="primary" onClick={() => setIsDecisionModalVisible(true)}>Thêm Quyết Định</Button>}>
            <Table dataSource={decisions} rowKey="id" size="small" columns={[
              { title: 'Số QĐ', dataIndex: 'decisionNo' },
              { title: 'Ngày ban hành', dataIndex: 'date' },
              { title: 'Thuộc Sổ', render: (_, r) => books.find(b => b.id === r.bookId)?.year },
              { title: 'Lượt tra cứu', dataIndex: 'searchCount', render: val => <Tag color="green">{val} lượt</Tag> }
            ]} />
          </Card>
        </Col>
      </Row>

      <Modal title="Mở Sổ Văn Bằng" visible={isBookModalVisible} onCancel={() => setIsBookModalVisible(false)} onOk={() => formBook.submit()}>
        <Form form={formBook} onFinish={handleAddBook} layout="vertical">
          <Form.Item name="year" label="Năm cấp bằng" rules={[{ required: true }]}><InputNumber style={{width: '100%'}} /></Form.Item>
        </Form>
      </Modal>

      <Modal title="Thêm Quyết định Tốt nghiệp" visible={isDecisionModalVisible} onCancel={() => setIsDecisionModalVisible(false)} onOk={() => formDecision.submit()}>
        <Form form={formDecision} onFinish={handleAddDecision} layout="vertical">
          <Form.Item name="decisionNo" label="Số Quyết định" rules={[{ required: true }]}><Input /></Form.Item>
          <Form.Item name="date" label="Ngày ban hành" rules={[{ required: true }]}><Input type="date" style={{width: '100%', padding: '4px 11px', border: '1px solid #d9d9d9', borderRadius: '2px'}} /></Form.Item>
          <Form.Item name="bookId" label="Lưu vào Sổ" rules={[{ required: true }]}>
            <Select>{books.map(b => <Option key={b.id} value={b.id}>Sổ năm {b.year}</Option>)}</Select>
          </Form.Item>
          <Form.Item name="summary" label="Trích yếu"><Input.TextArea rows={2} /></Form.Item>
        </Form>
      </Modal>
    </>
  );
};
export default TabSoQuyetDinh;