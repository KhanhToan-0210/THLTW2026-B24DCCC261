import React, { useState, useEffect } from 'react';
import { Typography, message } from 'antd';
import { Course, Instructor } from './types';
import CourseTable from './components/CourseTable';
import CourseFormModal from './components/CourseFormModal';

const { Title } = Typography;

// Dữ liệu mẫu Giảng viên
const MOCK_INSTRUCTORS: Instructor[] = [
  { id: 'gv1', name: 'Thầy Thanh PQ' },
  { id: 'gv2', name: 'Cô Hà Nguyễn' },
  { id: 'gv3', name: 'Thầy Tuấn Trần' },
];

const QuanLyKhoaHoc: React.FC = () => {
  const [courses, setCourses] = useState<Course[]>([]);
  const [instructors] = useState<Instructor[]>(MOCK_INSTRUCTORS);
  
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingCourse, setEditingCourse] = useState<Course | null>(null);

  // --- LOCAL STORAGE ---
  useEffect(() => {
    const savedCourses = localStorage.getItem('course_management_data');
    if (savedCourses) {
      setCourses(JSON.parse(savedCourses));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('course_management_data', JSON.stringify(courses));
  }, [courses]);

  // --- HANDLERS ---
  const handleOpenAddNew = () => {
    setEditingCourse(null);
    setIsModalVisible(true);
  };

  const handleOpenEdit = (course: Course) => {
    setEditingCourse(course);
    setIsModalVisible(true);
  };

  const handleDelete = (id: string) => {
    setCourses(courses.filter(c => c.id !== id));
    message.success('Đã xóa khóa học thành công!');
  };

  const handleSaveCourse = (courseData: Omit<Course, 'id'>) => {
    if (editingCourse) {
      // Sửa
      setCourses(courses.map(c => c.id === editingCourse.id ? { ...courseData, id: editingCourse.id } : c));
      message.success('Cập nhật khóa học thành công!');
    } else {
      const newId = `KH${Math.floor(1000 + Math.random() * 9000)}`;
      setCourses([{ ...courseData, id: newId }, ...courses]);
      message.success('Thêm khóa học mới thành công!');
    }
    setIsModalVisible(false);
  };

  return (
    <div style={{ padding: 24, background: '#f0f2f5', minHeight: '80vh' }}>
      <div style={{ background: '#fff', padding: '20px 24px', borderRadius: 8, marginBottom: 24, boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
        <Title level={3} style={{ color: '#1890ff', margin: 0 }}>📚 Quản Lý Khóa Học Trực Tuyến</Title>
      </div>

      <CourseTable 
        courses={courses} 
        instructors={instructors} 
        onAddNew={handleOpenAddNew} 
        onEdit={handleOpenEdit} 
        onDelete={handleDelete} 
      />

      <CourseFormModal 
        visible={isModalVisible} 
        onCancel={() => setIsModalVisible(false)} 
        onSave={handleSaveCourse} 
        editingCourse={editingCourse} 
        instructors={instructors}
        courses={courses}
      />
    </div>
  );
};

export default QuanLyKhoaHoc;