// src/components/Sidebar.tsx
import React from 'react';
import { Menu, Layout } from 'antd';
import { useLocation, useNavigate } from 'react-router-dom';
import { routeList } from '@/router';

const { Sider } = Layout;

const Sidebar: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <Sider width={200} className="site-layout-background">
      <Menu
        mode="inline"
        theme='dark'
        selectedKeys={[location.pathname]}
        style={{ height: '100%', borderRight: 0 }}
        onClick={({ key }) => navigate(key)}
        items={routeList.map((route) => ({
          key: route.key,
          label: route.title,
        }))}
      />
    </Sider>
  );
};

export default Sidebar;
