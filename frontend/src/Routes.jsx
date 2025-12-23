import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import CodeSandbox from './pages/code-sandbox';
import SystemStatusCenter from './pages/system-status-center';
import PerformanceObservatory from './pages/performance-observatory';
import MemoryAnalyticsHub from './pages/memory-analytics-hub';
import Homepage from './pages/homepage';
import CommunityHub from './pages/community-hub';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<Homepage />} />
        <Route path="/code-sandbox" element={<CodeSandbox />} />
        <Route path="/system-status-center" element={<SystemStatusCenter />} />
        <Route path="/performance-observatory" element={<PerformanceObservatory />} />
        <Route path="/memory-analytics-hub" element={<MemoryAnalyticsHub />} />
        <Route path="/homepage" element={<Homepage />} />
        <Route path="/community-hub" element={<CommunityHub />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;
