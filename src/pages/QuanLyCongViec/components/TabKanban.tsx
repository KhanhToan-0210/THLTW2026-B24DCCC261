import React from 'react';
import { Row, Col, Card, Typography, Tag } from 'antd';
import { DragDropContext, Droppable, Draggable, DropResult } from 'react-beautiful-dnd';
import { Task, TaskStatus } from '../types';

const { Title, Text } = Typography;

interface Props {
  tasks: Task[];
  onTaskMove: (taskId: string, newStatus: TaskStatus) => void;
}

const COLUMNS: TaskStatus[] = ['Cần làm', 'Đang làm', 'Hoàn thành'];

const TabKanban: React.FC<Props> = ({ tasks, onTaskMove }) => {
  const handleDragEnd = (result: DropResult) => {
    if (!result.destination) return; // Kéo ra ngoài bảng
    const { draggableId, destination, source } = result;
    
    // Nếu kéo sang cột khác, gọi hàm cập nhật trạng thái
    if (source.droppableId !== destination.droppableId) {
      onTaskMove(draggableId, destination.droppableId as TaskStatus);
    }
  };

  const getPriorityColor = (p: string) => p === 'Cao' ? 'red' : p === 'Trung bình' ? 'orange' : 'green';

  return (
    <DragDropContext onDragEnd={handleDragEnd}>
      <Row gutter={16}>
        {COLUMNS.map(status => {
          // Lọc ra các task thuộc cột này
          const columnTasks = tasks.filter(t => t.status === status);
          
          return (
            <Col xs={24} md={8} key={status}>
              <div style={{ background: '#f4f5f7', padding: 16, borderRadius: 8, minHeight: '60vh' }}>
                <Title level={4} style={{ textAlign: 'center', marginBottom: 16 }}>{status} ({columnTasks.length})</Title>
                
                <Droppable droppableId={status}>
                  {(provided) => (
                    <div ref={provided.innerRef} {...provided.droppableProps} style={{ minHeight: 100 }}>
                      {columnTasks.map((task, index) => (
                        <Draggable key={task.id} draggableId={task.id} index={index}>
                          {(provided, snapshot) => (
                            <Card
                              ref={provided.innerRef}
                              {...provided.draggableProps}
                              {...provided.dragHandleProps}
                              size="small"
                              style={{ 
                                marginBottom: 12, borderRadius: 6,
                                boxShadow: snapshot.isDragging ? '0 5px 15px rgba(0,0,0,0.15)' : '0 1px 2px rgba(0,0,0,0.1)',
                                ...provided.draggableProps.style 
                              }}
                            >
                              <div style={{ fontWeight: 'bold', marginBottom: 8 }}>{task.title}</div>
                              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12 }}>
                                <Text type="secondary">{task.deadline}</Text>
                                <Tag color={getPriorityColor(task.priority)} style={{ margin: 0 }}>{task.priority}</Tag>
                              </div>
                            </Card>
                          )}
                        </Draggable>
                      ))}
                      {provided.placeholder}
                    </div>
                  )}
                </Droppable>
              </div>
            </Col>
          );
        })}
      </Row>
    </DragDropContext>
  );
};
export default TabKanban;