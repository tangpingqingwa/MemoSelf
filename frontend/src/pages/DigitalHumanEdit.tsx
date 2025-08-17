import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Form,
  Input,
  Button,
  Card,
  Row,
  Col,
  Typography,
  Space,
  message,
  Spin,
  Divider,
  Select,
  Tag,
  InputNumber,
  Switch
} from 'antd';
import { ArrowLeftOutlined, SaveOutlined } from '@ant-design/icons';
import { api } from '../services/api';
import type { DigitalHuman } from '../types';

const { Title, Text } = Typography;
const { TextArea } = Input;
const { Option } = Select;

const DigitalHumanEdit: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);
  const [digitalHuman, setDigitalHuman] = useState<DigitalHuman | null>(null);

  useEffect(() => {
    if (id) {
      fetchDigitalHuman();
    }
  }, [id]);

  const fetchDigitalHuman = async () => {
    try {
      setInitialLoading(true);
      const response = await api.get(`/digital-humans/${id}`);
      const data = response.data.data;
      setDigitalHuman(data);
      
      // 设置表单初始值
      form.setFieldsValue({
        name: data.name,
        description: data.description,
        personality_traits: data.personality_traits || [],
        life_experiences: data.life_experiences || [],
        interests: data.interests || [],
        expertise: data.expertise || [],
        knowledge_base: data.knowledge_base,
        is_public: data.is_public
      });
    } catch (error) {
      message.error('获取AI分身信息失败');
    } finally {
      setInitialLoading(false);
    }
  };

  const onFinish = async (values: any) => {
    if (!id) return;
    
    setLoading(true);
    try {
      await api.put(`/digital-humans/${id}`, values);
      message.success('AI分身更新成功');
      navigate(`/digital-humans/${id}`);
    } catch (error) {
      message.error('更新失败');
    } finally {
      setLoading(false);
    }
  };

  const addTag = (field: string, value: string) => {
    const currentValues = form.getFieldValue(field) || [];
    if (value && !currentValues.includes(value)) {
      form.setFieldsValue({
        [field]: [...currentValues, value]
      });
    }
  };

  const removeTag = (field: string, tag: string) => {
    const currentValues = form.getFieldValue(field) || [];
    form.setFieldsValue({
      [field]: currentValues.filter((t: string) => t !== tag)
    });
  };

  if (initialLoading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
        <Spin size="large" />
      </div>
    );
  }

  return (
    <div style={{ padding: '24px', background: '#f5f5f5', minHeight: '100vh' }}>
      <Card>
        <div style={{ marginBottom: '24px' }}>
          <Space>
            <Button 
              icon={<ArrowLeftOutlined />} 
              onClick={() => navigate(`/digital-humans/${id}`)}
            >
              返回
            </Button>
            <Title level={2} style={{ margin: 0 }}>
              编辑AI分身
            </Title>
          </Space>
        </div>

        <Form
          form={form}
          layout="vertical"
          onFinish={onFinish}
          autoComplete="off"
        >
          <Row gutter={24}>
            <Col span={12}>
              <Form.Item
                label="分身名称"
                name="name"
                rules={[{ required: true, message: '请输入分身名称' }]}
              >
                <Input placeholder="给你的AI分身起个名字" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                label="公开状态"
                name="is_public"
                valuePropName="checked"
              >
                <Switch 
                  checkedChildren="公开" 
                  unCheckedChildren="私有" 
                />
                <div style={{ marginTop: '8px' }}>
                  <Text type="secondary">
                    公开的分身可以被其他用户发现和使用
                  </Text>
                </div>
              </Form.Item>
            </Col>
          </Row>

          <Form.Item
            label="描述"
            name="description"
            rules={[{ required: true, message: '请输入描述' }]}
          >
            <TextArea 
              rows={3} 
              placeholder="简要描述这个AI分身的特点和用途"
            />
          </Form.Item>

          <Divider orientation="left">性格特征</Divider>
          
          <Form.Item label="性格标签" name="personality_traits">
            <div>
              <div style={{ marginBottom: '8px' }}>
                <Input.Search
                  placeholder="添加性格标签（如：开朗、细心、幽默）"
                  onSearch={(value) => addTag('personality_traits', value)}
                  style={{ width: 300 }}
                />
              </div>
              <div>
                {form.getFieldValue('personality_traits')?.map((tag: string) => (
                  <Tag
                    key={tag}
                    closable
                    onClose={() => removeTag('personality_traits', tag)}
                    style={{ marginBottom: '8px' }}
                  >
                    {tag}
                  </Tag>
                ))}
              </div>
            </div>
          </Form.Item>

          <Divider orientation="left">经历和背景</Divider>
          
          <Form.Item label="生活经历" name="life_experiences">
            <div>
              <div style={{ marginBottom: '8px' }}>
                <Input.Search
                  placeholder="添加重要经历（如：留学经历、工作经历）"
                  onSearch={(value) => addTag('life_experiences', value)}
                  style={{ width: 300 }}
                />
              </div>
              <div>
                {form.getFieldValue('life_experiences')?.map((tag: string) => (
                  <Tag
                    key={tag}
                    closable
                    onClose={() => removeTag('life_experiences', tag)}
                    style={{ marginBottom: '8px' }}
                  >
                    {tag}
                  </Tag>
                ))}
              </div>
            </div>
          </Form.Item>

          <Divider orientation="left">兴趣和技能</Divider>
          
          <Form.Item label="兴趣爱好" name="interests">
            <div>
              <div style={{ marginBottom: '8px' }}>
                <Input.Search
                  placeholder="添加兴趣爱好（如：音乐、阅读、旅行）"
                  onSearch={(value) => addTag('interests', value)}
                  style={{ width: 300 }}
                />
              </div>
              <div>
                {form.getFieldValue('interests')?.map((tag: string) => (
                  <Tag
                    key={tag}
                    closable
                    onClose={() => removeTag('interests', tag)}
                    style={{ marginBottom: '8px' }}
                  >
                    {tag}
                  </Tag>
                ))}
              </div>
            </div>
          </Form.Item>

          <Form.Item label="专业技能" name="expertise">
            <div>
              <div style={{ marginBottom: '8px' }}>
                <Input.Search
                  placeholder="添加专业技能（如：编程、设计、写作）"
                  onSearch={(value) => addTag('expertise', value)}
                  style={{ width: 300 }}
                />
              </div>
              <div>
                {form.getFieldValue('expertise')?.map((tag: string) => (
                  <Tag
                    key={tag}
                    closable
                    onClose={() => removeTag('expertise', tag)}
                    style={{ marginBottom: '8px' }}
                  >
                    {tag}
                  </Tag>
                ))}
              </div>
            </div>
          </Form.Item>

          <Form.Item
            label="知识库"
            name="knowledge_base"
          >
            <TextArea 
              rows={6} 
              placeholder="添加更多关于这个AI分身的背景知识和信息，这将帮助AI更好地理解和回复"
            />
          </Form.Item>

          <Form.Item>
            <Space>
              <Button 
                type="primary" 
                htmlType="submit" 
                loading={loading}
                icon={<SaveOutlined />}
              >
                保存修改
              </Button>
              <Button onClick={() => navigate(`/digital-humans/${id}`)}>
                取消
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </Card>
    </div>
  );
};

export default DigitalHumanEdit;