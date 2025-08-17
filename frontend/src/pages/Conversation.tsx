import React, { useState, useEffect, useRef } from 'react';
import { 
  Card, 
  Input, 
  Button, 
  Typography, 
  Avatar, 
  Space, 
  message,
  Spin,
  Tag
} from 'antd';
import { 
  SendOutlined, 
  RobotOutlined, 
  UserOutlined,
  ArrowLeftOutlined,
  CopyOutlined,
  LikeOutlined,
  DislikeOutlined
} from '@ant-design/icons';
import { useParams, useNavigate } from 'react-router-dom';
import { api } from '../services/api';
import { DigitalHuman, Message as MessageType } from '../types';

const { Title, Text } = Typography;
const { TextArea } = Input;

const Conversation: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [digitalHuman, setDigitalHuman] = useState<DigitalHuman | null>(null);
  const [messages, setMessages] = useState<MessageType[]>([]);
  const [inputMessage, setInputMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [sending, setSending] = useState(false);
  const [conversationId, setConversationId] = useState<number | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (id) {
      fetchDigitalHuman();
    }
  }, [id]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const fetchDigitalHuman = async () => {
    setLoading(true);
    try {
      const humanResponse = await api.get(`/digital-humans/${id}`);
      const human = humanResponse.data.data;
      setDigitalHuman(human);
      
      // 创建新对话
      const conversationResponse = await api.post('/conversations', {
        digital_human_id: human.id,
        title: `与${human.name}的对话`
      });
      setConversationId(conversationResponse.data.data.id);
    } catch (error) {
      message.error('获取AI分身信息失败');
    } finally {
      setLoading(false);
    }
  };

  const sendMessage = async () => {
    if (!inputMessage.trim() || !conversationId || !digitalHuman) return;

    const userMessage: MessageType = {
      id: Date.now(),
      conversation_id: conversationId,
      digital_human_id: digitalHuman.id,
      role: 'user',
      content: inputMessage,
      created_at: new Date().toISOString()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setSending(true);

    try {
      const response = await api.post('/messages', {
        conversation_id: conversationId,
        digital_human_id: digitalHuman.id,
        content: inputMessage
      });

      if (response.data?.data?.ai_message) {
        setMessages(prev => [...prev, response.data.data.ai_message]);
      }
    } catch (error: any) {
      message.error(error.response?.data?.detail || '发送消息失败');
      // 移除用户消息
      setMessages(prev => prev.slice(0, -1));
    } finally {
      setSending(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const copyMessage = (content: string) => {
    navigator.clipboard.writeText(content);
    message.success('已复制到剪贴板');
  };

  if (loading) {
    return (
      <div className="loading-container">
        <Spin size="large" />
      </div>
    );
  }

  return (
    <div style={{ height: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* 顶部栏 */}
      <Card style={{ borderRadius: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Space>
            <Button 
              type="text" 
              icon={<ArrowLeftOutlined />}
              onClick={() => navigate(`/digital-humans/${id}`)}
            />
            <Avatar size="large" icon={<RobotOutlined />} />
            <div>
              <Title level={4} style={{ margin: 0 }}>
                {digitalHuman?.name}
              </Title>
              <Text type="secondary">
                {digitalHuman?.description}
              </Text>
            </div>
          </Space>
          {digitalHuman?.is_public && (
            <Tag color="green">公开</Tag>
          )}
        </div>
      </Card>

      {/* 消息区域 */}
      <div className="chat-messages">
        {messages.length === 0 ? (
          <div style={{ 
            textAlign: 'center', 
            padding: 48,
            color: '#999'
          }}>
            <RobotOutlined style={{ fontSize: 48, marginBottom: 16 }} />
            <div>开始与{digitalHuman?.name}对话吧！</div>
          </div>
        ) : (
          messages.map((message) => (
            <div
              key={message.id}
              className={`message ${message.role}`}
            >
              <Avatar 
                icon={message.role === 'user' ? <UserOutlined /> : <RobotOutlined />}
                style={{ marginRight: 12 }}
              />
              <div className="message-content">
                <div style={{ marginBottom: 4 }}>
                  <Text strong>
                    {message.role === 'user' ? '你' : digitalHuman?.name}
                  </Text>
                  <Text type="secondary" style={{ marginLeft: 8, fontSize: 12 }}>
                    {new Date(message.created_at).toLocaleTimeString()}
                  </Text>
                </div>
                <div style={{ whiteSpace: 'pre-wrap' }}>
                  {message.content}
                </div>
                {message.role === 'assistant' && (
                  <Space style={{ marginTop: 8 }}>
                    <Button
                      type="text"
                      size="small"
                      icon={<CopyOutlined />}
                      onClick={() => copyMessage(message.content)}
                    >
                      复制
                    </Button>
                    <Button
                      type="text"
                      size="small"
                      icon={<LikeOutlined />}
                    >
                      有帮助
                    </Button>
                    <Button
                      type="text"
                      size="small"
                      icon={<DislikeOutlined />}
                    >
                      无帮助
                    </Button>
                  </Space>
                )}
              </div>
            </div>
          ))
        )}
        <div ref={messagesEndRef} />
        {sending && (
          <div className="message assistant">
            <Avatar icon={<RobotOutlined />} style={{ marginRight: 12 }} />
            <div className="message-content">
              <Spin size="small" />
              <Text type="secondary" style={{ marginLeft: 8 }}>
                {digitalHuman?.name}正在思考...
              </Text>
            </div>
          </div>
        )}
      </div>

      {/* 输入区域 */}
      <div className="chat-input">
        <Space style={{ width: '100%' }}>
          <TextArea
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder={`输入消息与${digitalHuman?.name}对话...`}
            autoSize={{ minRows: 1, maxRows: 4 }}
            style={{ flex: 1 }}
          />
          <Button
            type="primary"
            icon={<SendOutlined />}
            onClick={sendMessage}
            loading={sending}
            disabled={!inputMessage.trim()}
          >
            发送
          </Button>
        </Space>
      </div>
    </div>
  );
};

export default Conversation;