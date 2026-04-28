import React from 'react';
import { Row, Col, Card, Statistic, Timeline, Typography, Tag } from 'antd';
import { Column, Line } from '@ant-design/charts';
import { WorkoutLog, HealthMetric, Goal } from '../types';

const { Title } = Typography;

interface Props {
  workouts: WorkoutLog[];
  metrics: HealthMetric[];
  goals: Goal[];
}

const TabDashboard: React.FC<Props> = ({ workouts, metrics, goals }) => {
  // Chỉ số nhanh
  const completedWorkouts = workouts.filter(w => w.status === 'Hoàn thành');
  const totalWorkoutsThisMonth = completedWorkouts.length; // Giả lập (thực tế cần lọc theo tháng hiện tại)
  const totalCalories = completedWorkouts.reduce((sum, w) => sum + w.calories, 0);
  
  // Logic tính Streak đơn giản (tổng số ngày có tập)
  const uniqueWorkoutDays = new Set(completedWorkouts.map(w => w.date)).size;
  
  // Mục tiêu hoàn thành (%)
  const completedGoals = goals.filter(g => g.status === 'Đã đạt').length;
  const goalCompletionRate = goals.length > 0 ? Math.round((completedGoals / goals.length) * 100) : 0;

  // Dữ liệu biểu đồ cột (Số buổi tập theo Loại - thay cho tuần để dễ nhìn với data ít)
  const workoutChartData = completedWorkouts.reduce((acc: any[], curr) => {
    const existing = acc.find(item => item.type === curr.type);
    if (existing) existing.count += 1;
    else acc.push({ type: curr.type, count: 1 });
    return acc;
  }, []);

  // Dữ liệu biểu đồ đường (Cân nặng theo thời gian)
  const weightChartData = [...metrics]
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    .map(m => ({ date: m.date, weight: m.weight }));

  // 5 buổi tập gần nhất
  const recentWorkouts = [...workouts]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 5);

  return (
    <div>
      <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
        <Col xs={12} md={6}><Card><Statistic title="Tổng buổi tập" value={totalWorkoutsThisMonth} valueStyle={{ color: '#1890ff' }} /></Card></Col>
        <Col xs={12} md={6}><Card><Statistic title="Calo đã đốt" value={totalCalories} suffix="kcal" valueStyle={{ color: '#cf1322' }} /></Card></Col>
        <Col xs={12} md={6}><Card><Statistic title="Ngày tập (Streak)" value={uniqueWorkoutDays} suffix="ngày" valueStyle={{ color: '#faad14' }} /></Card></Col>
        <Col xs={12} md={6}><Card><Statistic title="Mục tiêu hoàn thành" value={goalCompletionRate} suffix="%" valueStyle={{ color: '#52c41a' }} /></Card></Col>
      </Row>

      <Row gutter={[24, 24]}>
        <Col xs={24} lg={16}>
          <Card title="Biến động Cân nặng" style={{ marginBottom: 24 }}>
            {weightChartData.length > 0 ? (
              <Line data={weightChartData} xField="date" yField="weight" point={{ size: 5, shape: 'diamond' }} height={250} />
            ) : <p>Chưa có dữ liệu chỉ số sức khỏe.</p>}
          </Card>
          <Card title="Phân bổ Loại bài tập">
            {workoutChartData.length > 0 ? (
              <Column data={workoutChartData} xField="type" yField="count" color="#1890ff" height={250} />
            ) : <p>Chưa có dữ liệu buổi tập.</p>}
          </Card>
        </Col>
        <Col xs={24} lg={8}>
          <Card title="5 Buổi tập gần nhất" style={{ height: '100%' }}>
            <Timeline>
              {recentWorkouts.map(w => (
                <Timeline.Item key={w.id} color={w.status === 'Hoàn thành' ? 'green' : 'red'}>
                  <p style={{ margin: 0 }}><strong>{w.date}</strong> - {w.type}</p>
                  <p style={{ margin: 0, fontSize: 12, color: '#888' }}>
                    {w.duration} phút | {w.calories} kcal
                    <Tag style={{ marginLeft: 8 }} color={w.status === 'Hoàn thành' ? 'success' : 'error'}>{w.status}</Tag>
                  </p>
                </Timeline.Item>
              ))}
              {recentWorkouts.length === 0 && <p>Chưa có lịch sử tập luyện.</p>}
            </Timeline>
          </Card>
        </Col>
      </Row>
    </div>
  );
};
export default TabDashboard;
