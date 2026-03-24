import React, { useState } from 'react';
import { Table, Button, Modal, Form, Input, Select, InputNumber, Row, Col, Typography, Divider, message } from 'antd';
import { Diploma, DiplomaBook, Decision, FieldConfig } from '../types';

const { Option } = Select;
const { Text } = Typography;

interface Props {
  diplomas: Diploma[];
  setDiplomas: (diplomas: Diploma[]) => void;
  books: DiplomaBook[];
  setBooks: (books: DiplomaBook[]) => void;
  decisions: Decision[];
  fields: FieldConfig[];
}

// Khai báo kiểu dữ liệu rõ ràng cho form để chống lỗi TypeScript 'any'
interface DiplomaFormValues {
  diplomaNo: string;
  decisionId: string;
  studentId: string;
  fullName: string;
  dob: string;
  dynamic?: Record<string, any>;
}

const TabVanBang: React.FC<Props> = ({ diplomas, setDiplomas, books, setBooks, decisions, fields }) => {
  const [formDiploma] = Form.useForm();
  const [isDiplomaModalVisible, setIsDiplomaModalVisible] = useState(false);

  const handleAddDiploma = (values: DiplomaFormValues) => {
    const decision = decisions.find(d => d.id === values.decisionId);
    if (!decision) return message.error('Không tìm thấy quyết định!');
    const bookIndex = books.findIndex(b => b.id === decision.bookId);
    if (bookIndex === -1) return message.error('Không tìm thấy sổ văn bằng!');

    const book = books[bookIndex];
    const regNumStr = `${book.year}-${String(book.currentRegNumber).padStart(4, '0')}`;

    const newDiploma: Diploma = {
      id: Date.now().toString(), regNumber: regNumStr,
      diplomaNo: values.diplomaNo, studentId: values.studentId,
      fullName: values.fullName, dob: values.dob,
      decisionId: values.decisionId, dynamicData: values.dynamic || {}
    };

    const updatedBooks = [...books];
    updatedBooks[bookIndex] = { ...book, currentRegNumber: book.currentRegNumber + 1 };
    
    setBooks(updatedBooks);
    setDiplomas([newDiploma, ...diplomas]);
    formDiploma.resetFields();
    setIsDiplomaModalVisible(false);
    message.success(`Cấp văn bằng thành công! Số vào sổ: ${regNumStr}`);
  };

  return (
    <>
      <Button type="primary" onClick={() => setIsDiplomaModalVisible(true)} style={{ marginBottom: 16 }}>+ Cấp Văn Bằng Mới</Button>
      <Table dataSource={diplomas} rowKey="id" scroll={{ x: 'max-content' }} columns={[
        { title: 'Số vào sổ', dataIndex: 'regNumber', fixed: 'left', width: 120, render: val => <Text strong type="danger">{val}</Text> },
        { title: 'Số hiệu VB', dataIndex: 'diplomaNo', width: 120 },
        { title: 'Mã SV', dataIndex: 'studentId', width: 120 },
        { title: 'Họ và tên', dataIndex: 'fullName', width: 180, render: val => <strong>{val}</strong> },
        { title: 'Ngày sinh', dataIndex: 'dob', width: 120 },
        { title: 'Quyết định', width: 150, render: (_, r) => decisions.find(d => d.id === r.decisionId)?.decisionNo },
        ...fields.map(f => ({
          title: f.name, dataIndex: ['dynamicData', f.id], render: (val: any) => val ? val.toString() : '-'
        }))
      ]} />

      <Modal title="Cấp Văn Bằng Mới" visible={isDiplomaModalVisible} onCancel={() => setIsDiplomaModalVisible(false)} onOk={() => formDiploma.submit()} width={700}>
        <Form form={formDiploma} onFinish={handleAddDiploma} layout="vertical">
          <Divider orientation="left">Thông tin Cố định</Divider>
          <Row gutter={16}>
            <Col span={12}><Form.Item name="diplomaNo" label="Số hiệu văn bằng" rules={[{ required: true }]}><Input /></Form.Item></Col>
            <Col span={12}>
              <Form.Item name="decisionId" label="Quyết định" rules={[{ required: true }]}>
                <Select>{decisions.map(d => <Option key={d.id} value={d.id}>{d.decisionNo}</Option>)}</Select>
              </Form.Item>
            </Col>
            <Col span={8}><Form.Item name="studentId" label="Mã SV" rules={[{ required: true }]}><Input /></Form.Item></Col>
            <Col span={8}><Form.Item name="fullName" label="Họ và tên" rules={[{ required: true }]}><Input /></Form.Item></Col>
            <Col span={8}>
              <Form.Item name="dob" label="Ngày sinh" rules={[{ required: true }]}><Input type="date" style={{width: '100%', padding: '4px 11px', border: '1px solid #d9d9d9', borderRadius: '2px'}} /></Form.Item>
            </Col>
          </Row>

          {fields.length > 0 && <Divider orientation="left">Thông tin Động</Divider>}
          <Row gutter={16}>
            {fields.map(f => (
              <Col span={12} key={f.id}>
                <Form.Item name={['dynamic', f.id]} label={f.name}>
                  {f.type === 'String' ? <Input /> : f.type === 'Number' ? <InputNumber style={{width: '100%'}} /> : <Input type="date" style={{width: '100%', padding: '4px 11px', border: '1px solid #d9d9d9', borderRadius: '2px'}} />}
                </Form.Item>
              </Col>
            ))}
          </Row>
          <Text type="secondary">* Số vào sổ sẽ được sinh tự động theo Sổ văn bằng.</Text>
        </Form>
      </Modal>
    </>
  );
};
export default TabVanBang;