import React, { useState, useMemo } from 'react';
import { ChevronRight, ChevronDown, X, Play, RefreshCw, Settings } from 'lucide-react';

// --- Components ---

export const Card: React.FC<{ children: React.ReactNode; className?: string; title?: string }> = ({ children, className, title }) => (
  <div className={`bg-slate-800 rounded-xl border border-slate-700 shadow-sm p-5 ${className}`}>
    {title && <h3 className="text-lg font-semibold text-slate-100 mb-4">{title}</h3>}
    {children}
  </div>
);

export const StatCard: React.FC<{ title: string; value: string | number; subtext?: string; icon: React.ReactNode; color?: string }> = ({ title, value, subtext, icon, color = 'text-indigo-400' }) => (
  <Card className="flex items-center space-x-4">
    <div className={`p-3 rounded-lg bg-slate-900/50 ${color}`}>{icon}</div>
    <div>
      <p className="text-sm text-slate-400 font-medium">{title}</p>
      <h4 className="text-2xl font-bold text-slate-100">{value}</h4>
      {subtext && <p className="text-xs text-slate-500 mt-1">{subtext}</p>}
    </div>
  </Card>
);

export const Badge: React.FC<{ type: 'A' | 'B' | 'C' | 'D' | string }> = ({ type }) => {
  const styles = {
    'A': 'bg-amber-500/10 text-amber-500 border-amber-500/20',
    'B': 'bg-red-500/10 text-red-500 border-red-500/20',
    'C': 'bg-blue-500/10 text-blue-500 border-blue-500/20',
    'D': 'bg-slate-500/10 text-slate-400 border-slate-500/20',
  };
  const defaultStyle = 'bg-indigo-500/10 text-indigo-500 border-indigo-500/20';
  
  return (
    <span className={`px-2 py-1 rounded-md text-xs font-medium border ${styles[type as keyof typeof styles] || defaultStyle}`}>
      {type}
    </span>
  );
};

// --- Playground Modal ---
export const PlaygroundModal = ({ isOpen, onClose, initialData }: { isOpen: boolean; onClose: () => void; initialData: any }) => {
  if (!isOpen) return null;
  const [params, setParams] = useState({
      query: initialData?.query || '',
      topK: 50,
      temperature: 0.7,
      rerank: true
  });
  const [isSimulating, setIsSimulating] = useState(false);

  const handleRun = () => {
      setIsSimulating(true);
      setTimeout(() => {
          setIsSimulating(false);
          alert("模拟运行完成！\n\n(这是一个演示界面，后端 API 未实际连接。在真实系统中，这里将调用 LLM 并返回修复后的结果。)");
      }, 1200);
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-slate-900 w-full max-w-2xl rounded-xl border border-slate-700 shadow-2xl flex flex-col max-h-[90vh]">
        <div className="flex justify-between items-center p-4 border-b border-slate-800 bg-slate-900/50">
             <h3 className="text-lg font-bold text-white flex items-center">
                <Settings className="mr-2 text-indigo-400" size={20}/>
                Playground / 调试控制台
             </h3>
             <button onClick={onClose} className="text-slate-400 hover:text-white transition-colors"><X size={24}/></button>
        </div>
        
        <div className="p-6 space-y-6 overflow-y-auto custom-scrollbar">
            <div className="bg-indigo-500/10 border border-indigo-500/20 rounded-lg p-3 text-xs text-indigo-300 flex items-start">
               <span className="mr-2 text-lg">🛠️</span>
               <span>当前正在调试 Bad Case ID: <span className="font-mono font-bold">{initialData?.id}</span>。您可以调整 Prompt 或参数来验证是否能修复该问题。</span>
            </div>

            <div className="space-y-2">
                <label className="text-sm font-medium text-slate-400">用户问题 (Query)</label>
                <textarea 
                    className="w-full h-24 bg-slate-950 border border-slate-700 rounded-lg p-3 text-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none resize-none font-mono text-sm"
                    value={params.query}
                    onChange={e => setParams({...params, query: e.target.value})}
                />
            </div>

            <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-400">Temperature (0-1)</label>
                    <div className="flex items-center space-x-3">
                        <input 
                            type="range" min="0" max="1" step="0.1"
                            className="flex-1 h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-indigo-500"
                            value={params.temperature}
                            onChange={e => setParams({...params, temperature: parseFloat(e.target.value)})}
                        />
                        <span className="w-12 text-center bg-slate-800 rounded py-1 text-xs font-mono text-slate-300">{params.temperature}</span>
                    </div>
                </div>
                 <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-400">Top K (1-100)</label>
                    <input 
                        type="number"
                        className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2 text-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none font-mono text-sm"
                        value={params.topK}
                        onChange={e => setParams({...params, topK: parseInt(e.target.value)})}
                    />
                </div>
            </div>

             <div className="flex items-center space-x-3 p-4 bg-slate-800/50 rounded-lg border border-slate-800">
                <input 
                    type="checkbox" 
                    id="rerank"
                    checked={params.rerank}
                    onChange={e => setParams({...params, rerank: e.target.checked})}
                    className="w-4 h-4 rounded border-slate-600 bg-slate-700 text-indigo-600 focus:ring-indigo-500"
                />
                <label htmlFor="rerank" className="text-sm text-slate-300 font-medium cursor-pointer select-none">启用 Rerank (重排序)</label>
            </div>
        </div>

        <div className="p-4 border-t border-slate-800 bg-slate-900/50 flex justify-end space-x-3 rounded-b-xl">
             <button onClick={onClose} className="px-4 py-2 text-sm text-slate-400 hover:text-white transition-colors hover:bg-slate-800 rounded-lg">取消</button>
             <button 
                onClick={handleRun}
                disabled={isSimulating}
                className="px-6 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium rounded-lg flex items-center transition-all shadow-lg shadow-indigo-500/20 disabled:opacity-70 disabled:cursor-not-allowed"
             >
                {isSimulating ? <RefreshCw className="animate-spin mr-2" size={16}/> : <Play className="mr-2 fill-current" size={16}/>}
                {isSimulating ? '模拟运行中...' : '运行测试 (Run)'}
             </button>
        </div>
      </div>
    </div>
  );
};

// --- Interactive Collapsible JSON Viewer ---

const JsonNode = ({ name, value, isLast, level, comments, defaultOpenKeys }: any) => {
    const isObject = value !== null && typeof value === 'object';
    const isArray = Array.isArray(value);
    const isEmpty = isObject && Object.keys(value).length === 0;
    
    // Determine if this node should be open by default
    // We check if the current key name is in our default list, or if it's the root level
    const shouldOpen = defaultOpenKeys.includes(name) || (level === 0 && !name); 
    const [isOpen, setIsOpen] = useState(shouldOpen);

    const toggle = (e: React.MouseEvent) => {
        e.stopPropagation();
        setIsOpen(!isOpen);
    };

    const comment = comments && comments[name] ? `// ${comments[name]}` : '';

    // Render primitives
    if (!isObject) {
        let valColor = 'text-emerald-400'; // string
        if (typeof value === 'number') valColor = 'text-amber-400';
        if (typeof value === 'boolean') valColor = 'text-rose-400';
        if (value === null) valColor = 'text-slate-500';

        return (
            <div className="hover:bg-slate-800/30 px-1 rounded flex items-baseline">
                <div>
                    <span className="text-indigo-300">{name}</span>: <span className={`${valColor} break-all whitespace-pre-wrap`}>{JSON.stringify(value)}</span>
                    {!isLast && <span className="text-slate-500">,</span>}
                </div>
                {comment && <span className="text-slate-500 italic text-xs ml-4 opacity-50 select-none flex-shrink-0">{comment}</span>}
            </div>
        );
    }

    // Render Objects/Arrays
    return (
        <div className="font-mono text-sm leading-relaxed">
             <div className="flex items-start hover:bg-slate-800/30 px-1 rounded cursor-pointer group" onClick={toggle}>
                <span className="mr-1 mt-0.5 text-slate-500 opacity-70 group-hover:opacity-100 w-4 flex justify-center flex-shrink-0">
                    {!isEmpty && (isOpen ? <ChevronDown size={12}/> : <ChevronRight size={12}/>)}
                </span>
                <span className="text-indigo-400 font-semibold">{name}</span>
                <span className="text-slate-500 mx-1">:</span>
                <span className="text-slate-400">
                    {isArray ? '[' : '{'}
                </span>
                {!isOpen && !isEmpty && <span className="text-slate-600 mx-1">...</span>}
                {!isOpen && (
                   <span className="text-slate-400">
                      {isArray ? ']' : '}'} {!isLast && ','}
                   </span>
                )}
                 {comment && <span className="text-slate-500 italic text-xs ml-4 opacity-50 select-none">{comment}</span>}
                 {!isOpen && !isEmpty && isArray && <span className="text-slate-700 text-xs ml-2">({value.length} items)</span>}
             </div>
             
             {isOpen && !isEmpty && (
                 <div className="pl-6 border-l border-slate-800/50 ml-2.5">
                     {Object.keys(value).map((key, idx, arr) => (
                         <JsonNode 
                            key={key} 
                            name={key} 
                            value={value[key]} 
                            isLast={idx === arr.length - 1} 
                            level={level + 1}
                            comments={comments}
                            defaultOpenKeys={defaultOpenKeys}
                         />
                     ))}
                 </div>
             )}

             {isOpen && (
                 <div className="pl-6 ml-2.5">
                     <span className="text-slate-400">{isArray ? ']' : '}'}</span>
                     {!isLast && <span className="text-slate-500">,</span>}
                 </div>
             )}
        </div>
    );
}

export const JsonViewer = ({ data, comments }: { data: any, comments?: Record<string, string> }) => {
    // Config: which keys to expand by default to reduce visual noise
    const defaultOpenKeys = ['meta', 'generation', 'response_text', 'metrics', 'feedback'];
    
    return (
        <div className="font-mono text-sm">
            {Object.keys(data).map((key, idx, arr) => (
                <JsonNode 
                    key={key}
                    name={key}
                    value={data[key]}
                    isLast={idx === arr.length - 1}
                    level={0}
                    comments={comments}
                    defaultOpenKeys={defaultOpenKeys}
                />
            ))}
        </div>
    );
};