import React, { useState, useEffect } from 'react';
import { Tabs, Card, Typography } from 'antd';
import { WorkoutLog, HealthMetric, Goal, Exercise } from './types';
import TabDashboard from './components/TabDashBoard';
import TabNhatKyTapLuyen from './components/TabNhatKyTapLuyen';
import TabChiSoSucKhoe from './components/TabChiSoSucKhoe';
import TabQuanLyMucTieu from './components/TabQuanLyMucTieu';
import TabThuVienBaiTap from './components/TabThuVienBaiTap';

const { TabPane } = Tabs;
const { Title } = Typography;

const TheoDoiSucKhoe: React.FC = () => {
  const [workouts, setWorkouts] = useState<WorkoutLog[]>([]);
  const [metrics, setMetrics] = useState<HealthMetric[]>([]);
  const [goals, setGoals] = useState<Goal[]>([]);
  const [exercises, setExercises] = useState<Exercise[]>([
    { id: '1', name: 'Chạy bộ', muscleGroup: 'Legs', difficulty: 'Dễ', description: 'Chạy bộ nhẹ nhàng giữ nhịp tim ổn định.', caloriesPerHour: 600 },
    { id: '2', name: 'Hít đất (Push Up)', muscleGroup: 'Chest', difficulty: 'Trung bình', description: 'Hai tay rộng bằng vai, hạ thấp thân người.', caloriesPerHour: 450 }
  ]);

  // Tải dữ liệu từ LocalStorage
  useEffect(() => {
    const w = localStorage.getItem('health_workouts');
    const m = localStorage.getItem('health_metrics');
    const g = localStorage.getItem('health_goals');
    const e = localStorage.getItem('health_exercises');
    if (w) setWorkouts(JSON.parse(w));
    if (m) setMetrics(JSON.parse(m));
    if (g) setGoals(JSON.parse(g));
    if (e) setExercises(JSON.parse(e));
  }, []);

  // Lưu dữ liệu
  useEffect(() => {
    localStorage.setItem('health_workouts', JSON.stringify(workouts));
    localStorage.setItem('health_metrics', JSON.stringify(metrics));
    localStorage.setItem('health_goals', JSON.stringify(goals));
    localStorage.setItem('health_exercises', JSON.stringify(exercises));
  }, [workouts, metrics, goals, exercises]);

  return (
    <div style={{ padding: 24, background: '#f5f7fa', minHeight: '80vh' }}>
      <div style={{ background: '#fff', padding: 20, borderRadius: 8, marginBottom: 20, boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
        <Title level={3} style={{ color: '#1890ff', margin: 0 }}>💪 Ứng Dụng Theo Dõi Sức Khỏe</Title>
      </div>

      <Card bordered={false} style={{ borderRadius: 8 }}>
        <Tabs defaultActiveKey="1" size="large">
          <TabPane tab="📊 Tổng quan" key="1">
            <TabDashboard workouts={workouts} metrics={metrics} goals={goals} />
          </TabPane>
          <TabPane tab="📝 Nhật ký Tập luyện" key="2">
            <TabNhatKyTapLuyen workouts={workouts} setWorkouts={setWorkouts} />
          </TabPane>
          <TabPane tab="❤️ Chỉ số Sức khỏe" key="3">
            <TabChiSoSucKhoe metrics={metrics} setMetrics={setMetrics} />
          </TabPane>
          <TabPane tab="🎯 Quản lý Mục tiêu" key="4">
            <TabQuanLyMucTieu goals={goals} setGoals={setGoals} />
          </TabPane>
          <TabPane tab="🏋️ Thư viện Bài tập" key="5">
            <TabThuVienBaiTap exercises={exercises} setExercises={setExercises} />
          </TabPane>
        </Tabs>
      </Card>
    </div>
  );
};

export default TheoDoiSucKhoe;