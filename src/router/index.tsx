// src/router.ts
import React, { lazy, ReactNode, Suspense } from 'react'; // 正确导入 Suspense

export interface RouteItem {
  key: string;
  title: string;
  element: ReactNode;
}

// 包装 lazy 组件，加上 Suspense fallback
const lazyLoad = (importFunc: () => Promise<{ default: React.ComponentType }>) => {
  const Component = lazy(importFunc);
  return (
    <Suspense fallback={<div style={{ padding: 20 }}>加载中...</div>}>
      <Component />
    </Suspense>
  );
};

// 懒加载页面组件
export const routeList: RouteItem[] = [
  {
    key: '/',
    title: '首页',
    element: lazyLoad(() => import('@/pages/Home')),
  },
  {
    key: '/about',
    title: '关于我们',
    element: lazyLoad(() => import('@/pages/About')),
  },
   
];

export const routeMap: Record<string, RouteItem> = Object.fromEntries(
  routeList.map((r) => [r.key, r])
);
