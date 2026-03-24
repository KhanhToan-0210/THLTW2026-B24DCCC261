import React, { useState } from 'react';
import { Table, Button, Form, Input, Card, Typography, message } from 'antd';
import { Diploma, Decision } from '../types';

const { Text } = Typography;

interface Props {
  diplomas: Diploma[];
  decisions: Decision[];
  setDecisions: (decisions: Decision[]) => void;
}

const TabTraCuu: React.FC<Props> = ({ diplomas, decisions, setDecisions }) => {
  const [formSearch] = Form.useForm();
  const [searchResults, setSearchResults] = useState<Diploma[]>([]);

  const handleSearch = (values: Record<string, any>) => {
    const filledKeys = Object.keys(values).filter(key => values[key] && values[key].trim() !== '');
    if (filledKeys.length < 2) return message.error('Vui lòng nhập ít nhất 2 tham số để tra cứu!');

    const results = diplomas.filter(dip => {
      let isMatch = true;
      if (values.diplomaNo && !dip.diplomaNo.includes(values.diplomaNo)) isMatch = false;
      if (values.regNumber && !dip.regNumber.includes(values.regNumber)) isMatch = false;
      if (values.studentId && !dip.studentId.includes(values.studentId)) isMatch = false;
      if (values.fullName && !dip.fullName.toLowerCase().includes(values.fullName.toLowerCase())) isMatch = false;
      if (values.dob && dip.dob !== values.dob) isMatch = false;
      return isMatch;
    });

    setSearchResults(results);

    if (results.length > 0) {
      const uniqueDecisionIds = Array.from(new Set(results.map(r => r.decisionId)));
      setDecisions(decisions.map(dec => uniqueDecisionIds.includes(dec.id) ? { ...dec, searchCount: dec.searchCount + 1 } : dec));
      message.success(`Tìm thấy ${results.length} văn bằng!`);
    } else {
      message.info('Không tìm thấy văn bằng nào phù hợp.');
    }
  };

  return (
    <>
      <Card style={{ marginBottom: 20, background: '#fafafa' }}>
        <Form form={formSearch} onFinish={handleSearch} layout="inline">
          <Form.Item name="diplomaNo"><Input placeholder="Số hiệu văn bằng" /></Form.Item>
          <Form.Item name="regNumber"><Input placeholder="Số vào sổ" /></Form.Item>
          <Form.Item name="studentId"><Input placeholder="Mã sinh viên" /></Form.Item>
          <Form.Item name="fullName"><Input placeholder="Họ và tên" /></Form.Item>
          <Form.Item name="dob"><Input type="date" placeholder="Ngày sinh" style={{padding: '4px 11px', border: '1px solid #d9d9d9', borderRadius: '2px'}} /></Form.Item>
          <Form.Item><Button type="primary" htmlType="submit">Tra cứu ngay</Button></Form.Item>
        </Form>
        <Text type="secondary" style={{ display: 'block', marginTop: 10 }}>* Yêu cầu nhập ít nhất 2 tham số (Ví dụ: Mã SV + Ngày sinh).</Text>
      </Card>

      {searchResults.length > 0 && (
        <Table dataSource={searchResults} rowKey="id" columns={[
          { title: 'Số vào sổ', dataIndex: 'regNumber' },
          { title: 'Số hiệu VB', dataIndex: 'diplomaNo' },
          { title: 'Mã SV', dataIndex: 'studentId' },
          { title: 'Họ và tên', dataIndex: 'fullName', render: val => <strong>{val}</strong> },
          { title: 'Ngày sinh', dataIndex: 'dob' },
          { title: 'Quyết định cấp', render: (_, r) => decisions.find(d => d.id === r.decisionId)?.decisionNo },
        ]} />
      )}
    </>
  );
};
export default TabTraCuu;