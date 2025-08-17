import React, { useEffect, useState } from 'react';
import { Card, Row, Col, Statistic, Button, List, Avatar, Typography, Space } from 'antd';
import { 
  UserOutlined, 
  RobotOutlined, 
  MessageOutlined, 
  PlusOutlined,
  EyeOutlined 
} from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { api } from '../services/api';
import { DigitalHuman, Conversation } from '../types';

const { Title, Text } = Typography;

const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuthStore();
  const [digitalHumans, setDigitalHumans] = useState<DigitalHuman[]>([]);
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [humansResponse, convsResponse] = await Promise.all([
        api.get('/digital-humans/my/digital-humans'),
        api.get('/conversations')
      ]);
      setDigitalHumans(humansResponse.data.data);
      setConversations(convsResponse.data.data);
    } catch (error) {
      console.error('获取数据失败:', error);
    } finally {
      setLoading(false);
    }
  };

  const stats = {
    totalHumans: digitalHumans.length,
    publicHumans: digitalHumans.filter(h => h.is_public).length,
    totalViews: digitalHumans.reduce((sum, h) => sum + h.view_count, 0),
    totalConversations: conversations.length
  };

  return (
    <div>
      <Title level={2}>仪表板</Title>
      <Text type="secondary">欢迎回来，{user?.full_name || user?.username}！</Text>
      
      <Row gutter={[16, 16]} style={{ marginTop: 24 }}>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="我的AI分身"
              value={stats.totalHumans}
              prefix={<RobotOutlined />}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="公开分身"
              value={stats.publicHumans}
              prefix={<EyeOutlined />}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="总查看次数"
              value={stats.totalViews}
              prefix={<EyeOutlined />}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="对话数量"
              value={stats.totalConversations}
              prefix={<MessageOutlined />}
            />
          </Card>
        </Col>
      </Row>

      <Row gutter={[16, 16]} style={{ marginTop: 24 }}>
        <Col xs={24} lg={16}>
          <Card 
            title="我的AI分身" 
            extra={
              <Button 
                type="primary" 
                icon={<PlusOutlined />}
                onClick={() => navigate('/digital-humans/create')}
              >
                创建分身
              </Button>
            }
          >
            <List
              dataSource={digitalHumans.slice(0, 5)}
              loading={loading}
              renderItem={(human) => (
                <List.Item
                  actions={[
                    <Button 
                      key="chat"
                      type="link"
                      onClick={() => navigate(`/digital-humans/${human.id}/chat`)}
                    >
                      对话
                    </Button>,
                    <Button 
                      key="view"
                      type="link"
                      onClick={() => navigate(`/digital-humans/${human.id}`)}
                    >
                      查看
                    </Button>
                  ]}
                >
                  <List.Item.Meta
                    avatar={<Avatar icon={<RobotOutlined />} />}
                    title={human.name}
                    description={
                      <Space>
                        <Text type="secondary">{human.description}</Text>
                        <Text type="secondary">
                          查看次数: {human.view_count}
                        </Text>
                      </Space>
                    }
                  />
                </List.Item>
              )}
            />
            {digitalHumans.length > 5 && (
              <div style={{ textAlign: 'center', marginTop: 16 }}>
                <Button type="link" onClick={() => navigate('/digital-humans')}>
                  查看全部
                </Button>
              </div>
            )}
          </Card>
        </Col>
        
        <Col xs={24} lg={8}>
          <Card title="最近对话">
            <List
              dataSource={conversations.slice(0, 5)}
              loading={loading}
              renderItem={(conversation) => (
                <List.Item>
                  <List.Item.Meta
                    avatar={<Avatar icon={<MessageOutlined />} />}
                    title={conversation.title}
                    description={
                      <Text type="secondary">
                        {new Date(conversation.updated_at).toLocaleDateString()}
                      </Text>
                    }
                  />
                </List.Item>
              )}
            />
            {conversations.length > 5 && (
              <div style={{ textAlign: 'center', marginTop: 16 }}>
                <Button type="link">查看全部</Button>
              </div>
            )}
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default Dashboard;