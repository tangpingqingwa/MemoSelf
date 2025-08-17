export interface User {
  id: number;
  email: string;
  username: string;
  full_name?: string;
  bio?: string;
  avatar_url?: string;
  is_active: boolean;
  created_at: string;
}

export interface DigitalHuman {
  id: number;
  name: string;
  description?: string;
  personality_traits?: Record<string, any>;
  life_experiences?: Record<string, any>;
  interests?: Record<string, any>;
  expertise?: Record<string, any>;
  knowledge_base?: string;
  is_public: boolean;
  view_count: number;
  created_at: string;
  updated_at: string;
  system_prompt?: string;
}

export interface Conversation {
  id: number;
  user_id: number;
  digital_human_id: number;
  title: string;
  created_at: string;
  updated_at: string;
}

export interface Message {
  id: number;
  conversation_id: number;
  digital_human_id: number;
  role: 'user' | 'assistant';
  content: string;
  metadata?: Record<string, any>;
  created_at: string;
}

export interface UserProfile {
  id: number;
  user_id: number;
  age?: number;
  gender?: string;
  location?: string;
  occupation?: string;
  education?: string;
  languages?: string[];
  personality_type?: string;
  interests?: Record<string, any>;
  skills?: Record<string, any>;
  life_goals?: Record<string, any>;
  created_at: string;
  updated_at: string;
}

export interface AuthTokens {
  access_token: string;
  token_type: string;
}

export interface ApiResponse<T = any> {
  success: boolean;
  message: string;
  data?: T;
}

export interface LoginForm {
  username: string;
  password: string;
}

export interface RegisterForm {
  email: string;
  username: string;
  password: string;
  full_name?: string;
  bio?: string;
}

export interface DigitalHumanCreate {
  name: string;
  description?: string;
  personality_traits?: Record<string, any>;
  life_experiences?: Record<string, any>;
  interests?: Record<string, any>;
  expertise?: Record<string, any>;
  knowledge_base?: string;
  is_public: boolean;
}

export interface DigitalHumanUpdate {
  name?: string;
  description?: string;
  personality_traits?: Record<string, any>;
  life_experiences?: Record<string, any>;
  interests?: Record<string, any>;
  expertise?: Record<string, any>;
  knowledge_base?: string;
  is_public?: boolean;
}