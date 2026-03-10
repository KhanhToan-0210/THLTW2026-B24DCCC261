import React, { useState } from 'react';
import { Button, Card, Table, Typography, Space, Tag, Row, Col } from 'antd';

const { Title, Text } = Typography;

// Khai báo kiểu dữ liệu cho TypeScript
type Choice = 'Kéo' | 'Búa' | 'Bao';

interface HistoryRecord {
  key: number;
  round: number;
  player: Choice;
  computer: Choice;
  result: string;
}

const KeoBuaBao: React.FC = () => {
  // --- STATES ---
  const [history, setHistory] = useState<HistoryRecord[]>([]);
  const [currentRound, setCurrentRound] = useState<{player: Choice, computer: Choice, result: string} | null>(null);

  const choices: Choice[] = ['Kéo', 'Búa', 'Bao'];

  const handlePlay = (playerChoice: Choice) => {
    const computerChoice = choices[Math.floor(Math.random() * choices.length)];
    let result = '';

    if (playerChoice === computerChoice) {
      result = 'Hòa';
    } else if (
      (playerChoice === 'Kéo' && computerChoice === 'Bao') ||
      (playerChoice === 'Búa' && computerChoice === 'Kéo') ||
      (playerChoice === 'Bao' && computerChoice === 'Búa')
    ) {
      result = 'Thắng';
    } else {
      result = 'Thua';
    }

    setCurrentRound({ player: playerChoice, computer: computerChoice, result });

    const newRecord: HistoryRecord = {
      key: Date.now(),
      round: history.length + 1,
      player: playerChoice,
      computer: computerChoice,
      result: result,
    };
    setHistory([newRecord, ...history]);
  };

  const xoaLichSu = () => {
    setHistory([]);
    setCurrentRound(null);
  };

  const columns = [
    { title: 'Ván đấu', dataIndex: 'round', key: 'round', align: 'center' as const },
    { title: 'Bạn chọn', dataIndex: 'player', key: 'player', align: 'center' as const },
    { title: 'Máy chọn', dataIndex: 'computer', key: 'computer', align: 'center' as const },
    {
      title: 'Kết quả',
      dataIndex: 'result',
      key: 'result',
      align: 'center' as const,
      render: (text: string) => {
        let color = text === 'Thắng' ? 'success' : text === 'Thua' ? 'error' : 'warning';
        return <Tag color={color}>{text}</Tag>;
      }
    },
  ];

  return (
    <div style={{ padding: 24, background: '#fff', minHeight: '80vh' }}>
      <Row justify="center" style={{ marginBottom: 24 }}>
        <Col span={24} style={{ textAlign: 'center' }}>
          <Title level={2}>Trò Chơi Kéo - Búa - Bao</Title>
          <Text type="secondary">Hãy chọn vũ khí của bạn để thi đấu với máy tính!</Text>
        </Col>
      </Row>

      <Row gutter={[24, 24]} justify="center">
        <Col xs={24} md={10}>
          <Card title="Lượt của bạn" bordered style={{ textAlign: 'center' }}>
            <Space size="large">
              <Button size="large" onClick={() => handlePlay('Kéo')}>✌️ Kéo</Button>
              <Button size="large" onClick={() => handlePlay('Búa')}>✊ Búa</Button>
              <Button size="large" onClick={() => handlePlay('Bao')}>✋ Bao</Button>
            </Space>

            {currentRound && (
              <div style={{ marginTop: 30, padding: 20, background: '#f5f5f5', borderRadius: 8 }}>
                <Title level={4}>Kết quả ván này</Title>
                <Space size="large" style={{ fontSize: '18px', marginTop: 10 }}>
                  <div>
                    <Text type="secondary">Bạn</Text><br/>
                    <strong>{currentRound.player}</strong>
                  </div>
                  <div>
                    <Text strong style={{ fontSize: '24px' }}>VS</Text>
                  </div>
                  <div>
                    <Text type="secondary">Máy</Text><br/>
                    <strong>{currentRound.computer}</strong>
                  </div>
                </Space>
                <div style={{ marginTop: 20 }}>
                  <Tag 
                    color={currentRound.result === 'Thắng' ? 'success' : currentRound.result === 'Thua' ? 'error' : 'warning'}
                    style={{ fontSize: '18px', padding: '5px 15px' }}
                  >
                    {currentRound.result === 'Thắng' ? '🎉 BẠN THẮNG!' : currentRound.result === 'Thua' ? '😢 BẠN THUA!' : '🤝 HÒA NHAU!'}
                  </Tag>
                </div>
              </div>
            )}
          </Card>
        </Col>

        <Col xs={24} md={14}>
          <Card 
            title="Lịch sử thi đấu" 
            bordered 
            extra={<Button danger type="link" onClick={xoaLichSu} disabled={history.length === 0}>Xóa lịch sử</Button>}
          >
            <Table 
              dataSource={history} 
              columns={columns} 
              pagination={{ pageSize: 5 }}
              size="small"
            />
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default KeoBuaBao;