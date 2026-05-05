import React from 'react';
import { Row, Col, Card, Statistic } from 'antd';
import { CheckCircleOutlined, ClockCircleOutlined, WarningOutlined } from '@ant-design/icons';
import { Task } from '../types';

interface Props {
  tasks: Task[];
}

const TabDashboard: React.FC<Props> = ({ tasks }) => {
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(t => t.status === 'Hoàn thành').length;
  
  // Tính task quá hạn (Deadline nhỏ hơn ngày hôm nay và chưa hoàn thành)
  const today = new Date().toISOString().split('T')[0];
  const overdueTasks = tasks.filter(t => t.status !== 'Hoàn thành' && t.deadline && t.deadline < today).length;

  return (
    <Row gutter={[16, 16]}>
      <Col xs={24} sm={8}>
        <Card>
          <Statistic 
            title="Tổng số công việc" 
            value={totalTasks} 
            prefix={<ClockCircleOutlined style={{ color: '#1890ff' }} />} 
            valueStyle={{ color: '#1890ff' }} 
          />
        </Card>
      </Col>
      <Col xs={24} sm={8}>
        <Card>
          <Statistic 
            title="Đã hoàn thành" 
            value={completedTasks} 
            prefix={<CheckCircleOutlined style={{ color: '#52c41a' }} />} 
            valueStyle={{ color: '#52c41a' }} 
          />
        </Card>
      </Col>
      <Col xs={24} sm={8}>
        <Card>
          <Statistic 
            title="Quá hạn (Overdue)" 
            value={overdueTasks} 
            prefix={<WarningOutlined style={{ color: '#cf1322' }} />} 
            valueStyle={{ color: '#cf1322' }} 
          />
        </Card>
      </Col>
    </Row>
  );
};

export default TabDashboard;