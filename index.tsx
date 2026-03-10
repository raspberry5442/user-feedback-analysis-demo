import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { 
  LayoutDashboard, Activity, FileText, Users, Hash, 
  MessageSquareWarning, SearchX, ArrowUpRight, Menu, Maximize, Minimize,
  XCircle, FileJson
} from 'lucide-react';
import { TabId } from './types';
import { 
  OverviewView, 
  PerformanceView, 
  DocumentsView,
  UsersView,
  KeywordsView,
  PatternsView, 
  BadCasesView, 
  RawLogsView, 
  FutureView 
} from './views';

// --- Main App Component ---

const App = () => {
  const [activeTab, setActiveTab] = useState<TabId>('overview');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isFullScreen, setIsFullScreen] = useState(false);

  const toggleFullScreen = () => {
    if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen();
        setIsFullScreen(true);
    } else {
        if (document.exitFullscreen) {
            document.exitFullscreen();
            setIsFullScreen(false);
        }
    }
  };

  const tabs: { id: TabId; label: string; icon: React.ReactNode }[] = [
    { id: 'overview', label: '数据概览', icon: <LayoutDashboard size={20} /> },
    { id: 'performance', label: '性能分析', icon: <Activity size={20} /> },
    { id: 'documents', label: '文档热度', icon: <FileText size={20} /> },
    { id: 'users', label: '用户行为', icon: <Users size={20} /> },
    { id: 'keywords', label: '问题热词', icon: <Hash size={20} /> },
    { id: 'patterns', label: '问题模式', icon: <SearchX size={20} /> },
    { id: 'badcases', label: '差评分析', icon: <MessageSquareWarning size={20} /> },
    { id: 'rawlogs', label: '原始日志', icon: <FileJson size={20} /> },
    { id: 'future', label: '二期规划', icon: <ArrowUpRight size={20} /> },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'overview': return <OverviewView />;
      case 'performance': return <PerformanceView />;
      case 'documents': return <DocumentsView />;
      case 'users': return <UsersView />;
      case 'keywords': return <KeywordsView />;
      case 'patterns': return <PatternsView />;
      case 'badcases': return <BadCasesView />;
      case 'rawlogs': return <RawLogsView />;
      case 'future': return <FutureView />;
      default: return <OverviewView />;
    }
  };

  return (
    <div className="min-h-screen flex bg-slate-900 text-slate-200 font-sans selection:bg-indigo-500/30">
      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-slate-950 border-r border-slate-800 transform transition-transform duration-300 ease-in-out ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'} md:relative md:translate-x-0`}>
        <div className="p-6 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
              <Activity className="text-white" size={20} />
            </div>
            <h1 className="text-lg font-bold text-slate-100 tracking-tight">RAG 复盘分析</h1>
          </div>
          <div className="flex items-center space-x-2">
            <button 
                onClick={toggleFullScreen} 
                className="text-slate-400 hover:text-white p-1 rounded hover:bg-slate-800 transition-colors hidden md:block"
                title="Toggle Fullscreen"
            >
                {isFullScreen ? <Minimize size={18} /> : <Maximize size={18} />}
            </button>
            <button onClick={() => setIsMobileMenuOpen(false)} className="md:hidden text-slate-400 hover:text-white">
                <XCircle size={24} />
            </button>
          </div>
        </div>
        <nav className="p-4 space-y-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                setActiveTab(tab.id);
                setIsMobileMenuOpen(false);
              }}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-base font-medium transition-all duration-200 ${
                activeTab === tab.id
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-900/50'
                  : 'text-slate-400 hover:bg-slate-900 hover:text-slate-200'
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
        </nav>
        <div className="absolute bottom-0 w-full p-6 border-t border-slate-800">
           <div className="text-xs text-slate-500">
             <p>数据源: poc_usage.db</p>
             <p className="mt-1">生成时间: 2026-01-29</p>
           </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto h-screen relative">
        {/* Mobile Header */}
        <div className="md:hidden flex items-center justify-between p-4 border-b border-slate-800 bg-slate-900/80 backdrop-blur sticky top-0 z-40">
           <span className="font-semibold">{tabs.find(t => t.id === activeTab)?.label}</span>
           <button onClick={() => setIsMobileMenuOpen(true)} className="p-2 text-slate-400">
             <Menu size={24} />
           </button>
        </div>

        <div className="p-6 lg:p-10 max-w-7xl mx-auto">
          <header className="mb-8">
            <h2 className="text-3xl font-bold text-white mb-2">{tabs.find(t => t.id === activeTab)?.label}</h2>
            <p className="text-slate-400">RAG POC 阶段效果评估与问题复盘报告</p>
          </header>

          {renderContent()}
        </div>
      </main>
    </div>
  );
};

const root = createRoot(document.getElementById('root')!);
root.render(<App />);
