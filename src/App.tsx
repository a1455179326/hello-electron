// src/App.tsx
import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import { Layout } from 'antd';
import Sidebar from '@/components/Sidebar';
import TabView from '@/components/TabView';
import { routeList } from '@/router';

const { Content } = Layout;

const App: React.FC = () => {
  return (
      <Layout style={{ minHeight: '100vh' }}>
        <Sidebar />
        <Layout>
          <Content style={{ margin: '16px' }}>
            <TabView />
            <Routes>
              {routeList.map((route) => (
                <Route key={route.key} path={route.key} element={route.element} />
              ))}
            </Routes>
          </Content>
        </Layout>
      </Layout>
  );
};

export default App;
