import axios, { AxiosInstance } from 'axios';
import { AuthTokens, LoginForm, RegisterForm, ApiResponse } from '../types';

class ApiService {
  private api: AxiosInstance;
  private token: string | null = null;

  constructor() {
    this.api = axios.create({
      baseURL: '/api',
      timeout: 10000,
    });

    // 从localStorage加载token
    this.loadToken();

    // 请求拦截器
    this.api.interceptors.request.use(
      (config) => {
        if (this.token) {
          config.headers.Authorization = `Bearer ${this.token}`;
        }
        return config;
      },
      (error) => {
        return Promise.reject(error);
      }
    );

    // 响应拦截器
    this.api.interceptors.response.use(
      (response) => response,
      (error) => {
        if (error.response?.status === 401) {
          this.logout();
        }
        return Promise.reject(error);
      }
    );
  }

  private loadToken(): void {
    const token = localStorage.getItem('token');
    if (token) {
      this.token = token;
    }
  }

  private saveToken(token: string): void {
    this.token = token;
    localStorage.setItem('token', token);
  }

  private removeToken(): void {
    this.token = null;
    localStorage.removeItem('token');
  }

  // 认证相关
  async login(data: LoginForm): Promise<AuthTokens> {
    const formData = new FormData();
    formData.append('username', data.username);
    formData.append('password', data.password);

    const response = await this.api.post<AuthTokens>('/auth/login', formData);
    this.saveToken(response.data.access_token);
    return response.data;
  }

  async register(data: RegisterForm): Promise<ApiResponse> {
    const response = await this.api.post<ApiResponse>('/auth/register', data);
    return response.data;
  }

  async getCurrentUser(): Promise<any> {
    const response = await this.api.get('/auth/me');
    return response.data;
  }

  logout(): void {
    this.removeToken();
    window.location.href = '/login';
  }

  // AI分身相关
  async getDigitalHumans(params?: { public_only?: boolean }): Promise<any[]> {
    const response = await this.api.get('/digital-humans', { params });
    return response.data;
  }

  async getDigitalHuman(id: number): Promise<any> {
    const response = await this.api.get(`/digital-humans/${id}`);
    return response.data;
  }

  async createDigitalHuman(data: any): Promise<ApiResponse> {
    const response = await this.api.post<ApiResponse>('/digital-humans', data);
    return response.data;
  }

  async updateDigitalHuman(id: number, data: any): Promise<ApiResponse> {
    const response = await this.api.put<ApiResponse>(`/digital-humans/${id}`, data);
    return response.data;
  }

  async deleteDigitalHuman(id: number): Promise<ApiResponse> {
    const response = await this.api.delete<ApiResponse>(`/digital-humans/${id}`);
    return response.data;
  }

  async getMyDigitalHumans(): Promise<any[]> {
    const response = await this.api.get('/digital-humans/my/digital-humans');
    return response.data;
  }

  // 对话相关
  async getConversations(): Promise<any[]> {
    const response = await this.api.get('/conversations');
    return response.data;
  }

  async getConversation(id: number): Promise<any> {
    const response = await this.api.get(`/conversations/${id}`);
    return response.data;
  }

  async createConversation(data: any): Promise<ApiResponse> {
    const response = await this.api.post<ApiResponse>('/conversations', data);
    return response.data;
  }

  async updateConversation(id: number, title: string): Promise<ApiResponse> {
    const response = await this.api.put<ApiResponse>(`/conversations/${id}`, { title });
    return response.data;
  }

  async deleteConversation(id: number): Promise<ApiResponse> {
    const response = await this.api.delete<ApiResponse>(`/conversations/${id}`);
    return response.data;
  }

  // 消息相关
  async getConversationMessages(conversationId: number): Promise<any[]> {
    const response = await this.api.get(`/messages/conversation/${conversationId}`);
    return response.data;
  }

  async sendMessage(data: any): Promise<ApiResponse> {
    const response = await this.api.post<ApiResponse>('/messages', data);
    return response.data;
  }

  // 用户相关
  async updateUser(data: any): Promise<ApiResponse> {
    const response = await this.api.put<ApiResponse>('/users/me', data);
    return response.data;
  }

  isAuthenticated(): boolean {
    return !!this.token;
  }

  getToken(): string | null {
    return this.token;
  }
}

export const apiService = new ApiService();
export const api = apiService;