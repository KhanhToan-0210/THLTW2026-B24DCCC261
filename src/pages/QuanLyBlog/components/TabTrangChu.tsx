import React, { useState, useEffect } from 'react';
import { Row, Col, Card, Typography, Input, Tag, Pagination, Space, Button, Divider, Avatar } from 'antd';
import { ArrowLeftOutlined, EyeOutlined, UserOutlined, CalendarOutlined } from '@ant-design/icons';
import ReactMarkdown from 'react-markdown';
import { Post, TagDef } from '../types';

const { Title, Text, Paragraph } = Typography;

// Custom Hook xử lý Debounce
function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);
  useEffect(() => {
    const handler = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(handler);
  }, [value, delay]);
  return debouncedValue;
}

interface Props {
  posts: Post[];
  tags: TagDef[];
  onIncreaseView: (id: string) => void;
}

const TabTrangChu: React.FC<Props> = ({ posts, tags, onIncreaseView }) => {
  const [searchKey, setSearchKey] = useState('');
  const debouncedSearch = useDebounce(searchKey, 300);
  
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [viewingPostId, setViewingPostId] = useState<string | null>(null);

  const PAGE_SIZE = 9;

  // Lọc bài viết "Đã đăng"
  let publishedPosts = posts.filter(p => p.status === 'Đã đăng');

  // Lọc theo Search & Tag
  if (debouncedSearch) {
    publishedPosts = publishedPosts.filter(p => p.title.toLowerCase().includes(debouncedSearch.toLowerCase()));
  }
  if (selectedTag) {
    publishedPosts = publishedPosts.filter(p => p.tags.includes(selectedTag));
  }

  // Phân trang
  const startIndex = (currentPage - 1) * PAGE_SIZE;
  const paginatedPosts = publishedPosts.slice(startIndex, startIndex + PAGE_SIZE);

  const handleReadPost = (id: string) => {
    onIncreaseView(id);
    setViewingPostId(id);
    window.scrollTo(0, 0);
  };

  // --- GIAO DIỆN CHI TIẾT BÀI VIẾT ---
  if (viewingPostId) {
    const post = posts.find(p => p.id === viewingPostId);
    if (!post) return <p>Bài viết không tồn tại.</p>;

    const relatedPosts = publishedPosts
      .filter(p => p.id !== post.id && p.tags.some(t => post.tags.includes(t)))
      .slice(0, 3); // Lấy tối đa 3 bài liên quan

    return (
      <div style={{ background: '#fff', padding: 24, borderRadius: 8 }}>
        <Button icon={<ArrowLeftOutlined />} onClick={() => setViewingPostId(null)} style={{ marginBottom: 16 }}>Quay lại</Button>
        <Title level={2}>{post.title}</Title>
        <Space split={<Divider type="vertical" />} style={{ color: '#888', marginBottom: 24 }}>
          <span><UserOutlined /> {post.author}</span>
          <span><CalendarOutlined /> {post.createdAt}</span>
          <span><EyeOutlined /> {post.views} lượt xem</span>
        </Space>
        
        <div>
          {post.tags.map(t => <Tag color="blue" key={t}>{t}</Tag>)}
        </div>

        <img src={post.coverImage} alt="cover" style={{ width: '100%', maxHeight: 400, objectFit: 'cover', borderRadius: 8, margin: '24px 0' }} />
        
        <div style={{ fontSize: 16, lineHeight: 1.8 }}>
          <ReactMarkdown>{post.content}</ReactMarkdown>
        </div>

        <Divider />
        <Title level={4}>Bài viết liên quan</Title>
        <Row gutter={[16, 16]}>
          {relatedPosts.map(rp => (
            <Col xs={24} sm={8} key={rp.id}>
              <Card hoverable size="small" cover={<img alt="cover" src={rp.coverImage} style={{ height: 120, objectFit: 'cover' }} />} onClick={() => handleReadPost(rp.id)}>
                <Card.Meta title={rp.title} description={<Text type="secondary"><EyeOutlined /> {rp.views} views</Text>} />
              </Card>
            </Col>
          ))}
          {relatedPosts.length === 0 && <Text type="secondary">Không có bài viết liên quan.</Text>}
        </Row>
      </div>
    );
  }

  // --- GIAO DIỆN DANH SÁCH BÀI VIẾT ---
  return (
    <div>
      <Row gutter={[24, 24]} style={{ marginBottom: 24 }}>
        <Col xs={24} md={16}>
          <Input.Search placeholder="Tìm kiếm bài viết..." onChange={e => setSearchKey(e.target.value)} size="large" allowClear />
        </Col>
        <Col xs={24} md={8}>
          <div style={{ background: '#fff', padding: '10px 16px', borderRadius: 8 }}>
            <strong style={{ marginRight: 8 }}>Lọc thẻ:</strong>
            <Tag color={selectedTag === null ? '#1890ff' : 'default'} style={{ cursor: 'pointer' }} onClick={() => setSelectedTag(null)}>Tất cả</Tag>
            {tags.map(t => (
              <Tag key={t.id} color={selectedTag === t.name ? '#1890ff' : 'default'} style={{ cursor: 'pointer' }} onClick={() => setSelectedTag(t.name)}>
                {t.name}
              </Tag>
            ))}
          </div>
        </Col>
      </Row>

      <Row gutter={[24, 24]}>
        {paginatedPosts.map(post => (
          <Col xs={24} sm={12} md={8} key={post.id}>
            <Card hoverable cover={<img alt="cover" src={post.coverImage} style={{ height: 200, objectFit: 'cover' }} />} onClick={() => handleReadPost(post.id)}>
              <Card.Meta 
                title={post.title} 
                description={<Paragraph ellipsis={{ rows: 2 }}>{post.summary}</Paragraph>} 
              />
              <div style={{ marginTop: 16 }}>
                {post.tags.slice(0, 3).map(t => <Tag key={t}>{t}</Tag>)}
                {post.tags.length > 3 && <Tag>...</Tag>}
              </div>
              <Divider style={{ margin: '12px 0' }} />
              <Space style={{ color: '#888', fontSize: 12, justifyContent: 'space-between', width: '100%' }}>
                <span><CalendarOutlined /> {post.createdAt}</span>
                <span><EyeOutlined /> {post.views}</span>
              </Space>
            </Card>
          </Col>
        ))}
      </Row>

      {paginatedPosts.length === 0 && <div style={{ textAlign: 'center', padding: 50 }}><Text type="secondary">Không tìm thấy bài viết nào.</Text></div>}

      <div style={{ textAlign: 'center', marginTop: 32 }}>
        <Pagination current={currentPage} pageSize={PAGE_SIZE} total={publishedPosts.length} onChange={setCurrentPage} />
      </div>
    </div>
  );
};
export default TabTrangChu;