import React, { useEffect, useState } from 'react';
import { 
  Card, 
  Row, 
  Col, 
  Button, 
  Typography, 
  Space, 
  Tag, 
  Modal, 
  message,
  Input,
  Select
} from 'antd';
import { 
  PlusOutlined, 
  EyeOutlined, 
  MessageOutlined,
  EditOutlined,
  DeleteOutlined,
  GlobalOutlined,
  LockOutlined,
  RobotOutlined
} from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { api } from '../services/api';
import { DigitalHuman } from '../types';

const { Title, Text, Paragraph } = Typography;
const { Search } = Input;
const { Option } = Select;

const DigitalHumanList: React.FC = () => {
  const navigate = useNavigate();
  const [digitalHumans, setDigitalHumans] = useState<DigitalHuman[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchText, setSearchText] = useState('');
  const [filter, setFilter] = useState<'all' | 'mine' | 'public'>('mine');
  const [deleteModalVisible, setDeleteModalVisible] = useState(false);
  const [selectedHuman, setSelectedHuman] = useState<DigitalHuman | null>(null);

  useEffect(() => {
    fetchDigitalHumans();
  }, [filter]);

  const fetchDigitalHumans = async () => {
    setLoading(true);
    try {
      let data: DigitalHuman[] = [];
      
      if (filter === 'mine') {
        const response = await api.get('/digital-humans/my/digital-humans');
        data = response.data.data;
      } else if (filter === 'public') {
        const response = await api.get('/digital-humans?public_only=true');
        data = response.data.data;
      } else {
        // 获取我的分身
        const mineResponse = await api.get('/digital-humans/my/digital-humans');
        const mine = mineResponse.data.data;
        // 获取公开分身
        const publicResponse = await api.get('/digital-humans?public_only=true');
        const publicOnes = publicResponse.data.data;
        // 合并并去重
        const all = [...mine, ...publicOnes.filter((p: DigitalHuman) => !mine.find((m: DigitalHuman) => m.id === p.id))];
        data = all;
      }
      
      setDigitalHumans(data);
    } catch (error) {
      message.error('获取AI分身列表失败');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!selectedHuman) return;
    
    try {
      await api.delete(`/digital-humans/${selectedHuman.id}`);
      message.success('删除成功');
      setDeleteModalVisible(false);
      fetchDigitalHumans();
    } catch (error) {
      message.error('删除失败');
    }
  };

  const showDeleteModal = (human: DigitalHuman) => {
    setSelectedHuman(human);
    setDeleteModalVisible(true);
  };

  const filteredHumans = digitalHumans.filter(human =>
    human.name.toLowerCase().includes(searchText.toLowerCase()) ||
    (human.description && human.description.toLowerCase().includes(searchText.toLowerCase()))
  );

  const getActions = (human: DigitalHuman) => {
    const actions = [
      <Button
        key="view"
        type="link"
        icon={<EyeOutlined />}
        onClick={() => navigate(`/digital-humans/${human.id}`)}
      >
        查看
      </Button>,
      <Button
        key="chat"
        type="primary"
        icon={<MessageOutlined />}
        onClick={() => navigate(`/digital-humans/${human.id}/chat`)}
      >
        对话
      </Button>
    ];

    // 如果是我的分身，添加编辑和删除按钮
    if (filter === 'mine' || filter === 'all') {
      // 这里需要判断是否是我的分身，暂时根据filter判断
      actions.push(
        <Button
          key="edit"
          type="link"
          icon={<EditOutlined />}
          onClick={() => navigate(`/digital-humans/${human.id}/edit`)}
        >
          编辑
        </Button>,
        <Button
          key="delete"
          type="link"
          danger
          icon={<DeleteOutlined />}
          onClick={() => showDeleteModal(human)}
        >
          删除
        </Button>
      );
    }

    return actions;
  };

  return (
    <div>
      <div style={{ marginBottom: 24, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Title level={2}>AI分身</Title>
        <Button 
          type="primary" 
          icon={<PlusOutlined />}
          onClick={() => navigate('/digital-humans/create')}
        >
          创建AI分身
        </Button>
      </div>

      <Space style={{ marginBottom: 24 }}>
        <Search
          placeholder="搜索AI分身"
          style={{ width: 300 }}
          onSearch={setSearchText}
          allowClear
        />
        <Select value={filter} onChange={setFilter} style={{ width: 120 }}>
          <Option value="mine">我的分身</Option>
          <Option value="public">公开分身</Option>
          <Option value="all">全部</Option>
        </Select>
      </Space>

      <Row gutter={[16, 16]}>
        {filteredHumans.map((human) => (
          <Col xs={24} sm={12} lg={8} xl={6} key={human.id}>
            <Card
              className="digital-human-card"
              cover={
                <div style={{ 
                  height: 120, 
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'white',
                  fontSize: 48
                }}>
                  <RobotOutlined />
                </div>
              }
              actions={getActions(human)}
            >
              <Card.Meta
                title={
                  <Space>
                    {human.name}
                    {human.is_public ? (
                      <Tag color="green" icon={<GlobalOutlined />}>
                        公开
                      </Tag>
                    ) : (
                      <Tag color="orange" icon={<LockOutlined />}>
                        私有
                      </Tag>
                    )}
                  </Space>
                }
                description={
                  <div>
                    {human.description && (
                      <Paragraph ellipsis={{ rows: 2 }}>
                        {human.description}
                      </Paragraph>
                    )}
                    <Space>
                      <Text type="secondary">查看: {human.view_count}</Text>
                    </Space>
                  </div>
                }
              />
            </Card>
          </Col>
        ))}
      </Row>

      {filteredHumans.length === 0 && !loading && (
        <div style={{ textAlign: 'center', padding: 48 }}>
          <Text type="secondary">暂无AI分身</Text>
        </div>
      )}

      <Modal
        title="删除AI分身"
        open={deleteModalVisible}
        onOk={handleDelete}
        onCancel={() => setDeleteModalVisible(false)}
        okText="删除"
        cancelText="取消"
        okButtonProps={{ danger: true }}
      >
        <p>确定要删除AI分身 "{selectedHuman?.name}" 吗？此操作不可撤销。</p>
      </Modal>
    </div>
  );
};

export default DigitalHumanList;