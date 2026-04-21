import React, { useState, useEffect } from 'react';
import { Tabs, Card, Typography } from 'antd';
import { Post, TagDef } from './types';

import TabTrangChu from './components/TabTrangChu';
import TabGioiThieu from './components/TabGioiThieu';
import TabQuanLyBaiViet from './components/TabQuanLyBaiViet';
import TabQuanLyThe from './components/TabQuanLyThe';

const { TabPane } = Tabs;
const { Title } = Typography;

// Dữ liệu mẫu khởi tạo
const defaultTags: TagDef[] = [
  { id: '1', name: 'Lập trình' }, { id: '2', name: 'ReactJS' }, { id: '3', name: 'Chia sẻ' }
];

const defaultPosts: Post[] = [
  {
    id: 'p1', title: 'Hành trình học ReactJS từ con số 0', slug: 'hanh-trinh-hoc-reactjs',
    coverImage: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800',
    summary: 'Chia sẻ kinh nghiệm tự học ReactJS hiệu quả nhất cho người mới bắt đầu.',
    content: '## Lời mở đầu\nReactJS là một thư viện tuyệt vời. Dưới đây là các bước mình đã học:\n\n1. Học HTML/CSS/JS cơ bản\n2. Cấu trúc Component\n3. Quản lý State với Hooks',
    tags: ['Lập trình', 'ReactJS'], status: 'Đã đăng', views: 152, createdAt: '10/04/2026', author: 'Sam Nguyễn'
  }
];

const QuanLyBlog: React.FC = () => {
  const [tags, setTags] = useState<TagDef[]>(defaultTags);
  const [posts, setPosts] = useState<Post[]>(defaultPosts);

  // Load/Save LocalStorage
  useEffect(() => {
    const localTags = localStorage.getItem('blog_tags');
    const localPosts = localStorage.getItem('blog_posts');
    if (localTags) setTags(JSON.parse(localTags));
    if (localPosts) setPosts(JSON.parse(localPosts));
  }, []);

  useEffect(() => {
    localStorage.setItem('blog_tags', JSON.stringify(tags));
    localStorage.setItem('blog_posts', JSON.stringify(posts));
  }, [tags, posts]);

  // Hàm tăng view truyền xuống TabTrangChu
  const handleIncreaseView = (id: string) => {
    setPosts(prevPosts => prevPosts.map(p => p.id === id ? { ...p, views: p.views + 1 } : p));
  };

  return (
    <div style={{ padding: 24, background: '#f5f7fa', minHeight: '80vh' }}>
      <div style={{ background: '#fff', padding: 20, borderRadius: 8, marginBottom: 20, boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
        <Title level={3} style={{ color: '#1890ff', margin: 0 }}>✍️ My Personal Blog</Title>
      </div>

      <Card bordered={false} style={{ borderRadius: 8 }}>
        <Tabs defaultActiveKey="1" size="large">
          <TabPane tab="🏠 Trang chủ" key="1">
            <TabTrangChu posts={posts} tags={tags} onIncreaseView={handleIncreaseView} />
          </TabPane>
          <TabPane tab="🙋‍♂️ Giới thiệu" key="2">
            <TabGioiThieu />
          </TabPane>
          <TabPane tab="📝 Quản lý Bài viết" key="3">
            <TabQuanLyBaiViet posts={posts} setPosts={setPosts} tags={tags} />
          </TabPane>
          <TabPane tab="🏷️ Quản lý Thẻ" key="4">
            <TabQuanLyThe tags={tags} setTags={setTags} posts={posts} />
          </TabPane>
        </Tabs>
      </Card>
    </div>
  );
};

export default QuanLyBlog;