// src/components/TabView.tsx
import React, { useEffect, useState } from 'react';
import { Tabs } from 'antd';
import { useLocation, useNavigate } from 'react-router-dom';
import { routeMap, RouteItem } from '@/router';

const { TabPane } = Tabs;

const TabView: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const [tabs, setTabs] = useState<RouteItem[]>([
    routeMap['/'], // 初始默认首页
  ]);
  const [activeKey, setActiveKey] = useState<string>('/');

  useEffect(() => {
    const path = location.pathname;
  
    // 如果 tabs 中已有当前 path，就不添加
    setTabs((prevTabs) => {
      if (prevTabs.find((tab) => tab.key === path)) {
        return prevTabs;
      }
  
      const matchedTab = routeMap[path];
      if (matchedTab) {
        return [...prevTabs, matchedTab];
      }
  
      return prevTabs; // 未匹配路由时不变
    });
  
    setActiveKey(path);
  }, [location.pathname]);

  const onChange = (key: string) => {
    setActiveKey(key);
    navigate(key);
  };

  const onEdit = (targetKey: string, action: 'add' | 'remove') => {
    if (action === 'remove') {
      const newTabs = tabs.filter((tab) => tab.key !== targetKey);
      setTabs(newTabs);

      if (activeKey === targetKey && newTabs.length > 0) {
        const nextKey = newTabs[newTabs.length - 1].key;
        setActiveKey(nextKey);
        navigate(nextKey);
      }
    }
  };

  return (
    <Tabs
      type="editable-card"
      hideAdd
      activeKey={activeKey}
      onChange={onChange}
      onEdit={onEdit as any}
    >
      {tabs.map((tab) => (
        <TabPane tab={tab.title} key={tab.key} closable={tab.key !== '/'}></TabPane>
      ))}
    </Tabs>
  );
};

export default TabView;
