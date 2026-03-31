import React, { useState, useEffect } from 'react';
import { Tabs, Card, Typography } from 'antd';
import { Club, Application, ActionHistory } from './types';

import TabCauLacBo from './components/TabCauLacBo';
import TabDonDangKy from './components/TabDonDangKy';
import TabThanhVien from './components/TabThanhVien';
import TabBaoCao from './components/TabBaoCao';

const { TabPane } = Tabs;
const { Title } = Typography;

const QuanLyCauLacBo: React.FC = () => {
  // --- STATES ---
  const [clubs, setClubs] = useState<Club[]>([]);
  const [applications, setApplications] = useState<Application[]>([]);
  const [histories, setHistories] = useState<ActionHistory[]>([]);

  // --- LOCAL STORAGE ---
  useEffect(() => {
    const load = (key: string, setter: any) => {
      const data = localStorage.getItem(key);
      if (data) setter(JSON.parse(data));
    };
    load('clb_clubs', setClubs);
    load('clb_applications', setApplications);
    load('clb_histories', setHistories);
  }, []);

  useEffect(() => {
    localStorage.setItem('clb_clubs', JSON.stringify(clubs));
    localStorage.setItem('clb_applications', JSON.stringify(applications));
    localStorage.setItem('clb_histories', JSON.stringify(histories));
  }, [clubs, applications, histories]);

  return (
    <div style={{ padding: 24, background: '#f5f7fa', minHeight: '80vh' }}>
      <div style={{ background: '#fff', padding: 20, borderRadius: 8, marginBottom: 20, boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
        <Title level={3} style={{ color: '#1890ff', margin: 0 }}>Hệ Thống Quản Lý Câu Lạc Bộ & Thành Viên</Title>
      </div>

      <Card bordered={false} style={{ borderRadius: 8 }}>
        <Tabs defaultActiveKey="1" size="large">
          <TabPane tab="🎪 Quản lý Câu lạc bộ" key="1">
            <TabCauLacBo clubs={clubs} setClubs={setClubs} applications={applications} />
          </TabPane>
          <TabPane tab="📝 Duyệt Đơn Đăng Ký" key="2">
            <TabDonDangKy applications={applications} setApplications={setApplications} clubs={clubs} histories={histories} setHistories={setHistories} />
          </TabPane>
          <TabPane tab="👥 Thành viên CLB" key="3">
            <TabThanhVien applications={applications} setApplications={setApplications} clubs={clubs} />
          </TabPane>
          <TabPane tab="📊 Báo cáo Thống kê" key="4">
            <TabBaoCao clubs={clubs} applications={applications} />
          </TabPane>
        </Tabs>
      </Card>
    </div>
  );
};

export default QuanLyCauLacBo;