import React from 'react';
import { Row, Col, Card, Statistic } from 'antd';
import { Column } from '@ant-design/charts';
import { Club, Application } from '../types';

interface Props {
  clubs: Club[];
  applications: Application[];
}

const TabBaoCao: React.FC<Props> = ({ clubs, applications }) => {
  // Thống kê số lượng chung
  const totalClubs = clubs.length;
  const pendingCount = applications.filter(a => a.status === 'Pending').length;
  const approvedCount = applications.filter(a => a.status === 'Approved').length;
  const rejectedCount = applications.filter(a => a.status === 'Rejected').length;

  // Xử lý data cho biểu đồ ColumnChart (Phân nhóm theo CLB và Trạng thái)
  const chartData: any[] = [];
  clubs.forEach(club => {
    ['Pending', 'Approved', 'Rejected'].forEach(status => {
      const count = applications.filter(a => a.clubId === club.id && a.status === status).length;
      chartData.push({
        clubName: club.name,
        status: status,
        count: count
      });
    });
  });

  const config = {
    data: chartData,
    isGroup: true,
    xField: 'clubName',
    yField: 'count',
    seriesField: 'status',
    color: ['#faad14', '#52c41a', '#f5222d'], // Vàng (Pending), Xanh (Approved), Đỏ (Rejected)
    label: { position: 'middle' as const, layout: [{ type: 'interval-adjust-position' }, { type: 'interval-hide-overlap' }, { type: 'adjust-color' }] },
  };

  return (
    <div style={{ padding: '20px 0' }}>
      <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
        <Col span={6}>
          <Card><Statistic title="Tổng số Câu lạc bộ" value={totalClubs} valueStyle={{ color: '#1890ff' }} /></Card>
        </Col>
        <Col span={6}>
          <Card><Statistic title="Đơn chờ duyệt (Pending)" value={pendingCount} valueStyle={{ color: '#faad14' }} /></Card>
        </Col>
        <Col span={6}>
          <Card><Statistic title="Thành viên chính thức (Approved)" value={approvedCount} valueStyle={{ color: '#52c41a' }} /></Card>
        </Col>
        <Col span={6}>
          <Card><Statistic title="Đơn bị từ chối (Rejected)" value={rejectedCount} valueStyle={{ color: '#f5222d' }} /></Card>
        </Col>
      </Row>

      <Card title="Biểu đồ Thống kê Đơn đăng ký theo từng Câu lạc bộ">
        <Column {...config} height={400} />
      </Card>
    </div>
  );
};
export default TabBaoCao;