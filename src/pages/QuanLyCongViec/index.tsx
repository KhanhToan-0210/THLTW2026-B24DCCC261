import React, { useState, useEffect } from 'react';
import { Tabs, Card, Typography, Button, message } from 'antd';
import { Task, TaskStatus } from './types';

import TabDashboard from './components/TabDashboard';
import TabKanban from './components/TabKanban';
import TabDanhSach from './components/TabDanhSach';
import TaskFormModal from './components/TaskFormModal';

const { TabPane } = Tabs;
const { Title } = Typography;

const QuanLyCongViec: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  // Load / Save LocalStorage
  useEffect(() => {
    const localTasks = localStorage.getItem('kanban_tasks');
    if (localTasks) setTasks(JSON.parse(localTasks));
  }, []);

  useEffect(() => {
    localStorage.setItem('kanban_tasks', JSON.stringify(tasks));
  }, [tasks]);

  // Handlers
  const handleSaveTask = (taskData: Omit<Task, 'id'>) => {
    if (editingTask) {
      setTasks(tasks.map(t => t.id === editingTask.id ? { ...taskData, id: editingTask.id } : t));
      message.success('Cập nhật công việc thành công!');
    } else {
      setTasks([{ id: Date.now().toString(), ...taskData }, ...tasks]);
      message.success('Thêm công việc thành công!');
    }
    setIsModalVisible(false);
  };

  const handleDeleteTask = (id: string) => {
    setTasks(tasks.filter(t => t.id !== id));
    message.success('Đã xóa công việc!');
  };

  // Hàm cập nhật trạng thái khi Kéo Thả (Drag & Drop)
  const handleTaskMove = (taskId: string, newStatus: TaskStatus) => {
    setTasks(prevTasks => prevTasks.map(t => t.id === taskId ? { ...t, status: newStatus } : t));
  };

  return (
    <div style={{ padding: 24, background: '#f0f2f5', minHeight: '80vh' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#fff', padding: 20, borderRadius: 8, marginBottom: 20 }}>
        <Title level={3} style={{ color: '#1890ff', margin: 0 }}>📋 Quản Lý Công Việc Cá Nhân</Title>
        <Button type="primary" size="large" onClick={() => { setEditingTask(null); setIsModalVisible(true); }}>
          + Thêm Công Việc
        </Button>
      </div>

      <Card bordered={false} style={{ borderRadius: 8 }}>
        <Tabs defaultActiveKey="2" size="large">
          <TabPane tab="📊 Dashboard" key="1">
            <TabDashboard tasks={tasks} />
          </TabPane>
          <TabPane tab="🗂️ Kanban Board" key="2">
            <TabKanban tasks={tasks} onTaskMove={handleTaskMove} />
          </TabPane>
          <TabPane tab="📝 Danh sách Task" key="3">
            <TabDanhSach tasks={tasks} onEdit={t => { setEditingTask(t); setIsModalVisible(true); }} onDelete={handleDeleteTask} />
          </TabPane>
        </Tabs>
      </Card>

      <TaskFormModal 
        visible={isModalVisible} 
        onCancel={() => setIsModalVisible(false)} 
        onSave={handleSaveTask} 
        editingTask={editingTask} 
      />
    </div>
  );
};

export default QuanLyCongViec;