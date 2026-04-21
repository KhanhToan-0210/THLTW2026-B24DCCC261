import React from 'react';
import { Card, Row, Col, Avatar, Typography, Divider, Space, Button } from 'antd';
import { GithubOutlined, LinkedinOutlined, MailOutlined } from '@ant-design/icons';

const { Title, Paragraph, Text } = Typography;

const TabGioiThieu: React.FC = () => {
  return (
    <Row justify="center" style={{ padding: '40px 0' }}>
      <Col xs={24} md={16} lg={12}>
        <Card style={{ borderRadius: 12, textAlign: 'center', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
          <Avatar size={120} src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS04guvIioQ9gQfkj2C6YkcXrdN3Ow0mDszxQ&s" style={{ border: '4px solid #f0f2f5' }} />
          <Title level={3} style={{ marginTop: 16 }}>Toàn Nguyễn</Title>
          <Text type="secondary">Sinh viên PTIT | Đam mê Lập trình Web & An toàn thông tin</Text>
          
          <Divider />
          
          <Paragraph style={{ textAlign: 'left', fontSize: 16 }}>
            Xin chào! Mình là Toàn, hiện đang là sinh viên năm 2 tại Học viện Công nghệ Bưu chính Viễn thông (PTIT). 
            Blog này được lập ra để chia sẻ những kiến thức, dự án cá nhân và trải nghiệm của mình trên con đường học tập công nghệ.
          </Paragraph>

          <div style={{ textAlign: 'left', marginTop: 20 }}>
            <Title level={5}>Kỹ năng cốt lõi:</Title>
            <Space wrap>
              <Text code>ReactJS</Text><Text code>TypeScript</Text><Text code>Python</Text>
              <Text code>Java OOP</Text><Text code>Node.js</Text><Text code>Cybersecurity Tools</Text>
            </Space>
          </div>

          <Divider />

          <Space size="large">
            <Button type="link" icon={<GithubOutlined />} href="https://github.com/KhanhToan-0210" target="_blank">GitHub</Button>
            <Button type="link" icon={<LinkedinOutlined />} href="https://linkedin.com" target="_blank">LinkedIn</Button>
            <Button type="link" icon={<MailOutlined />} href="mailto:khanhtoan021006@gmail.com">Email</Button>
          </Space>
        </Card>
      </Col>
    </Row>
  );
};
export default TabGioiThieu;