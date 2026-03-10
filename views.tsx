import React, { useState } from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, Legend, ResponsiveContainer, 
  PieChart, Pie, Cell, AreaChart, Area, LabelList
} from 'recharts';
import { 
  Activity, FileText, MessageSquareWarning, SearchX, Lightbulb, ChevronRight, 
  ChevronDown, Filter, AlertCircle, CheckCircle2, Clock, Database, Search, 
  Zap, Target, FileJson, Terminal, Calendar, Cpu, AlignLeft, ShieldCheck, Server, User, Play
} from 'lucide-react';

import { MOCK_DATA } from './data';
import { SessionLog } from './types';
import { COLORS, CHART_COLORS, COMMON_TOOLTIP_STYLE } from './constants';
import { Card, StatCard, Badge, JsonViewer, PlaygroundModal } from './components';

export const OverviewView = () => {
  const { overview } = MOCK_DATA;
  const feedbackData = [
    { name: '好评 (点赞)', value: overview.positive_feedback, color: COLORS.success },
    { name: '差评 (点踩)', value: overview.negative_feedback, color: COLORS.danger },
    { name: '无反馈', value: overview.no_feedback, color: COLORS.textMuted },
  ];

  const rootCauseData = [
    { name: 'A-检索不到', value: 25 },
    { name: 'B-答错/幻觉', value: 35 },
    { name: 'C-格式问题', value: 20 },
    { name: 'D-超出范围', value: 28 },
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="总会话数" value={overview.total_sessions} icon={<Activity size={24} />} />
        <StatCard title="好评率" value={`${((overview.positive_feedback / (overview.positive_feedback + overview.negative_feedback)) * 100).toFixed(1)}%`} subtext={`${overview.positive_feedback} 好评 / ${overview.negative_feedback} 差评`} icon={<CheckCircle2 size={24} />} color="text-emerald-400" />
        <StatCard title="平均响应耗时" value={`${(overview.avg_latency / 1000).toFixed(2)}s`} subtext="P50 Latency" icon={<Clock size={24} />} color="text-indigo-400" />
        <StatCard title="多轮对话占比" value={`${(overview.multi_turn_rate * 100).toFixed(0)}%`} subtext={`多轮成功率: ${(overview.multi_turn_success_rate * 100).toFixed(0)}%`} icon={<MessageSquareWarning size={24} />} color="text-amber-400" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card title="用户反馈分布" className="h-[400px]">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart margin={{ top: 20, bottom: 20, left: 20, right: 20 }}>
              <Pie
                data={feedbackData}
                cx="50%"
                cy="50%"
                innerRadius={70}
                outerRadius={95}
                paddingAngle={2}
                dataKey="value"
                label={({ name, value }) => `${name}: ${value}`}
                stroke="#1e293b" 
                strokeWidth={3}
              >
                {feedbackData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <RechartsTooltip contentStyle={COMMON_TOOLTIP_STYLE} itemStyle={{color: '#f8fafc'}} />
              <Legend verticalAlign="bottom" height={36} iconType="square"/>
            </PieChart>
          </ResponsiveContainer>
        </Card>

        <Card title="差评根因分布 (Bad Case)" className="h-[400px]">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart margin={{ top: 20, bottom: 20, left: 20, right: 20 }}>
              <Pie
                data={rootCauseData}
                cx="50%"
                cy="50%"
                outerRadius={100}
                dataKey="value"
                label={({ name, percent }) => `${(percent * 100).toFixed(0)}%`}
                stroke="#1e293b" 
                strokeWidth={2}
              >
                {rootCauseData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={CHART_COLORS[index % CHART_COLORS.length]} />
                ))}
              </Pie>
              <RechartsTooltip contentStyle={COMMON_TOOLTIP_STYLE} itemStyle={{color: '#f8fafc'}} />
              <Legend verticalAlign="bottom" height={36} iconType="circle"/>
            </PieChart>
          </ResponsiveContainer>
        </Card>
      </div>
    </div>
  );
};

export const PerformanceView = () => {
  const { stages, percentiles } = MOCK_DATA.performance;

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
         <StatCard title="平均总耗时" value="3.35s" icon={<Clock size={24} />} />
         <StatCard title="大模型生成" value="2.1s" subtext="占比 62%" icon={<Zap size={24} />} color="text-emerald-400" />
         <StatCard title="向量检索" value="0.85s" icon={<Search size={24} />} color="text-blue-400" />
         <StatCard title="重排序 (Rerank)" value="0.28s" icon={<Filter size={24} />} color="text-purple-400" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card title="阶段耗时拆解 (平均值)" className="h-[400px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={stages} layout="vertical" margin={{ left: 0, right: 30, top: 10, bottom: 10 }} >
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" horizontal={false} vertical={true} />
              <XAxis type="number" unit="ms" stroke={COLORS.textMuted} tick={{fontSize: 12}} />
              <YAxis 
                dataKey="name" 
                type="category" 
                stroke={COLORS.textMuted} 
                width={100} 
                tick={{fontSize: 12, fill: '#94a3b8'}} 
                tickLine={false}
                axisLine={false}
              />
              <RechartsTooltip 
                contentStyle={COMMON_TOOLTIP_STYLE}
                itemStyle={{color: '#f8fafc'}}
                cursor={{fill: 'rgba(255,255,255,0.05)'}}
              />
              <Bar dataKey="value" fill={COLORS.primary} radius={[0, 4, 4, 0]} barSize={32}>
                 <LabelList dataKey="value" position="right" fill="#94a3b8" fontSize={12} formatter={(val: number) => `${val}ms`} />
                {stages.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <Card title="延迟分位分布 (ms)" className="h-[400px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={percentiles} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="metric" stroke={COLORS.textMuted} tick={{fontSize: 12}} />
              <YAxis stroke={COLORS.textMuted} tick={{fontSize: 12}} />
              <RechartsTooltip contentStyle={COMMON_TOOLTIP_STYLE} itemStyle={{color: '#f8fafc'}} />
              <Legend verticalAlign="top" height={36}/>
              <Area type="monotone" dataKey="total" stackId="1" stroke="#8884d8" fill="#8884d8" fillOpacity={0.6} name="总耗时 (Total)" />
              <Area type="monotone" dataKey="llm" stackId="2" stroke="#10b981" fill="#10b981" fillOpacity={0.6} name="模型生成 (LLM)" />
            </AreaChart>
          </ResponsiveContainer>
        </Card>
      </div>

      <Card title="详细性能指标表">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-slate-300">
            <thead className="text-xs uppercase bg-slate-700/50 text-slate-400">
              <tr>
                <th className="px-6 py-3">指标 (Metric)</th>
                <th className="px-6 py-3">问题改写</th>
                <th className="px-6 py-3">向量检索</th>
                <th className="px-6 py-3">重排序</th>
                <th className="px-6 py-3">模型生成</th>
                <th className="px-6 py-3 font-bold text-white">总耗时</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-700">
              {percentiles.map((p) => (
                <tr key={p.metric} className="hover:bg-slate-700/30">
                  <td className="px-6 py-4 font-medium text-indigo-400">{p.metric}</td>
                  <td className="px-6 py-4">{p.rewrite}</td>
                  <td className="px-6 py-4">{p.search}</td>
                  <td className="px-6 py-4">{p.rerank}</td>
                  <td className="px-6 py-4">{p.llm}</td>
                  <td className="px-6 py-4 font-bold text-white">{p.total}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};

export const DocumentsView = () => {
  const { top, cold_count, cold_list } = MOCK_DATA.documents;
  
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <StatCard title="被引用文档总数" value="342" icon={<FileText size={24} />} />
        <StatCard title="长尾/冷门文档 (引用=1)" value={cold_count} icon={<AlertCircle size={24} />} color="text-slate-400" />
      </div>

      <Card title="Top 10 热门文档 (High Frequency Docs)" className="h-[500px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={top} layout="vertical" margin={{ left: 10, right: 30, top: 10, bottom: 10 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" horizontal={false} vertical={true} />
            <XAxis type="number" stroke={COLORS.textMuted} tick={{fontSize: 12}} />
            <YAxis 
              dataKey="name" 
              type="category" 
              stroke={COLORS.textMuted} 
              width={200} 
              tick={{fontSize: 12, fill: '#94a3b8'}}
              tickLine={false}
              axisLine={false}
            />
            <RechartsTooltip 
               contentStyle={COMMON_TOOLTIP_STYLE}
               itemStyle={{color: '#f8fafc'}}
               cursor={{fill: 'rgba(255,255,255,0.05)'}}
            />
            <Bar dataKey="count" fill={COLORS.success} radius={[0, 4, 4, 0]} barSize={24} name="引用次数">
               <LabelList dataKey="count" position="right" fill="#94a3b8" fontSize={12} />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </Card>

      <Card title={`长尾/冷门文档列表 (Count=1) - Top 15 of ${cold_count}`} className="overflow-hidden">
        <p className="text-sm text-slate-500 mb-4">这些文档在近期会话中仅被引用了一次，建议审查是否过时或需要优化标题以增加召回率。</p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2 max-h-64 overflow-y-auto pr-2 custom-scrollbar">
          {cold_list.map((doc, idx) => (
            <div key={idx} className="flex items-center p-2 rounded bg-slate-900/50 border border-slate-800/50 hover:bg-slate-700/30 transition-colors">
              <FileText size={14} className="text-slate-500 mr-2 flex-shrink-0" />
              <span className="text-sm text-slate-400 truncate" title={doc}>{doc}</span>
            </div>
          ))}
          <div className="flex items-center justify-center p-2 text-sm text-slate-600 italic">
            ... 以及其他 {cold_count - cold_list.length} 个文档
          </div>
        </div>
      </Card>
    </div>
  );
};

export const UsersView = () => (
    <Card title="用户行为排名 (Top Users)">
        <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-slate-300">
                <thead className="bg-slate-900/50 text-slate-400">
                    <tr>
                        <th className="p-4">用户 (ID)</th>
                        <th className="p-4">提问数</th>
                        <th className="p-4">反馈率</th>
                        <th className="p-4">好评率 (Approval)</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-slate-700">
                    {MOCK_DATA.users.map(u => (
                        <tr key={u.id} className="hover:bg-slate-700/30">
                            <td className="p-4 font-medium text-white">{u.id}</td>
                            <td className="p-4">{u.queries}</td>
                            <td className="p-4">{u.feedback_rate}</td>
                            <td className="p-4 text-emerald-400">{u.approval_rate}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    </Card>
);

export const KeywordsView = () => (
    <Card title="Top 10 问题热词">
        <ResponsiveContainer width="100%" height={500}>
            <BarChart data={MOCK_DATA.keywords} layout="vertical" margin={{ left: 20 }}>
                 <CartesianGrid strokeDasharray="3 3" stroke="#334155" horizontal={false} vertical={true} />
                 <XAxis type="number" stroke={COLORS.textMuted} tick={{fontSize: 12}} />
                 <YAxis 
                    dataKey="name" 
                    type="category" 
                    stroke={COLORS.textMuted} 
                    width={60} 
                    tick={{fontSize: 12, fill: '#94a3b8'}}
                    tickLine={false}
                    axisLine={false}
                 />
                 <RechartsTooltip contentStyle={COMMON_TOOLTIP_STYLE} itemStyle={{color: '#f8fafc'}} cursor={{fill: 'rgba(255,255,255,0.05)'}} />
                 <Bar dataKey="value" fill="#8884d8" name="出现频次" radius={[0, 4, 4, 0]}>
                    <LabelList dataKey="value" position="right" fill="#94a3b8" fontSize={12} />
                    {MOCK_DATA.keywords.map((entry, index) => (
                       <Cell key={`cell-${index}`} fill={CHART_COLORS[index % CHART_COLORS.length]} />
                    ))}
                 </Bar>
            </BarChart>
        </ResponsiveContainer>
    </Card>
);

export const PatternsView = () => {
  const { intents, rewrite_needed } = MOCK_DATA.patterns;

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <StatCard title="问题清晰度评分" value={rewrite_needed.score} icon={<Lightbulb size={24} />} color="text-yellow-400" />
        <StatCard title="缺少上下文比例" value={rewrite_needed.missing_context} icon={<SearchX size={24} />} color="text-red-400" />
        <StatCard title="表达/语法问题" value={rewrite_needed.grammar_issues} icon={<MessageSquareWarning size={24} />} color="text-blue-400" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card title="用户提问意图分布">
          <ResponsiveContainer width="100%" height={300}>
            <PieChart margin={{ top: 20, bottom: 20, left: 20, right: 20 }}>
              <Pie
                data={intents}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                dataKey="count"
                label={({ name, percent }) => `${(percent * 100).toFixed(0)}%`}
                stroke="#1e293b" 
                strokeWidth={2}
              >
                {intents.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={CHART_COLORS[index % CHART_COLORS.length]} />
                ))}
              </Pie>
              <RechartsTooltip contentStyle={COMMON_TOOLTIP_STYLE} itemStyle={{color: '#f8fafc'}} />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </Card>

        <Card title="典型问题模式分类" className="overflow-hidden">
          <div className="space-y-4">
            {intents.map((intent, i) => (
              <div key={i} className="group p-3 rounded-lg bg-slate-900/40 hover:bg-slate-700/40 transition-colors">
                <div className="flex justify-between items-center mb-1">
                  <h4 className="text-slate-200 font-medium">{intent.name}</h4>
                  <span className="text-xs font-mono text-indigo-400">{intent.percentage}</span>
                </div>
                <p className="text-xs text-slate-500 mb-2">{intent.description}</p>
                <div className="flex flex-wrap gap-2">
                  {intent.examples.map((ex, j) => (
                    <span key={j} className="px-2 py-0.5 text-xs rounded bg-slate-800 text-slate-400 border border-slate-700">"{ex}"</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <Card title="系统优化建议">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded border border-emerald-500/20 bg-emerald-500/5">
                <h4 className="text-emerald-400 font-medium mb-2 flex items-center"><Zap size={16} className="mr-2"/> 增加改写 (Query Rewrite) 模块</h4>
                <p className="text-sm text-slate-400">数据显示 25% 的问题缺少必要的上下文（如“它挂了”指代不明），建议增加 LLM 前置改写步骤补全信息。</p>
            </div>
            <div className="p-4 rounded border border-indigo-500/20 bg-indigo-500/5">
                <h4 className="text-indigo-400 font-medium mb-2 flex items-center"><Database size={16} className="mr-2"/> 建立技术同义词库</h4>
                <p className="text-sm text-slate-400">技术术语混用现象较多（如 K8s vs Kubernetes, 挂了 vs Crash），建议在检索阶段增加术语扩展以提升召回率。</p>
            </div>
        </div>
      </Card>
    </div>
  );
};

export const BadCasesView = () => {
  const [filter, setFilter] = useState<'ALL' | 'A' | 'B' | 'C' | 'D'>('ALL');
  const [expandedId, setExpandedId] = useState<string | null>(null);
  
  // Playground State
  const [showPlayground, setShowPlayground] = useState(false);
  const [playgroundData, setPlaygroundData] = useState<any>(null);

  const openPlayground = (e: React.MouseEvent, item: any) => {
      e.stopPropagation();
      setPlaygroundData(item);
      setShowPlayground(true);
  };

  const filteredCases = filter === 'ALL' 
    ? MOCK_DATA.bad_cases 
    : MOCK_DATA.bad_cases.filter(c => c.category === filter);

  const filterLabels = {
      'ALL': '全部',
      'A': 'A-检索不到',
      'B': 'B-答错/幻觉',
      'C': 'C-格式问题',
      'D': 'D-超出范围'
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <PlaygroundModal isOpen={showPlayground} onClose={() => setShowPlayground(false)} initialData={playgroundData} />
      
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4 bg-slate-800 p-4 rounded-xl border border-slate-700">
        <h2 className="text-lg font-semibold text-slate-100 flex items-center">
          <Filter className="mr-2 text-indigo-400" size={20} /> 
          差评案例详细分析 
          <span className="ml-2 text-sm font-normal text-slate-500">({filteredCases.length} 条记录)</span>
        </h2>
        <div className="flex flex-wrap gap-2 justify-center">
          {(['ALL', 'A', 'B', 'C', 'D'] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                filter === f 
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/20' 
                : 'bg-slate-700 text-slate-400 hover:bg-slate-600 hover:text-slate-200'
              }`}
            >
              {filterLabels[f]}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        {filteredCases.map((item) => (
          <div key={item.id} className="bg-slate-800 rounded-xl border border-slate-700 overflow-hidden transition-all hover:border-slate-600">
            <div 
              className="p-4 cursor-pointer flex items-start justify-between"
              onClick={() => setExpandedId(expandedId === item.id ? null : item.id)}
            >
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-2">
                   <Badge type={item.category} />
                   <span className="text-slate-500 text-xs font-mono border border-slate-700 bg-slate-900 px-1.5 py-0.5 rounded">{item.id}</span>
                   <span className="text-slate-500 text-xs flex items-center"><Calendar size={12} className="mr-1"/> {item.timestamp.split(' ')[0]}</span>
                </div>
                <h3 className="text-sm font-medium text-slate-100 mb-1 flex items-center">
                    <span className="text-indigo-400 mr-2 font-bold">Q:</span> {item.query}
                </h3>
                <p className="text-sm text-red-400 flex items-center mt-2">
                    <MessageSquareWarning size={14} className="mr-1.5 flex-shrink-0" /> 
                    用户反馈: {item.feedback_reason}
                </p>
              </div>
              <div className="ml-4 flex items-center text-slate-500">
                <span className="text-xs mr-2 hidden md:inline-block px-2 py-1 rounded bg-slate-700">{item.category_name}</span>
                {expandedId === item.id ? <ChevronDown size={20} /> : <ChevronRight size={20} />}
              </div>
            </div>

            {expandedId === item.id && (
              <div className="px-4 pb-4 pt-0 border-t border-slate-700/50 bg-slate-900/30">
                 {/* Meta Info Bar */}
                <div className="flex flex-wrap items-center justify-between gap-4 py-3 border-b border-slate-800/50 mb-4 text-xs text-slate-400">
                  <div className="flex gap-4">
                      <div className="flex items-center"><Clock size={14} className="mr-1.5 text-slate-500"/> {item.timestamp}</div>
                      <div className="flex items-center"><Cpu size={14} className="mr-1.5 text-slate-500"/> Model: {item.model}</div>
                      <div className="flex items-center"><Zap size={14} className="mr-1.5 text-amber-500"/> Latency: {item.latency_total}ms</div>
                      <div className="flex items-center"><AlignLeft size={14} className="mr-1.5 text-blue-500"/> Context: {item.context_char_count} chars</div>
                  </div>
                  <button 
                    onClick={(e) => openPlayground(e, item)}
                    className="flex items-center px-3 py-1 bg-indigo-500/20 text-indigo-300 hover:bg-indigo-500/30 rounded border border-indigo-500/30 transition-colors"
                  >
                     <Play size={12} className="mr-1.5 fill-current"/>
                     重放调试 (Playground)
                  </button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div className="space-y-4">
                        <div>
                            <h4 className="text-xs uppercase text-slate-500 font-semibold mb-1">AI 回答 (Response)</h4>
                            <p className="text-sm text-slate-300 bg-slate-900 p-3 rounded border border-slate-800 leading-relaxed">{item.response}</p>
                        </div>
                        <div>
                            <h4 className="text-xs uppercase text-slate-500 font-semibold mb-1">召回文档 (Retrieved)</h4>
                            <div className="flex flex-wrap gap-2">
                                {item.docs.length > 0 ? item.docs.map((d, i) => (
                                    <span key={i} className="text-xs px-2 py-1 bg-slate-800 rounded border border-slate-700 text-indigo-300 flex items-center">
                                        <FileText size={12} className="mr-1"/> {d}
                                    </span>
                                )) : <span className="text-xs text-slate-600 italic">未召回文档</span>}
                            </div>
                        </div>
                    </div>
                    
                    <div className="space-y-4">
                        <div className="bg-indigo-900/10 p-4 rounded border border-indigo-500/10">
                            <h4 className="text-xs uppercase text-indigo-400 font-semibold mb-2 flex items-center"><Activity size={14} className="mr-1"/> 根因分析 (Root Cause)</h4>
                            <p className="text-sm text-slate-300 leading-relaxed">{item.analysis}</p>
                        </div>
                    </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export const RawLogsView = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedLog, setSelectedLog] = useState<SessionLog | null>(null);

  const logs = MOCK_DATA.raw_logs.filter(log => 
    log.query.toLowerCase().includes(searchTerm.toLowerCase()) || 
    log.session_id.includes(searchTerm) ||
    log.user_id.toLowerCase().includes(searchTerm.toLowerCase())
  );
  
  const logComments = {
    // Meta Data
    session_id: "会话唯一标识符 (Session ID)",
    timestamp: "会话发生的时间戳",
    user_id: "用户唯一标识符",
    model_version: "本次调用使用的大语言模型版本",
    system_tags: "系统内部标签，用于路由或过滤",
    
    // Request Details
    query: "用户的原始输入问题",
    history: "历史对话记录 (用于多轮对话)",
    parameters: "调用大模型时使用的生成参数",
    temperature: "温度，控制生成的多样性 (0-1)",
    top_k: "Top-K 抽样",
    rerank: "是否启用了重排序模块",

    // Retrieval Stage
    retrieval: "检索阶段的详细信息",
    total_hits: "向量数据库初步召回的文档总数",
    top_k_docs: "经过重排序后，最终传入模型的Top K个文档",
    id: "文档的唯一ID",
    title: "文档标题",
    score: "文档与问题的相关性分数 (越高越相关)",
    snippet: "从文档中提取的关键内容摘要",

    // Generation Stage
    generation: "大模型生成阶段的详细信息",
    response_text: "大模型生成的最终文本回答",
    finish_reason: "生成结束的原因 (通常为'stop')",
    usage: "Token (令牌) 使用情况统计",
    prompt_tokens: "输入给模型的上下文Token总数",
    completion_tokens: "模型生成的回答Token总数",
    
    // User Feedback
    feedback: "用户反馈数据 (1:好评, -1:差评)",
    comment: "用户填写的具体反馈内容或原因",

    // Performance Metrics
    metrics: "各阶段性能指标",
    latency_total_ms: "端到端的总耗时 (毫秒)",
    latency_retrieval_ms: "数据检索阶段耗时 (毫秒)",
    latency_llm_ms: "大模型推理生成耗时 (毫秒)"
  };

  const getBorderClass = (feedback: number | null) => {
      if (feedback === 1) return 'border-l-emerald-500';
      if (feedback === -1) return 'border-l-red-500';
      return 'border-l-slate-700';
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[calc(100vh-200px)]">
        
        <div className="lg:col-span-1 flex flex-col bg-slate-800 rounded-xl border border-slate-700 shadow-sm overflow-hidden">
           <div className="p-4 border-b border-slate-700 bg-slate-800">
              <h3 className="text-lg font-semibold text-slate-100 mb-3 flex items-center">
                <FileJson className="mr-2" size={20}/> 会话日志
              </h3>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-500" size={16} />
                <input 
                  type="text" 
                  placeholder="搜索 Session ID, User, Query..." 
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg pl-9 pr-3 py-2 text-sm text-slate-200 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
           </div>
           <div className="flex-1 overflow-y-auto custom-scrollbar">
              {logs.map(log => (
                <div 
                  key={log.session_id}
                  onClick={() => setSelectedLog(log)}
                  className={`p-4 border-b border-slate-700 cursor-pointer transition-all hover:bg-slate-700/50 
                    border-l-4 ${getBorderClass(log.feedback)}
                    ${selectedLog?.session_id === log.session_id ? 'bg-indigo-900/10' : ''}`}
                >
                   <div className="flex justify-between items-start mb-1">
                      <span className="text-sm font-mono text-slate-500 font-bold">{log.session_id}</span>
                      <span className="text-sm text-slate-500">{log.timestamp.split(' ')[1]}</span>
                   </div>
                   <div className="text-base text-slate-200 font-bold line-clamp-2 mb-2">{log.query}</div>
                   <div className="flex items-center justify-between">
                      <div className="flex space-x-2">
                        {log.feedback === 1 && <span className="px-2 py-0.5 rounded text-emerald-500 text-xs font-medium border border-emerald-500/20 flex items-center"><CheckCircle2 size={10} className="mr-1"/>好评</span>}
                        {log.feedback === -1 && <span className="px-2 py-0.5 rounded text-red-500 text-xs font-medium border border-red-500/20 flex items-center"><AlertCircle size={10} className="mr-1"/>差评</span>}
                      </div>
                      <span className="text-sm text-slate-500 font-mono">{log.latency_ms}ms</span>
                   </div>
                </div>
              ))}
              {logs.length === 0 && (
                <div className="p-8 text-center text-slate-500 text-sm">
                   未找到匹配日志
                </div>
              )}
           </div>
        </div>

        <div className="lg:col-span-2 bg-slate-900 rounded-xl border border-slate-700 shadow-inner flex flex-col overflow-hidden relative">
          {selectedLog ? (
             <div className="flex flex-col h-full">
                <div className="p-4 bg-slate-800 border-b border-slate-700 flex justify-between items-center flex-shrink-0">
                    <div>
                        <h3 className="text-base font-semibold text-slate-200 flex items-center">
                           <Terminal size={18} className="mr-2 text-indigo-400"/>
                           Log Details
                        </h3>
                        <p className="text-sm text-slate-500 mt-1 font-mono">{selectedLog.session_id} • {selectedLog.timestamp}</p>
                    </div>
                    <button 
                       className="px-3 py-1.5 text-xs bg-slate-700 hover:bg-slate-600 text-slate-200 rounded transition-colors border border-slate-600"
                       onClick={() => navigator.clipboard.writeText(JSON.stringify(selectedLog.full_json, null, 2))}
                    >
                       Copy Full JSON
                    </button>
                </div>
                
                <div className="flex-1 overflow-auto p-6 custom-scrollbar bg-[#0f172a]">
                  <div className="bg-[#0b1120] rounded-lg border border-slate-800/80 p-3 shadow-sm overflow-x-auto">
                    <JsonViewer 
                      data={selectedLog.full_json} 
                      comments={logComments}
                    />
                  </div>
                </div>
             </div>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-slate-600">
               <FileJson size={64} className="mb-4 opacity-50"/>
               <p className="text-lg font-medium">请在左侧选择一条会话日志</p>
               <p className="text-sm mt-2 opacity-70">查看深度解析的数据流</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export const FutureView = () => {
    const plans = [
        { 
          title: "1. 文档扩充：冷热双通道", 
          icon: <Database size={24} className="text-indigo-400" />,
          sections: [
              { label: "核心目标", text: "建立常态化的知识更新机制，分两路进行。", type: "issue" },
              { label: "执行方案", list: ["增量文档入库：新产品手册、政策文件定期流水线清洗入库。", "Bad Case 回填：针对检索不到的错题，人工撰写“QA对”（原子知识）入库，精准覆盖盲区。"], type: "solution" }
          ]
        },
        { 
          title: "2. 检索增强：混合检索", 
           icon: <Search size={24} className="text-emerald-400" />,
           sections: [
               { label: "核心目标", text: "解决“专有名词搜不到”的痛点。", type: "issue" },
               { label: "执行方案", list: ["同义词扩展：建立行业词库（如 KV=组态王），自动扩展查询词。", "混合检索 (Hybrid)：引入 BM25 关键词检索，弥补向量对精确匹配（如错误码）的短板。"], type: "solution" }
           ]
        },
        { 
          title: "3. 生成质量：重排序 (Rerank)", 
           icon: <Zap size={24} className="text-amber-400" />,
           sections: [
               { label: "核心目标", text: "提升上下文的相关性与准确度。", type: "issue" },
               { label: "执行方案", list: ["引入 Rerank：粗排召回 50 条 -> 精排选 5 条，排除干扰项。", "思维链 (CoT)：优化 Prompt，强制模型“思考步骤”并引用原文 ID，减少幻觉。"], type: "solution" }
           ]
        },
        { 
          title: "4. 格式兜底：鲁棒性工程", 
           icon: <ShieldCheck size={24} className="text-blue-400" />,
           sections: [
               { label: "核心目标", text: "保障输出格式的稳定性。", type: "issue" },
               { label: "执行方案", list: ["Few-Shot 提示：直接提供 JSON 样本给模型参考。", "代码兜底：不信任模型输出，使用 Regex/代码进行后处理修复。"], type: "solution" }
           ]
        },
    ];

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-in fade-in duration-500">
            {plans.map((item, i) => (
                <Card key={i} className="hover:border-indigo-500/30 transition-colors flex flex-col h-full">
                    <div className="flex items-center mb-5 pb-3 border-b border-slate-700/50">
                        <div className="p-3 bg-slate-900 rounded-lg border border-slate-700 shadow-inner mr-4">
                            {item.icon}
                        </div>
                        <h3 className="text-lg font-bold text-slate-100">{item.title}</h3>
                    </div>
                    
                    <div className="flex-1 space-y-4">
                        {item.sections.map((section, idx) => (
                            <div key={idx} className={`p-4 rounded-lg border ${ section.type === 'issue' ? 'bg-slate-900/40 border-slate-700/50' : 'bg-indigo-900/10 border-indigo-500/20' }`}>
                                <div className="flex items-center mb-2">
                                    {section.type === 'issue' ? ( <Target size={14} className="text-slate-500 mr-2" /> ) : ( <CheckCircle2 size={14} className="text-indigo-400 mr-2" /> )}
                                    <h4 className={`text-xs font-bold uppercase tracking-wider ${ section.type === 'issue' ? 'text-slate-500' : 'text-indigo-400' }`}>
                                        {section.label}
                                    </h4>
                                </div>
                                {section.list ? (
                                    <ul className="list-disc list-outside ml-4 space-y-1">
                                        {section.list.map((li, lIdx) => ( <li key={lIdx} className="text-sm text-slate-300 leading-relaxed pl-1">{li}</li> ))}
                                    </ul>
                                ) : (
                                    <p className="text-sm text-slate-400 leading-relaxed">{section.text}</p>
                                )}
                            </div>
                        ))}
                    </div>
                </Card>
            ))}
        </div>
    );
};