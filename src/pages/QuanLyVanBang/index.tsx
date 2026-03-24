import React, { useState, useEffect } from 'react';
import { Tabs, Card, Typography } from 'antd';
import { DiplomaBook, Decision, FieldConfig, Diploma } from './types';

import TabSoQuyetDinh from './components/TabSoQuyetDinh';
import TabCauHinh from './components/TabCauHinh';
import TabVanBang from './components/TabVanBang';
import TabTraCuu from './components/TabTraCuu';

const { TabPane } = Tabs;
const { Title } = Typography;

const QuanLyVanBang: React.FC = () => {
  // --- STATES (Dữ liệu toàn cục) ---
  const [books, setBooks] = useState<DiplomaBook[]>([]);
  const [decisions, setDecisions] = useState<Decision[]>([]);
  const [fields, setFields] = useState<FieldConfig[]>([]);
  const [diplomas, setDiplomas] = useState<Diploma[]>([]);

  // --- LOCAL STORAGE ---
  useEffect(() => {
    const load = (key: string, setter: any) => {
      const data = localStorage.getItem(key);
      if (data) setter(JSON.parse(data));
    };
    load('vb_books', setBooks);
    load('vb_decisions', setDecisions);
    load('vb_fields', setFields);
    load('vb_diplomas', setDiplomas);
  }, []);

  useEffect(() => {
    localStorage.setItem('vb_books', JSON.stringify(books));
    localStorage.setItem('vb_decisions', JSON.stringify(decisions));
    localStorage.setItem('vb_fields', JSON.stringify(fields));
    localStorage.setItem('vb_diplomas', JSON.stringify(diplomas));
  }, [books, decisions, fields, diplomas]);

  return (
    <div style={{ padding: 24, background: '#f5f7fa', minHeight: '80vh' }}>
      <div style={{ background: '#fff', padding: 20, borderRadius: 8, marginBottom: 20, boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
        <Title level={3} style={{ color: '#1890ff', margin: 0 }}>Quản Lý Sổ Văn Bằng Tốt Nghiệp</Title>
      </div>

      <Card bordered={false} style={{ borderRadius: 8 }}>
        <Tabs defaultActiveKey="1" size="large">
          <TabPane tab="📚 Quản lý Sổ & QĐ" key="1">
            <TabSoQuyetDinh books={books} setBooks={setBooks} decisions={decisions} setDecisions={setDecisions} />
          </TabPane>
          <TabPane tab="⚙️ Cấu hình Phụ lục" key="2">
            <TabCauHinh fields={fields} setFields={setFields} />
          </TabPane>
          <TabPane tab="🎓 Danh sách Văn bằng" key="3">
            <TabVanBang diplomas={diplomas} setDiplomas={setDiplomas} books={books} setBooks={setBooks} decisions={decisions} fields={fields} />
          </TabPane>
          <TabPane tab="🔍 Tra cứu Công khai" key="4">
            <TabTraCuu diplomas={diplomas} decisions={decisions} setDecisions={setDecisions} />
          </TabPane>
        </Tabs>
      </Card>
    </div>
  );
};

export default QuanLyVanBang;