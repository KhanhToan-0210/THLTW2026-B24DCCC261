import React, { useState } from 'react';
import { Table, Button, Input, Select, Space, Popconfirm, Tag, Tooltip, Card } from 'antd';
import { Course, Instructor, CourseStatus } from '../types';

const { Option } = Select;

interface Props {
  courses: Course[];
  instructors: Instructor[];
  onEdit: (course: Course) => void;
  onDelete: (id: string) => void;
  onAddNew: () => void;
}

const CourseTable: React.FC<Props> = ({ courses, instructors, onEdit, onDelete, onAddNew }) => {
  const [searchText, setSearchText] = useState('');
  const [filterInstructor, setFilterInstructor] = useState<string>('All');
  const [filterStatus, setFilterStatus] = useState<string>('All');

  // Logic Lọc (Filter) và Tìm kiếm (Search)
  const filteredCourses = courses.filter(c => {
    const matchName = c.name.toLowerCase().includes(searchText.toLowerCase());
    const matchInst = filterInstructor === 'All' || c.instructorId === filterInstructor;
    const matchStatus = filterStatus === 'All' || c.status === filterStatus;
    return matchName && matchInst && matchStatus;
  });

  const columns = [
    { title: 'ID', dataIndex: 'id', width: 100 },
    { title: 'Tên khóa học', dataIndex: 'name', render: (val: string) => <strong>{val}</strong> },
    { 
      title: 'Giảng viên', 
      render: (_: any, r: Course) => instructors.find(i => i.id === r.instructorId)?.name || 'N/A' 
    },
    { 
      title: 'Số học viên', 
      dataIndex: 'studentCount', 
      sorter: (a: Course, b: Course) => a.studentCount - b.studentCount,
      render: (val: number) => <Tag color="geekblue">{val} học viên</Tag> 
    },
    { 
      title: 'Trạng thái', 
      dataIndex: 'status', 
      render: (val: CourseStatus) => (
        <Tag color={val === 'Đang mở' ? 'green' : val === 'Đã kết thúc' ? 'default' : 'orange'}>{val}</Tag>
      )
    },
    {
      title: 'Thao tác',
      render: (_: any, r: Course) => {
        const canDelete = r.studentCount === 0;
        return (
          <Space>
            <Button size="small" type="primary" ghost onClick={() => onEdit(r)}>Sửa</Button>
            
            {canDelete ? (
              <Popconfirm title="Bạn có chắc chắn muốn xóa khóa học này?" onConfirm={() => onDelete(r.id)}>
                <Button size="small" danger>Xóa</Button>
              </Popconfirm>
            ) : (
              <Tooltip title="Không thể xóa khóa học đang có học viên!">
                <Button size="small" danger disabled>Xóa</Button>
              </Tooltip>
            )}
          </Space>
        );
      }
    }
  ];

  return (
    <Card bordered={false} style={{ borderRadius: 8, boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
      <Space style={{ marginBottom: 16, width: '100%', justifyContent: 'space-between' }} wrap>
        <Space wrap>
          <Input.Search placeholder="Tìm theo tên khóa học..." allowClear onSearch={setSearchText} onChange={e => setSearchText(e.target.value)} style={{ width: 250 }} />
          <Select defaultValue="All" style={{ width: 180 }} onChange={setFilterInstructor}>
            <Option value="All">Tất cả Giảng viên</Option>
            {instructors.map(i => <Option key={i.id} value={i.id}>{i.name}</Option>)}
          </Select>
          <Select defaultValue="All" style={{ width: 160 }} onChange={setFilterStatus}>
            <Option value="All">Tất cả Trạng thái</Option>
            <Option value="Đang mở">Đang mở</Option>
            <Option value="Tạm dừng">Tạm dừng</Option>
            <Option value="Đã kết thúc">Đã kết thúc</Option>
          </Select>
        </Space>
        <Button type="primary" onClick={onAddNew}>+ Thêm Khóa Học</Button>
      </Space>

      <Table dataSource={filteredCourses} rowKey="id" columns={columns} pagination={{ pageSize: 5 }} />
    </Card>
  );
};

export default CourseTable;