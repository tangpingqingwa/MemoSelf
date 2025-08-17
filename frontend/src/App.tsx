import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ConfigProvider, theme } from 'antd';
import zhCN from 'antd/locale/zh_CN';
import Layout from './components/Layout';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import DigitalHumanList from './pages/DigitalHumanList';
import DigitalHumanCreate from './pages/DigitalHumanCreate';
import DigitalHumanDetail from './pages/DigitalHumanDetail';
import DigitalHumanEdit from './pages/DigitalHumanEdit';
import Conversation from './pages/Conversation';
import TestPage from './pages/TestPage';
import { useAuthStore } from './store/authStore';
import './App.css';

const App: React.FC = () => {
  const { isAuthenticated, loading, fetchUser } = useAuthStore();

  useEffect(() => {
    fetchUser();
  }, [fetchUser]);

  if (loading) {
    return <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>加载中...</div>;
  }

  return (
    <ConfigProvider
      locale={zhCN}
      theme={{
        algorithm: theme.defaultAlgorithm,
        token: {
          colorPrimary: '#1890ff',
        },
      }}
    >
      <Router>
        <Routes>
          <Route path="/test" element={<TestPage />} />
          <Route 
            path="/login" 
            element={!isAuthenticated ? <Login /> : <Navigate to="/dashboard" />} 
          />
          <Route 
            path="/register" 
            element={!isAuthenticated ? <Register /> : <Navigate to="/dashboard" />} 
          />
          <Route 
            path="/" 
            element={isAuthenticated ? <Layout /> : <Navigate to="/login" />}
          >
            <Route index element={<Navigate to="/dashboard" />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="digital-humans" element={<DigitalHumanList />} />
            <Route path="digital-humans/create" element={<DigitalHumanCreate />} />
            <Route path="digital-humans/:id" element={<DigitalHumanDetail />} />
            <Route path="digital-humans/:id/edit" element={<DigitalHumanEdit />} />
            <Route path="digital-humans/:id/chat" element={<Conversation />} />
          </Route>
        </Routes>
      </Router>
    </ConfigProvider>
  );
};

export default App;