export type TabId = 'overview' | 'performance' | 'documents' | 'users' | 'keywords' | 'patterns' | 'badcases' | 'future' | 'rawlogs';

export interface BadCase {
  id: string;
  timestamp: string;
  model: string;
  latency_total: number;
  query: string;
  response: string;
  docs: string[];
  context_char_count: number;
  feedback_reason: string;
  category: 'A' | 'B' | 'C' | 'D';
  category_name: string;
  analysis: string;
  suggestion: string;
}

export interface Pattern {
  name: string;
  count: number;
  percentage: string;
  description: string;
  examples: string[];
}

export interface SessionLog {
  session_id: string;
  timestamp: string;
  user_id: string;
  query: string;
  feedback: number | null; // 1, -1, null
  latency_ms: number;
  model: string;
  full_json: any; 
}
