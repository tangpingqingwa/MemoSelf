# MemoSelf API 文档

## 概述

MemoSelf AI分身平台提供完整的RESTful API，支持用户认证、AI分身管理和对话功能。

## 基础信息

- **Base URL**: `http://localhost:8000`
- **API文档**: `http://localhost:8000/docs`
- **认证方式**: JWT Bearer Token

## 认证

### 登录
```http
POST /api/auth/login
Content-Type: application/json

{
  "username": "string",
  "password": "string"
}
```

### 注册
```http
POST /api/auth/register
Content-Type: application/json

{
  "username": "string",
  "email": "string",
  "password": "string"
}
```

### 获取当前用户
```http
GET /api/auth/me
Authorization: Bearer <token>
```

## 用户管理

### 获取用户信息
```http
GET /api/users/me
Authorization: Bearer <token>
```

### 更新用户信息
```http
PUT /api/users/me
Authorization: Bearer <token>
Content-Type: application/json

{
  "email": "string",
  "full_name": "string"
}
```

## AI分身管理

### 获取AI分身列表
```http
GET /api/digital-humans/
Authorization: Bearer <token>
```

### 创建AI分身
```http
POST /api/digital-humans/
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "string",
  "description": "string",
  "personality": "string",
  "background": "string",
  "interests": "string",
  "avatar_url": "string"
}
```

### 获取AI分身详情
```http
GET /api/digital-humans/{id}
Authorization: Bearer <token>
```

### 更新AI分身
```http
PUT /api/digital-humans/{id}
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "string",
  "description": "string",
  "personality": "string",
  "background": "string",
  "interests": "string",
  "avatar_url": "string"
}
```

### 删除AI分身
```http
DELETE /api/digital-humans/{id}
Authorization: Bearer <token>
```

## 对话管理

### 获取对话列表
```http
GET /api/conversations/
Authorization: Bearer <token>
```

### 创建对话
```http
POST /api/conversations/
Authorization: Bearer <token>
Content-Type: application/json

{
  "digital_human_id": "integer"
}
```

### 获取对话详情
```http
GET /api/conversations/{id}
Authorization: Bearer <token>
```

### 获取对话消息
```http
GET /api/conversations/{id}/messages
Authorization: Bearer <token>
```

## 消息管理

### 发送消息
```http
POST /api/messages/
Authorization: Bearer <token>
Content-Type: application/json

{
  "conversation_id": "integer",
  "content": "string"
}
```

### 获取消息历史
```http
GET /api/messages/conversation/{conversation_id}
Authorization: Bearer <token>
```

## 响应格式

### 成功响应
```json
{
  "code": 200,
  "message": "操作成功",
  "data": {}
}
```

### 错误响应
```json
{
  "detail": "错误信息"
}
```

## 数据模型

### User
```json
{
  "id": "integer",
  "username": "string",
  "email": "string",
  "full_name": "string",
  "created_at": "datetime",
  "updated_at": "datetime"
}
```

### DigitalHuman
```json
{
  "id": "integer",
  "name": "string",
  "description": "string",
  "personality": "string",
  "background": "string",
  "interests": "string",
  "avatar_url": "string",
  "user_id": "integer",
  "created_at": "datetime",
  "updated_at": "datetime"
}
```

### Conversation
```json
{
  "id": "integer",
  "user_id": "integer",
  "digital_human_id": "integer",
  "title": "string",
  "created_at": "datetime",
  "updated_at": "datetime"
}
```

### Message
```json
{
  "id": "integer",
  "conversation_id": "integer",
  "role": "string",
  "content": "string",
  "created_at": "datetime"
}
```

## 错误代码

| 状态码 | 说明 |
|--------|------|
| 200 | 成功 |
| 201 | 创建成功 |
| 400 | 请求参数错误 |
| 401 | 未认证 |
| 403 | 权限不足 |
| 404 | 资源不存在 |
| 422 | 数据验证失败 |
| 500 | 服务器内部错误 |

## 使用示例

### JavaScript/TypeScript
```javascript
// 登录获取token
const login = async (username, password) => {
  const response = await fetch('http://localhost:8000/api/auth/login', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ username, password }),
  });
  const data = await response.json();
  return data.access_token;
};

// 使用token访问API
const getDigitalHumans = async (token) => {
  const response = await fetch('http://localhost:8000/api/digital-humans/', {
    headers: {
      'Authorization': `Bearer ${token}`,
    },
  });
  return response.json();
};
```

### Python
```python
import requests

# 登录获取token
def login(username, password):
    response = requests.post('http://localhost:8000/api/auth/login', json={
        'username': username,
        'password': password
    })
    return response.json()['access_token']

# 使用token访问API
def get_digital_humans(token):
    response = requests.get('http://localhost:8000/api/digital-humans/', headers={
        'Authorization': f'Bearer {token}'
    })
    return response.json()
```

## WebSocket 实时通信

系统支持WebSocket实时对话：

```javascript
// 连接WebSocket
const ws = new WebSocket('ws://localhost:8000/ws/conversation/{conversation_id}?token={token}');

// 发送消息
ws.send(JSON.stringify({
  type: 'message',
  content: '你好'
}));

// 接收消息
ws.onmessage = (event) => {
  const data = JSON.parse(event.data);
  console.log('收到消息:', data);
};
```