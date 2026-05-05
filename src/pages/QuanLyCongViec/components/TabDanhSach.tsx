import React, { useState } from 'react';
import { Table, Button, Input, Select, Space, Popconfirm, Tag, Card } from 'antd';
import { Task, TaskStatus } from '../types';

const { Option } = Select;

interface Props {
  tasks: Task[];
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
}

const TabDanhSach: React.FC<Props> = ({ tasks, onEdit, onDelete }) => {
  const [searchText, setSearchText] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('All');

  const filteredTasks = tasks.filter(t => {
    const matchName = t.title.toLowerCase().includes(searchText.toLowerCase());
    const matchStatus = filterStatus === 'All' || t.status === filterStatus;
    return matchName && matchStatus;
  });

  const getPriorityColor = (p: string) => p === 'Cao' ? 'red' : p === 'Trung bình' ? 'orange' : 'green';
  const getStatusColor = (s: string) => s === 'Hoàn thành' ? 'green' : s === 'Đang làm' ? 'blue' : 'default';

  return (
    <Card bordered={false}>
      <Space style={{ marginBottom: 16, width: '100%', justifyContent: 'space-between' }} wrap>
        <Space>
          <Input.Search placeholder="Tìm tên công việc..." allowClear onSearch={setSearchText} style={{ width: 250 }} />
          <Select defaultValue="All" style={{ width: 150 }} onChange={setFilterStatus}>
            <Option value="All">Tất cả trạng thái</Option>
            <Option value="Cần làm">Cần làm</Option>
            <Option value="Đang làm">Đang làm</Option>
            <Option value="Hoàn thành">Hoàn thành</Option>
          </Select>
        </Space>
      </Space>

      <Table dataSource={filteredTasks} rowKey="id" columns={[
        { title: 'Tên công việc', dataIndex: 'title', render: val => <strong>{val}</strong> },
        { title: 'Deadline', dataIndex: 'deadline', sorter: (a, b) => new Date(a.deadline).getTime() - new Date(b.deadline).getTime() },
        { title: 'Ưu tiên', dataIndex: 'priority', render: val => <Tag color={getPriorityColor(val)}>{val}</Tag> },
        { title: 'Trạng thái', dataIndex: 'status', render: val => <Tag color={getStatusColor(val)}>{val}</Tag> },
        { title: 'Tags', dataIndex: 'tags', render: (tags: string[]) => tags?.map(t => <Tag key={t}>{t}</Tag>) },
        { title: 'Thao tác', render: (_, r) => (
          <Space>
            <Button size="small" onClick={() => onEdit(r)}>Sửa</Button>
            <Popconfirm title="Xóa công việc này?" onConfirm={() => onDelete(r.id)}><Button size="small" danger>Xóa</Button></Popconfirm>
          </Space>
        )}
      ]} />
    </Card>
  );
};
export default TabDanhSach;