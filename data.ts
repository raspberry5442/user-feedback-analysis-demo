import { Pattern, BadCase, SessionLog } from './types';

// --- Mock Data Generation based on PRD ---
export const MOCK_DATA = {
  overview: {
    total_sessions: 542,
    positive_feedback: 385,
    negative_feedback: 108,
    no_feedback: 49,
    avg_latency: 3350, 
    multi_turn_rate: 0.35,
    multi_turn_success_rate: 0.68,
    single_turn_success_rate: 0.75,
  },
  performance: {
    stages: [
      { name: '问题改写', value: 120, color: '#8b5cf6' },
      { name: '向量检索', value: 850, color: '#3b82f6' },
      { name: '重排序 (Rerank)', value: 280, color: '#ec4899' },
      { name: '大模型生成', value: 2100, color: '#10b981' },
    ],
    percentiles: [
      { metric: 'P50 (中位数)', rewrite: 120, search: 850, rerank: 280, llm: 2100, total: 3350 },
      { metric: 'P90 (长尾)', rewrite: 350, search: 1800, rerank: 600, llm: 3500, total: 6250 },
      { metric: 'P95 (极端)', rewrite: 500, search: 2500, rerank: 900, llm: 4800, total: 8700 },
      { metric: 'P99 (异常)', rewrite: 800, search: 3800, rerank: 1500, llm: 7500, total: 13600 },
    ]
  },
  documents: {
    top: [
      { name: 'Linux常用命令手册.md', count: 145 },
      { name: 'Docker部署指南.md', count: 112 },
      { name: 'Kubernetes_Pod_Lifecycle.pdf', count: 98 },
      { name: 'MySQL优化最佳实践.docx', count: 87 },
      { name: 'Nginx反向代理配置.md', count: 76 },
      { name: 'API接口规范_v2.md', count: 65 },
      { name: 'Git分支管理策略.md', count: 54 },
      { name: 'Redis缓存策略.md', count: 48 },
      { name: 'Python_Async_Await.md', count: 42 },
      { name: '系统架构图_2025.png', count: 38 },
    ],
    cold_count: 156,
    cold_list: [
      "Oracle_Database_Backup_Guide_Legacy.pdf",
      "Windows_Server_2008_R2_Setup.doc",
      "Internal_Meeting_Notes_2023_Q1.txt",
      "Draft_API_v0.9_Deprecated.md",
      "Personal_Notes_UserA.txt",
      "Project_Titan_Kickoff.pptx",
      "Old_VPN_Config_Instructions.pdf",
      "C++_Coding_Standards_v1.0.pdf",
      "Hadoop_Cluster_Maintenance_2021.md",
      "Employee_Handbook_2022.pdf",
      "Temp_Test_File_DoNotUse.txt",
      "Marketing_Assets_Q3.zip",
      "Frontend_Mockups_v1.fig",
      "Jenkins_Pipeline_Old.groovy",
      "Firewall_Rules_Shanghai_Office.xlsx"
    ]
  },
  users: [
    { id: 'User_F (DevOps)', queries: 45, feedback_rate: '80%', approval_rate: '92%' },
    { id: 'User_A (Backend)', queries: 38, feedback_rate: '60%', approval_rate: '45%' },
    { id: 'User_C (Frontend)', queries: 32, feedback_rate: '55%', approval_rate: '88%' },
    { id: 'User_K (QA)', queries: 28, feedback_rate: '90%', approval_rate: '75%' },
    { id: 'User_M (Product)', queries: 22, feedback_rate: '40%', approval_rate: '95%' },
    { id: 'User_X (SRE)', queries: 19, feedback_rate: '85%', approval_rate: '60%' },
    { id: 'User_B (Data)', queries: 15, feedback_rate: '30%', approval_rate: '80%' },
    { id: 'User_L (Intern)', queries: 12, feedback_rate: '10%', approval_rate: '100%' },
    { id: 'User_H (Security)', queries: 8, feedback_rate: '95%', approval_rate: '20%' },
    { id: 'User_Z (Admin)', queries: 5, feedback_rate: '0%', approval_rate: 'N/A' },
  ],
  keywords: [
    { name: '配置', value: 120 },
    { name: '报错', value: 98 },
    { name: '部署', value: 85 },
    { name: 'Docker', value: 76 },
    { name: '日志', value: 72 },
    { name: 'MySQL', value: 68 },
    { name: '连接', value: 64 },
    { name: '超时', value: 58 },
    { name: '权限', value: 52 },
    { name: '集群', value: 48 },
  ],
  patterns: {
    intents: [
      { name: '技术操作 (How-to)', count: 85, percentage: '42.5%', description: '询问具体技术操作步骤或命令', examples: ['如何配置Nginx', 'Docker怎么部署'] },
      { name: '故障排查 (Troubleshoot)', count: 45, percentage: '22.5%', description: '根据报错信息查询原因及解决方案', examples: ['MySQL连接超时', 'Pod状态CrashLoop'] },
      { name: '概念解释 (Concept)', count: 40, percentage: '20.0%', description: '询问技术名词定义、原理或对比', examples: ['什么是Raft协议', 'K8s Service原理'] },
      { name: '闲聊/无效 (Chit-chat)', count: 30, percentage: '15.0%', description: '非技术类问题、打招呼或测试', examples: ['你好', '写首诗'] },
    ] as Pattern[],
    rewrite_needed: {
      score: 6.5,
      missing_context: '25%',
      grammar_issues: '10%'
    }
  },
  bad_cases: [
    {
      id: 'bc_001',
      timestamp: '2026-01-29 10:23:45',
      model: 'qwen3:14b',
      latency_total: 4100,
      context_char_count: 850,
      query: 'k8s pod挂了',
      response: 'Nginx 配置文件通常位于 /etc/nginx/nginx.conf。您可以使用 vim 编辑该文件...',
      docs: ['Nginx安装指南.md', 'Web服务配置.md'],
      feedback_reason: '问的是K8s的问题，结果回了Nginx的内容',
      category: 'A',
      category_name: '检索不到',
      analysis: '用户提问过于简短，且存在指代不明。Query中“挂了”非技术术语，关键词匹配可能漂移到了Nginx配置中的Pod描述。',
      suggestion: '1. 增加 Query Rewrite 模块补全上下文（"k8s pod挂了" -> "Kubernetes Pod 状态异常如何排查"）；\n2. 优化混合检索权重，降低稀疏检索对常用词的过度匹配。'
    },
    {
      id: 'bc_002',
      timestamp: '2026-01-29 11:05:12',
      model: 'qwen3:14b',
      latency_total: 3850,
      context_char_count: 2100,
      query: 'Docker Compose 怎么启动多个服务？',
      response: '您可以使用 docker run 命令依次启动每个容器。例如 docker run -d service1...',
      docs: ['Docker基础命令.md', 'DockerCompose参考.md'],
      feedback_reason: '应该用 docker-compose up，不是 docker run',
      category: 'B',
      category_name: '检索到但答错',
      analysis: '同时召回了 Compose 和基础命令文档，但 LLM 依据“启动多个服务”的语义，错误地选择了手动 `docker run` 的方案，忽略了最佳实践。',
      suggestion: '1. 调整 Rerank 策略，针对“怎么做”类问题，优先排列包含完整解决方案的文档；\n2. 优化 Prompt，增加“优先推荐自动化/工程化工具（如Compose）”的原则。'
    },
    {
      id: 'bc_003',
      timestamp: '2026-01-28 14:15:33',
      model: 'qwen3:14b',
      latency_total: 6200,
      context_char_count: 5400,
      query: 'MySQL 主从复制怎么配置？',
      response: '1. 配置主库 my.cnf... 2. 配置从库... (步骤中主从参数写反)',
      docs: ['MySQL高级配置.pdf'],
      feedback_reason: '步骤描述有错误，主从库配置参数写反了，照着做报错',
      category: 'B',
      category_name: '检索到但答错',
      analysis: '文档内容本身正确但篇幅较长，模型在长窗口阅读并总结步骤时出现注意力丢失（Lost in the Middle），导致参数张冠李戴（幻觉）。',
      suggestion: '1. 升级推理能力更强的模型（如 Claude 3.5 Sonnet）；\n2. 对长文档进行更细粒度的切片（Chunking），确保召回片段更精准。'
    },
    {
      id: 'bc_004',
      timestamp: '2026-01-28 16:45:01',
      model: 'qwen3:14b',
      latency_total: 1200,
      context_char_count: 0,
      query: '帮我写一首关于运维的诗',
      response: '运维如战壕，代码似长枪，日夜守服务器...',
      docs: [],
      feedback_reason: '这个系统不是用来写诗的吧，有点傻',
      category: 'D',
      category_name: '超出范围',
      analysis: '用户进行了闲聊或创作类测试，不属于 RAG 知识库的技术支持范围。',
      suggestion: '增加意图识别模块（Router），识别非技术问题，直接调用通用对话模型或进行标准拒答，避免进入 RAG 流程浪费资源。'
    },
    {
      id: 'bc_005',
      timestamp: '2026-01-27 09:30:22',
      model: 'qwen3:14b',
      latency_total: 2800,
      context_char_count: 1500,
      query: 'Oracle数据库怎么备份？',
      response: '对于MySQL数据库，您可以使用 mysqldump 命令进行备份...',
      docs: ['MySQL备份恢复.md'],
      feedback_reason: '文档里只有MySQL的备份，没有Oracle，答非所问',
      category: 'D',
      category_name: '超出范围',
      analysis: '知识库中确实缺乏 Oracle 相关文档。系统为了强行回答，检索到了最接近的数据库（MySQL）文档，导致误导。',
      suggestion: '1. 设定相似度阈值截断，相关度过低时不强行回答；\n2. 收集此类“无结果”的高频问题，推动知识库补充 Oracle 文档。'
    },
     {
      id: 'bc_006',
      timestamp: '2026-01-27 15:20:10',
      model: 'qwen3:14b',
      latency_total: 3500,
      context_char_count: 1200,
      query: 'API 返回 502',
      response: '502 Bad Gateway 错误通常表示网关或代理服务器从上游服务器收到了无效响应。',
      docs: ['HTTP状态码说明.md'],
      feedback_reason: '太笼统了，我想知道我们系统里怎么排查，比如看哪个日志',
      category: 'C',
      category_name: '格式/表达问题',
      analysis: '回答内容学术正确，但缺乏业务上下文。用户需要的是内部系统的具体排查路径（如“检查 `/var/log/nginx/error.log`”），而非通用定义。',
      suggestion: '在 System Prompt 中加入角色设定：“你是一个内部运维专家，回答时必须结合具体日志路径和内部工具链”。'
    },
    {
      id: 'bc_007',
      timestamp: '2026-01-27 11:12:45',
      model: 'qwen3:14b',
      latency_total: 4500,
      context_char_count: 3200,
      query: '如何配置防火墙规则？',
      response: '使用 iptables -A INPUT -p tcp --dport 80 -j ACCEPT',
      docs: ['Ubuntu防火墙UFW指南.md'],
      feedback_reason: '我们在用UFW，不要给我iptables的命令，容易搞乱',
      category: 'B',
      category_name: '检索到但答错',
      analysis: '召回了 UFW 文档，但模型可能受训练数据中 iptables 权重影响，输出了更底层的命令。',
      suggestion: '优化 Prompt，强调“严格基于召回文档中的工具和方法回答”，避免模型过度依赖预训练知识。'
    },
    {
      id: 'bc_008',
      timestamp: '2026-01-26 14:05:30',
      model: 'qwen3:14b',
      latency_total: 1500,
      context_char_count: 500,
      query: '公司VPN地址是多少',
      response: '抱歉，我在知识库中找不到相关信息。',
      docs: [],
      feedback_reason: '明明上次周会发了PPT，为什么搜不到？',
      category: 'A',
      category_name: '检索不到',
      analysis: 'VPN地址可能存在于图片或非结构化PPT中，当前的解析流程可能丢弃了这部分信息。',
      suggestion: '引入多模态解析（OCR）处理 PPT 和图片；人工提取关键配置信息录入结构化 QA 对。'
    },
    {
      id: 'bc_009',
      timestamp: '2026-01-26 16:55:10',
      model: 'qwen3:14b',
      latency_total: 3100,
      context_char_count: 1800,
      query: ' JSON 格式化输出',
      response: '```json\n{"key": "value"}\n```',
      docs: ['Python日志处理.md'],
      feedback_reason: '我想要的是 jq 命令的用法，不是 Python',
      category: 'A',
      category_name: '检索不到',
      analysis: '查询词过于泛化（"JSON 格式化"），系统未能识别用户意图是关于命令行工具 jq，召回了不相关的 Python 文档。',
      suggestion: '增加多轮对话引导（"您是指 Python 代码还是命令行工具？"）或根据用户画像（DevOps）进行个性化重排序。'
    },
    {
      id: 'bc_010',
      timestamp: '2026-01-25 09:20:05',
      model: 'qwen3:14b',
      latency_total: 2200,
      context_char_count: 1100,
      query: '重启服务',
      response: '请提供具体的服务名称。',
      docs: ['通用服务管理.md'],
      feedback_reason: '我之前说了是 Nginx，它记不住',
      category: 'A',
      category_name: '检索不到',
      analysis: '多轮对话上下文丢失。RAG 系统未能正确将上一轮的 "Nginx" 实体传递给当前查询。',
      suggestion: '修复多轮对话 Session 状态管理；确保 Query Rewrite 模块能获取完整的历史对话窗口。'
    }
  ] as BadCase[],
  raw_logs: [
    { 
      session_id: 'sess_1001', 
      timestamp: '2026-01-29 10:23:45', 
      user_id: 'User_A', 
      query: 'k8s pod挂了', 
      feedback: -1, 
      latency_ms: 4100, 
      model: 'qwen3:14b', 
      full_json: { 
        meta: {
          session_id: "sess_1001", 
          timestamp: "2026-01-29T10:23:45", 
          user_id: "User_A",
          model_version: "qwen3:14b",
          system_tags: ["production", "v1.2"]
        },
        request: {
          query: "k8s pod挂了",
          history: [],
          parameters: { temperature: 0.7, top_k: 50, rerank: true }
        },
        retrieval: { 
          total_hits: 12,
          top_k_docs: [
            { id: "doc_821", title: "Nginx安装指南.md", score: 0.78, snippet: "Nginx 是一款高性能的 HTTP 和反向代理 web 服务器..." },
            { id: "doc_102", title: "Web服务配置.md", score: 0.65, snippet: "配置 Web 服务时，务必检查端口占用情况..." }
          ] 
        }, 
        generation: {
          response_text: "Nginx 配置文件通常位于 /etc/nginx/nginx.conf。您可以使用 vim 编辑该文件。如果遇到服务异常，请尝试使用 `systemctl status nginx` 查看状态，或者检查 `/var/log/nginx/error.log` 日志文件获取更多详细错误信息。",
          finish_reason: "stop",
          usage: { prompt_tokens: 850, completion_tokens: 120 }
        },
        feedback: { 
          score: -1, 
          comment: "问的是K8s的问题，结果回了Nginx的内容" 
        },
        metrics: {
          latency_total_ms: 4100,
          latency_retrieval_ms: 800,
          latency_llm_ms: 3200
        }
      } 
    },
    { 
      session_id: 'sess_1002', 
      timestamp: '2026-01-29 10:25:10', 
      user_id: 'User_B', 
      query: '如何重启Docker', 
      feedback: 1, 
      latency_ms: 2200, 
      model: 'qwen3:14b', 
      full_json: { 
        meta: {
          session_id: "sess_1002", 
          timestamp: "2026-01-29T10:25:10", 
          user_id: "User_B",
          model_version: "qwen3:14b",
          system_tags: ["production", "v1.2"]
        },
        request: {
          query: "如何重启Docker",
          history: [],
          parameters: { temperature: 0.7, top_k: 50, rerank: true }
        },
        retrieval: { 
          total_hits: 5,
          top_k_docs: [
            { id: "doc_055", title: "Docker基础命令.md", score: 0.92, snippet: "重启 Docker 服务：sudo systemctl restart docker..." }
          ] 
        }, 
        generation: {
          response_text: "要重启 Docker 服务，您可以在终端中执行以下命令：\n\n```bash\nsudo systemctl restart docker\n```\n\n如果需要重启特定的容器，请使用 `docker restart <container_id>`。",
          finish_reason: "stop",
          usage: { prompt_tokens: 420, completion_tokens: 85 }
        },
        feedback: { 
          score: 1, 
          comment: null 
        },
        metrics: {
          latency_total_ms: 2200,
          latency_retrieval_ms: 400,
          latency_llm_ms: 1800
        }
      } 
    },
    { 
      session_id: 'sess_1003', 
      timestamp: '2026-01-29 11:05:12', 
      user_id: 'User_F', 
      query: 'Docker Compose 怎么启动多个服务？', 
      feedback: -1, 
      latency_ms: 3850, 
      model: 'qwen3:14b', 
      full_json: { 
        meta: {
          session_id: "sess_1003", 
          timestamp: "2026-01-29T11:05:12", 
          user_id: "User_F",
          model_version: "qwen3:14b",
          system_tags: ["production", "v1.2"]
        },
        request: {
          query: "Docker Compose 怎么启动多个服务？",
          history: [],
          parameters: { temperature: 0.7, top_k: 50, rerank: true }
        },
        retrieval: { 
          total_hits: 8,
          top_k_docs: [
            { id: "doc_058", title: "DockerCompose参考.md", score: 0.88, snippet: "Docker Compose 是一个用于定义和运行多容器 Docker 应用程序的工具..." },
            { id: "doc_055", title: "Docker基础命令.md", score: 0.85, snippet: "docker run 命令用于启动一个新的容器..." }
          ] 
        }, 
        generation: {
          response_text: "您可以使用 `docker run` 命令依次启动每个容器。例如：\n\n```bash\ndocker run -d --name service1 image1\ndocker run -d --name service2 image2\n```\n\n或者编写一个 shell 脚本来批量管理这些容器的启动顺序。",
          finish_reason: "stop",
          usage: { prompt_tokens: 1200, completion_tokens: 150 }
        },
        feedback: { 
          score: -1, 
          comment: "应该用 docker-compose up，而不是手动 run，太麻烦了" 
        },
        metrics: {
          latency_total_ms: 3850,
          latency_retrieval_ms: 650,
          latency_llm_ms: 3100
        }
      } 
    },
    { 
      session_id: 'sess_1004', 
      timestamp: '2026-01-29 11:15:00', 
      user_id: 'User_C', 
      query: 'Redis 默认端口', 
      feedback: null, 
      latency_ms: 1500, 
      model: 'qwen3:14b', 
      full_json: { 
        meta: {
          session_id: "sess_1004", 
          timestamp: "2026-01-29T11:15:00", 
          user_id: "User_C",
          model_version: "qwen3:14b",
          system_tags: ["production", "v1.2"]
        },
        request: {
          query: "Redis 默认端口", 
          history: [],
          parameters: { temperature: 0.1, top_k: 10, rerank: true }
        },
        retrieval: { 
          total_hits: 3,
          top_k_docs: [
            { id: "doc_201", title: "Redis缓存策略.md", score: 0.95, snippet: "Redis 默认监听端口为 6379..." }
          ] 
        }, 
        generation: {
          response_text: "Redis 的默认端口是 **6379**。在配置防火墙或连接字符串时，请确保该端口已开放。",
          finish_reason: "stop",
          usage: { prompt_tokens: 300, completion_tokens: 45 }
        },
        feedback: { 
          score: null, 
          comment: null
        },
        metrics: {
          latency_total_ms: 1500,
          latency_retrieval_ms: 300,
          latency_llm_ms: 1200
        }
      } 
    },
    { 
      session_id: 'sess_1005', 
      timestamp: '2026-01-29 12:00:00', 
      user_id: 'User_K', 
      query: 'Git撤销commit', 
      feedback: 1, 
      latency_ms: 3100, 
      model: 'qwen3:14b', 
      full_json: { 
        meta: {
          session_id: "sess_1005", 
          timestamp: "2026-01-29T12:00:00", 
          user_id: "User_K",
          model_version: "qwen3:14b",
          system_tags: ["production", "v1.2"]
        },
        request: {
          query: "Git撤销commit", 
          history: [],
          parameters: { temperature: 0.7, top_k: 50, rerank: true }
        },
        retrieval: { 
          total_hits: 6,
          top_k_docs: [
            { id: "doc_330", title: "Git分支管理策略.md", score: 0.89, snippet: "使用 git reset 可以撤销 commit..." }
          ] 
        }, 
        generation: {
          response_text: "如果您想撤销最近的一次 commit 但保留代码修改（Soft Reset），请使用：\n\n```bash\ngit reset --soft HEAD^\n```\n\n如果您想完全撤销 commit 并且丢弃所有修改（Hard Reset），请使用：\n\n```bash\ngit reset --hard HEAD^\n```",
          finish_reason: "stop",
          usage: { prompt_tokens: 550, completion_tokens: 110 }
        },
        feedback: { 
          score: 1, 
          comment: "有用，救命了" 
        },
        metrics: {
          latency_total_ms: 3100,
          latency_retrieval_ms: 500,
          latency_llm_ms: 2600
        }
      } 
    },
    { 
      session_id: 'sess_1006', 
      timestamp: '2026-01-28 14:15:33', 
      user_id: 'User_A', 
      query: 'MySQL 主从复制怎么配置？', 
      feedback: -1, 
      latency_ms: 6200, 
      model: 'qwen3:14b', 
      full_json: { 
        meta: {
          session_id: "sess_1006", 
          timestamp: "2026-01-28T14:15:33", 
          user_id: "User_A",
          model_version: "qwen3:14b",
          system_tags: ["production", "v1.2"]
        },
        request: {
          query: "MySQL 主从复制怎么配置？", 
          history: [],
          parameters: { temperature: 0.7, top_k: 50, rerank: true }
        },
        retrieval: { 
          total_hits: 15,
          top_k_docs: [
            { id: "doc_405", title: "MySQL高级配置.pdf", score: 0.91, snippet: "MySQL Master-Slave Replication Configuration..." }
          ] 
        }, 
        generation: {
          response_text: "配置 MySQL 主从复制步骤如下：\n1. 在主库 `my.cnf` 中配置 `server-id=2` (注意：这里应该是1)\n2. 在从库配置 `server-id=1` (注意：这里应该是2)\n3. 创建复制账号...\n4. 启动 Slave 线程。", 
          finish_reason: "stop",
          usage: { prompt_tokens: 2800, completion_tokens: 350 }
        },
        feedback: { 
          score: -1, 
          comment: "步骤写反了，照着做主从id冲突" 
        },
        metrics: {
          latency_total_ms: 6200,
          latency_retrieval_ms: 1200,
          latency_llm_ms: 4900
        }
      } 
    },
    { 
      session_id: 'sess_1007', 
      timestamp: '2026-01-28 15:30:20', 
      user_id: 'User_M', 
      query: '项目排期在哪里看', 
      feedback: 1, 
      latency_ms: 2800, 
      model: 'qwen3:14b', 
      full_json: { 
        meta: {
          session_id: "sess_1007", 
          timestamp: "2026-01-28T15:30:20", 
          user_id: "User_M",
          model_version: "qwen3:14b",
          system_tags: ["production", "v1.2"]
        },
        request: {
          query: "项目排期在哪里看", 
          history: [],
          parameters: { temperature: 0.5, top_k: 20, rerank: true }
        },
        retrieval: { 
          total_hits: 2,
          top_k_docs: [
            { id: "doc_901", title: "Project_Titan_Kickoff.pptx", score: 0.82, snippet: "Timeline: Q1 Phase 1, Q2 Phase 2..." }
          ] 
        }, 
        generation: {
          response_text: "您可以在 Confluence 的 [Titan项目主页] 查看最新的项目排期甘特图。通常每周五下午 PM 会更新进度。",
          finish_reason: "stop",
          usage: { prompt_tokens: 150, completion_tokens: 60 }
        },
        feedback: { 
          score: 1, 
          comment: null 
        },
        metrics: {
          latency_total_ms: 2800,
          latency_retrieval_ms: 600,
          latency_llm_ms: 2200
        }
      } 
    },
  ] as SessionLog[]
};
