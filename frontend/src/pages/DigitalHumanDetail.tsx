import React, { useEffect, useState } from 'react';
import { 
  Card, 
  Typography, 
  Tag, 
  Button, 
  Space, 
  Row, 
  Col, 
  Descriptions,
  Avatar,
  Divider,
  message,
  Modal,
  Spin
} from 'antd';
import { 
  RobotOutlined, 
  MessageOutlined, 
  EditOutlined, 
  DeleteOutlined,
  EyeOutlined,
  GlobalOutlined,
  LockOutlined,
  CalendarOutlined,
  UserOutlined
} from '@ant-design/icons';
import { useParams, useNavigate } from 'react-router-dom';
import { api } from '../services/api';
import { DigitalHuman } from '../types';

const { Title, Text, Paragraph } = Typography;

const DigitalHumanDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [digitalHuman, setDigitalHuman] = useState<DigitalHuman | null>(null);
  const [loading, setLoading] = useState(true);
  const [deleteModalVisible, setDeleteModalVisible] = useState(false);

  useEffect(() => {
    if (id) {
      fetchDigitalHuman();
    }
  }, [id]);

  const fetchDigitalHuman = async () => {
    setLoading(true);
    try {
      const response = await api.get(`/digital-humans/${id}`);
      setDigitalHuman(response.data.data);
    } catch (error) {
      message.error('获取AI分身信息失败');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!digitalHuman) return;
    
    try {
      await api.delete(`/digital-humans/${digitalHuman.id}`);
      message.success('删除成功');
      navigate('/digital-humans');
    } catch (error) {
      message.error('删除失败');
    }
  };

  const showDeleteModal = () => {
    setDeleteModalVisible(true);
  };

  const formatJsonData = (data: any) => {
    if (!data) return null;
    
    if (typeof data === 'string') {
      try {
        data = JSON.parse(data);
      } catch {
        return data;
      }
    }
    
    return (
      <div>
        {Object.entries(data).map(([key, value]) => (
          <div key={key}>
            <Text strong>{key}：</Text>
            <Text>
              {Array.isArray(value) ? value.join(', ') : String(value)}
            </Text>
          </div>
        ))}
      </div>
    );
  };

  if (loading) {
    return (
      <div className="loading-container">
        <Spin size="large" />
      </div>
    );
  }

  if (!digitalHuman) {
    return (
      <div style={{ textAlign: 'center', padding: 48 }}>
        <Text>AI分身不存在</Text>
      </div>
    );
  }

  return (
    <div>
      <Card>
        <div style={{ marginBottom: 24 }}>
          <Row align="middle" justify="space-between">
            <Col>
              <Space size="large">
                <Avatar size={64} icon={<RobotOutlined />} />
                <div>
                  <Title level={2} style={{ margin: 0 }}>
                    {digitalHuman.name}
                  </Title>
                  <Space>
                    {digitalHuman.is_public ? (
                      <Tag color="green" icon={<GlobalOutlined />}>
                        公开
                      </Tag>
                    ) : (
                      <Tag color="orange" icon={<LockOutlined />}>
                        私有
                      </Tag>
                    )}
                    <Tag icon={<EyeOutlined />}>
                      查看次数: {digitalHuman.view_count}
                    </Tag>
                  </Space>
                </div>
              </Space>
            </Col>
            <Col>
              <Space>
                <Button
                  type="primary"
                  icon={<MessageOutlined />}
                  onClick={() => navigate(`/digital-humans/${digitalHuman.id}/chat`)}
                >
                  开始对话
                </Button>
                <Button
                  icon={<EditOutlined />}
                  onClick={() => navigate(`/digital-humans/${digitalHuman.id}/edit`)}
                >
                  编辑
                </Button>
                <Button
                  danger
                  icon={<DeleteOutlined />}
                  onClick={showDeleteModal}
                >
                  删除
                </Button>
              </Space>
            </Col>
          </Row>
        </div>

        {digitalHuman.description && (
          <div style={{ marginBottom: 24 }}>
            <Title level={4}>简介</Title>
            <Paragraph>{digitalHuman.description}</Paragraph>
          </div>
        )}

        <Row gutter={[16, 16]}>
          <Col xs={24} md={12}>
            <Card title="基本信息" size="small">
              <Descriptions column={1}>
                <Descriptions.Item label="创建时间">
                  <Space>
                    <CalendarOutlined />
                    {new Date(digitalHuman.created_at).toLocaleDateString()}
                  </Space>
                </Descriptions.Item>
                <Descriptions.Item label="最后更新">
                  <Space>
                    <CalendarOutlined />
                    {new Date(digitalHuman.updated_at).toLocaleDateString()}
                  </Space>
                </Descriptions.Item>
                <Descriptions.Item label="状态">
                  {digitalHuman.is_public ? '公开' : '私有'}
                </Descriptions.Item>
                <Descriptions.Item label="查看次数">
                  {digitalHuman.view_count}
                </Descriptions.Item>
              </Descriptions>
            </Card>
          </Col>
          
          <Col xs={24} md={12}>
            <Card title="统计信息" size="small">
              <Descriptions column={1}>
                <Descriptions.Item label="分身ID">
                  {digitalHuman.id}
                </Descriptions.Item>
                <Descriptions.Item label="系统提示词">
                  <Text code ellipsis>
                    {digitalHuman.system_prompt?.substring(0, 50)}...
                  </Text>
                </Descriptions.Item>
              </Descriptions>
            </Card>
          </Col>
        </Row>

        {digitalHuman.personality_traits && (
          <Card title="性格特征" style={{ marginTop: 16 }}>
            {formatJsonData(digitalHuman.personality_traits)}
          </Card>
        )}

        {digitalHuman.life_experiences && (
          <Card title="生活经历" style={{ marginTop: 16 }}>
            {formatJsonData(digitalHuman.life_experiences)}
          </Card>
        )}

        {digitalHuman.interests && (
          <Card title="兴趣爱好" style={{ marginTop: 16 }}>
            {formatJsonData(digitalHuman.interests)}
          </Card>
        )}

        {digitalHuman.expertise && (
          <Card title="专业技能" style={{ marginTop: 16 }}>
            {formatJsonData(digitalHuman.expertise)}
          </Card>
        )}

        {digitalHuman.knowledge_base && (
          <Card title="知识背景" style={{ marginTop: 16 }}>
            <Paragraph>{digitalHuman.knowledge_base}</Paragraph>
          </Card>
        )}

        {digitalHuman.system_prompt && (
          <Card title="系统提示词" style={{ marginTop: 16 }}>
            <div style={{ 
              background: '#f5f5f5', 
              padding: 16, 
              borderRadius: 4,
              fontFamily: 'monospace',
              fontSize: 12,
              whiteSpace: 'pre-wrap',
              maxHeight: 200,
              overflowY: 'auto'
            }}>
              {digitalHuman.system_prompt}
            </div>
          </Card>
        )}
      </Card>

      <Modal
        title="删除AI分身"
        open={deleteModalVisible}
        onOk={handleDelete}
        onCancel={() => setDeleteModalVisible(false)}
        okText="删除"
        cancelText="取消"
        okButtonProps={{ danger: true }}
      >
        <p>确定要删除AI分身 "{digitalHuman.name}" 吗？此操作不可撤销。</p>
      </Modal>
    </div>
  );
};

export default DigitalHumanDetail;