import React, { useState } from 'react';
import { 
  Form, 
  Input, 
  Button, 
  Card, 
  message, 
  Typography, 
  Space, 
  Switch,
  Radio,
  Divider,
  Row,
  Col,
  Tabs
} from 'antd';
import { UserOutlined, RobotOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { api } from '../services/api';
import { DigitalHumanCreate as DigitalHumanCreateType } from '../types';

const { Title, Text } = Typography;
const { TextArea } = Input;
const { TabPane } = Tabs;

const DigitalHumanCreate: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [form] = Form.useForm();
  const navigate = useNavigate();

  const onFinish = async (values: any) => {
    setLoading(true);
    try {
      await api.post('/digital-humans', values);
      message.success('AI分身创建成功');
      navigate('/digital-humans');
    } catch (error: any) {
      message.error(error.response?.data?.detail || '创建失败');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-container">
      <Card>
        <Title level={2}>
          <RobotOutlined style={{ marginRight: 8 }} />
          创建AI分身
        </Title>
        <Text type="secondary">
          填写以下信息来创建你的AI分身，越详细的信息会让AI分身更加真实。
        </Text>

        <Form
          form={form}
          layout="vertical"
          onFinish={onFinish}
          style={{ marginTop: 24 }}
        >
          <Tabs defaultActiveKey="basic" type="card">
            <TabPane tab="基础信息" key="basic">
              <Row gutter={16}>
                <Col span={12}>
                  <Form.Item
                    name="name"
                    label="分身名称"
                    rules={[{ required: true, message: '请输入分身名称' }]}
                  >
                    <Input placeholder="给你的AI分身起个名字" />
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item
                    name="is_public"
                    label="公开设置"
                    valuePropName="checked"
                    initialValue={false}
                  >
                    <Space>
                      <Switch />
                      <Text>公开给其他用户</Text>
                    </Space>
                  </Form.Item>
                </Col>
              </Row>

              <Form.Item
                name="description"
                label="分身描述"
                rules={[{ required: true, message: '请输入分身描述' }]}
              >
                <TextArea 
                  rows={4}
                  placeholder="简单介绍一下这个AI分身是谁，有什么特点"
                />
              </Form.Item>
            </TabPane>

            <TabPane tab="性格特征" key="personality">
              <Form.Item
                name="personality_traits"
                label="性格特征"
              >
                <TextArea 
                  rows={8}
                  placeholder={`请描述性格特征，例如：
- 外向/内向：外向，喜欢社交
- 乐观/悲观：乐观积极
- 严谨/随意：做事认真严谨
- 耐心/急躁：有耐心，善于倾听
- 幽默感：喜欢开玩笑，幽默风趣
- 其他特点：善良、有同情心、有创造力等`}
                />
              </Form.Item>
            </TabPane>

            <TabPane tab="生活经历" key="experience">
              <Form.Item
                name="life_experiences"
                label="重要经历"
              >
                <TextArea 
                  rows={8}
                  placeholder={`请描述重要的人生经历，例如：
- 教育背景：毕业院校、专业、学习经历
- 工作经历：重要的工作经历和成就
- 生活经历：重要的生活事件和转折点
- 旅行经历：去过的地方，见闻和感受
- 特殊经历：特殊的技能学习、挑战克服等`}
                />
              </Form.Item>
            </TabPane>

            <TabPane tab="兴趣爱好" key="interests">
              <Form.Item
                name="interests"
                label="兴趣爱好"
              >
                <TextArea 
                  rows={6}
                  placeholder={`请描述兴趣爱好，例如：
- 运动健身：跑步、游泳、健身等
- 音乐艺术：喜欢的音乐类型、会演奏的乐器
- 阅读写作：喜欢的书籍、写作习惯
- 电影电视：喜欢的电影类型、电视剧
- 游戏娱乐：喜欢的游戏、娱乐活动
- 其他兴趣：烹饪、摄影、手工等`}
                />
              </Form.Item>
            </TabPane>

            <TabPane tab="专业技能" key="expertise">
              <Form.Item
                name="expertise"
                label="专业技能"
              >
                <TextArea 
                  rows={6}
                  placeholder={`请描述专业技能，例如：
- 编程技能：掌握的编程语言、技术栈
- 语言能力：掌握的语言、熟练程度
- 专业技能：专业领域的技能和经验
- 软技能：沟通能力、领导能力、团队协作
- 其他技能：设计、写作、演讲等`}
                />
              </Form.Item>
            </TabPane>

            <TabPane tab="知识背景" key="knowledge">
              <Form.Item
                name="knowledge_base"
                label="知识背景"
              >
                <TextArea 
                  rows={6}
                  placeholder="请描述知识背景，包括专业领域、学识背景、研究方向等，这些信息将帮助AI分身更好地回答相关问题。"
                />
              </Form.Item>
            </TabPane>
          </Tabs>

          <Divider />

          <Form.Item>
            <Space>
              <Button 
                type="primary" 
                htmlType="submit" 
                loading={loading}
                size="large"
              >
                创建AI分身
              </Button>
              <Button 
                onClick={() => navigate('/digital-humans')}
                size="large"
              >
                取消
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </Card>
    </div>
  );
};

export default DigitalHumanCreate;