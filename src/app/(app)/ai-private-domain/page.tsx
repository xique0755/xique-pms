'use client';

import { useState } from 'react';
import {
  BookOpen,
  FileText,
  Plus,
  Search,
  Edit3,
  Trash2,
  Eye,
  Upload,
  FolderPlus,
  CheckCircle2,
  Clock,
  Sparkles,
  RefreshCw,
  Download,
  Settings,
  TrendingUp,
  Heart,
  Star,
  Zap,
  ChevronRight,
  MoreVertical,
  Image as ImageIcon,
  Hash,
  X,
} from 'lucide-react';

// --- Types ---
interface KnowledgeDoc {
  id: string;
  name: string;
  alias: string;
  category: string;
  status: '处理完成' | '处理中' | '待处理';
  type: '已人工处理' | '未人工处理';
  updatedAt: string;
}

interface XiaohongshuPost {
  id: string;
  title: string;
  content: string;
  tags: string[];
  style: string;
  generatedAt: string;
}

// --- Mock Data ---
const mockDocs: KnowledgeDoc[] = [
  { id: '1', name: '酒店服务标准手册.docx', alias: '服务标准', category: '住宿', status: '处理完成', type: '已人工处理', updatedAt: '2026-07-08 14:30' },
  { id: '2', name: '餐饮菜品介绍.docx', alias: '菜品介绍', category: '餐饮', status: '处理完成', type: '已人工处理', updatedAt: '2026-07-07 10:15' },
  { id: '3', name: '入住流程指南.docx', alias: '入住流程', category: '住宿', status: '处理完成', type: '未人工处理', updatedAt: '2026-07-06 16:45' },
  { id: '4', name: '周边旅游攻略.docx', alias: '旅游攻略', category: '默认', status: '处理完成', type: '未人工处理', updatedAt: '2026-07-05 09:20' },
  { id: '5', name: '常见问题FAQ.docx', alias: 'FAQ', category: '默认', status: '处理中', type: '未人工处理', updatedAt: '2026-07-04 11:00' },
  { id: '6', name: '会员权益说明.docx', alias: '会员权益', category: '住宿', status: '处理完成', type: '已人工处理', updatedAt: '2026-07-03 15:30' },
];

const categories = ['全部', '住宿', '餐饮', '默认'];

const writingStyles = [
  { id: 'emotional', name: '情绪共鸣型', desc: '侧重设施、卫生、服务', words: '100-150字', cost: 50, enabled: true },
  { id: 'discovery', name: '宝藏发现型', desc: '侧重餐饮、环境、设施', words: '150-200字', cost: 50, enabled: true },
  { id: 'atmosphere', name: '氛围描写型', desc: '侧重环境、卫生、服务、价格', words: '100-109字', cost: 50, enabled: false },
  { id: 'practical', name: '干货整合型', desc: '侧重全部', words: '300-500字', cost: 50, enabled: false },
];

const mockPosts: XiaohongshuPost[] = [
  {
    id: '1',
    title: '度假惊喜 | 美到失语了',
    content: '推开房门的那一刻，整个人都惊呆了！落地窗外就是无敌海景，房间里的每一个细节都透着用心。浴缸正对着大海，泡着澡看日落，这才是度假该有的样子啊！\n\n早餐也是惊喜，现磨咖啡+手作面包，还有本地特色小吃。管家服务超贴心，提前问了我们的偏好，准备了惊喜布置。\n\n姐妹们冲就对了！',
    tags: ['#酒店推荐', '#度假', '#海景房', '#旅行日记', '#宝藏酒店'],
    style: '情绪共鸣型',
    generatedAt: '2026-07-10 10:30',
  },
  {
    id: '2',
    title: '藏在山里的宝藏民宿',
    content: '被朋友安利来的，果然没让我失望！民宿藏在半山腰，四周都是竹林，空气好到不想走。\n\n房间是日式侘寂风，木质家具+棉麻床品，睡感一流。最爱那个露台，晚上躺着看星星，太治愈了。\n\n老板做的早餐超好吃，都是当地食材。下午还能去茶园采茶，体验感拉满！',
    tags: ['#民宿推荐', '#山间度假', '#周末去哪儿', '#治愈系旅行'],
    style: '宝藏发现型',
    generatedAt: '2026-07-09 15:20',
  },
];

// --- Components ---
function KnowledgeBase() {
  const [activeCategory, setActiveCategory] = useState('全部');
  const [searchQuery, setSearchQuery] = useState('');
  const [docs, setDocs] = useState<KnowledgeDoc[]>(mockDocs);

  const filteredDocs = docs.filter((doc) => {
    const matchCategory = activeCategory === '全部' || doc.category === activeCategory;
    const matchSearch = doc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.alias.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCategory && matchSearch;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-[var(--text-primary)]">知识库</h2>
          <p className="text-sm text-[var(--text-secondary)] mt-1">
            管理酒店运营文档，为 AI 提供专业知识支撑
          </p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-[#D4A853] text-white rounded-lg hover:opacity-90 transition-opacity">
          <Upload size={16} />
          上传文档
        </button>
      </div>

      <div className="flex gap-6">
        {/* Left: Categories */}
        <div className="w-48 shrink-0">
          <div className="glass-card rounded-xl p-4">
            <h3 className="text-sm font-medium text-[var(--text-secondary)] mb-3">文档分类</h3>
            <div className="space-y-1">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                    activeCategory === cat
                      ? 'bg-blue-500/10 text-blue-400'
                      : 'text-[var(--text-secondary)] hover:bg-white/5'
                  }`}
                >
                  {cat}
                </button>
              ))}
              <button className="w-full text-left px-3 py-2 rounded-lg text-sm text-[var(--text-secondary)] hover:bg-white/5 flex items-center gap-2">
                <FolderPlus size={14} />
                新增分类
              </button>
            </div>
          </div>
        </div>

        {/* Right: Documents */}
        <div className="flex-1">
          {/* Search */}
          <div className="flex items-center gap-3 mb-4">
            <div className="flex-1 relative">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-secondary)]" />
              <input
                type="text"
                placeholder="搜索知识库..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-white/5 border border-white/10 rounded-lg text-sm text-white placeholder:text-[var(--text-secondary)] focus:outline-none focus:border-blue-500/50"
              />
            </div>
          </div>

          {/* Table */}
          <div className="glass-card rounded-xl overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="text-left px-4 py-3 text-sm font-medium text-[var(--text-secondary)]">知识库名称</th>
                  <th className="text-left px-4 py-3 text-sm font-medium text-[var(--text-secondary)]">文件别名</th>
                  <th className="text-left px-4 py-3 text-sm font-medium text-[var(--text-secondary)]">状态</th>
                  <th className="text-left px-4 py-3 text-sm font-medium text-[var(--text-secondary)]">文档类型</th>
                  <th className="text-left px-4 py-3 text-sm font-medium text-[var(--text-secondary)]">更新时间</th>
                  <th className="text-left px-4 py-3 text-sm font-medium text-[var(--text-secondary)]">操作</th>
                </tr>
              </thead>
              <tbody>
                {filteredDocs.map((doc) => (
                  <tr key={doc.id} className="border-b border-white/5 hover:bg-white/[0.02]">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <FileText size={16} className="text-blue-400" />
                        <span className="text-sm text-white">{doc.name}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-sm text-[var(--text-secondary)]">{doc.alias}</td>
                    <td className="px-4 py-3">
                      <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs ${
                        doc.status === '处理完成' ? 'bg-emerald-500/10 text-emerald-400' :
                        doc.status === '处理中' ? 'bg-amber-500/10 text-amber-400' :
                        'bg-gray-500/10 text-gray-400'
                      }`}>
                        {doc.status === '处理完成' ? <CheckCircle2 size={12} /> : <Clock size={12} />}
                        {doc.status}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`text-xs px-2 py-0.5 rounded ${
                        doc.type === '已人工处理' ? 'bg-blue-500/10 text-blue-400' : 'bg-white/5 text-[var(--text-secondary)]'
                      }`}>
                        {doc.type}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-sm text-[var(--text-secondary)]">{doc.updatedAt}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <button className="p-1 hover:bg-white/10 rounded" title="查看">
                          <Eye size={14} className="text-[var(--text-secondary)]" />
                        </button>
                        <button className="p-1 hover:bg-white/10 rounded" title="编辑">
                          <Edit3 size={14} className="text-[var(--text-secondary)]" />
                        </button>
                        <button className="p-1 hover:bg-white/10 rounded" title="删除">
                          <Trash2 size={14} className="text-red-400" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

function XiaohongshuGenerator() {
  const [currentPostIndex, setCurrentPostIndex] = useState(0);
  const [styles, setStyles] = useState(writingStyles);
  const currentPost = mockPosts[currentPostIndex];

  const toggleStyle = (id: string) => {
    setStyles(styles.map(s => s.id === id ? { ...s, enabled: !s.enabled } : s));
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-[var(--text-primary)]">小红书碰一碰</h2>
          <p className="text-sm text-[var(--text-secondary)] mt-1">
            AI 自动生成小红书风格种草内容，助力酒店营销推广
          </p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-sm text-[var(--text-secondary)] hover:bg-white/10">
          <Download size={16} />
          下载二维码
        </button>
      </div>

      <div className="grid grid-cols-12 gap-6">
        {/* Left: Content Preview */}
        <div className="col-span-5">
          <div className="glass-card rounded-xl p-6 h-full">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-[var(--text-secondary)]">内容预览</h3>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setCurrentPostIndex((currentPostIndex + 1) % mockPosts.length)}
                  className="p-1.5 hover:bg-white/10 rounded-lg"
                  title="下一篇"
                >
                  <RefreshCw size={14} className="text-[var(--text-secondary)]" />
                </button>
              </div>
            </div>

            {/* Post Preview */}
            <div className="bg-white rounded-xl p-5 text-[#1A1F2E]">
              <div className="flex items-start gap-3 mb-4">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-pink-400 to-red-400 flex items-center justify-center">
                  <Heart size={14} className="text-white" fill="white" />
                </div>
                <div>
                  <p className="text-sm font-medium">喜雀酒店体验官</p>
                  <p className="text-xs text-gray-400">刚刚</p>
                </div>
              </div>
              <h4 className="text-base font-bold mb-3">{currentPost.title}</h4>
              <p className="text-sm text-gray-700 whitespace-pre-line leading-relaxed mb-4">
                {currentPost.content}
              </p>
              <div className="flex flex-wrap gap-1.5 mb-4">
                {currentPost.tags.map((tag) => (
                  <span key={tag} className="text-xs text-blue-500">{tag}</span>
                ))}
              </div>
              {/* Image placeholder */}
              <div className="grid grid-cols-3 gap-2 mb-4">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="aspect-square bg-gradient-to-br from-amber-50 to-blue-50 rounded-lg flex items-center justify-center">
                    <ImageIcon size={20} className="text-gray-300" />
                  </div>
                ))}
              </div>
              <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                <div className="flex items-center gap-1 text-gray-400">
                  <Heart size={16} /> <span className="text-xs">2.4k</span>
                </div>
                <div className="flex items-center gap-1 text-gray-400">
                  <Star size={16} /> <span className="text-xs">1.8k</span>
                </div>
                <div className="flex items-center gap-1 text-gray-400">
                  <Hash size={16} /> <span className="text-xs">856</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 mt-4">
              <span className="text-xs text-[var(--text-secondary)]">风格：{currentPost.style}</span>
              <span className="text-xs text-[var(--text-secondary)]">|</span>
              <span className="text-xs text-[var(--text-secondary)]">生成时间：{currentPost.generatedAt}</span>
            </div>
          </div>
        </div>

        {/* Middle: Writing Styles */}
        <div className="col-span-4">
          <div className="glass-card rounded-xl p-6 h-full">
            <h3 className="text-sm font-medium text-[var(--text-secondary)] mb-4">推文风格设置</h3>
            <div className="space-y-3">
              {styles.map((style) => (
                <div
                  key={style.id}
                  className={`p-4 rounded-xl border transition-all ${
                    style.enabled
                      ? 'border-blue-500/30 bg-blue-500/5'
                      : 'border-white/10 bg-white/[0.02]'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <Sparkles size={14} className={style.enabled ? 'text-blue-400' : 'text-[var(--text-secondary)]'} />
                      <span className="text-sm font-medium text-white">{style.name}</span>
                    </div>
                    <button
                      onClick={() => toggleStyle(style.id)}
                      className={`w-10 h-5 rounded-full transition-colors ${
                        style.enabled ? 'bg-blue-500' : 'bg-white/20'
                      }`}
                    >
                      <div className={`w-4 h-4 rounded-full bg-white transition-transform ${
                        style.enabled ? 'translate-x-5' : 'translate-x-0.5'
                      }`} />
                    </button>
                  </div>
                  <p className="text-xs text-[var(--text-secondary)] mb-1">{style.desc}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-[var(--text-secondary)]">{style.words}</span>
                    <span className="text-xs text-amber-400 flex items-center gap-1">
                      <Zap size={10} />
                      {style.cost} 算力值/篇
                    </span>
                  </div>
                  <button className="mt-2 text-xs text-blue-400 hover:text-blue-300 flex items-center gap-1">
                    <Settings size={10} />
                    编辑配置
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Stats & Settings */}
        <div className="col-span-3 space-y-4">
          {/* Stats */}
          <div className="glass-card rounded-xl p-5">
            <h3 className="text-sm font-medium text-[var(--text-secondary)] mb-4">近 30 天数据</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-[var(--text-secondary)]">生成次数</span>
                <span className="text-lg font-bold text-white">75</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-[var(--text-secondary)]">碰一碰次数</span>
                <span className="text-lg font-bold text-white">84</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-[var(--text-secondary)]">发布次数</span>
                <span className="text-lg font-bold text-emerald-400">28</span>
              </div>
            </div>
          </div>

          {/* Settings */}
          <div className="glass-card rounded-xl p-5">
            <h3 className="text-sm font-medium text-[var(--text-secondary)] mb-4">推文设置</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-[var(--text-secondary)]">刷新限制</span>
                <span className="text-sm text-white">2 篇/人/日</span>
              </div>
              <div className="pt-3 border-t border-white/10">
                <p className="text-xs text-[var(--text-secondary)] mb-2">植入信息</p>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-[var(--text-secondary)]">门店名称</span>
                    <button className="text-xs text-blue-400 flex items-center gap-1">
                      编辑 <ChevronRight size={10} />
                    </button>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-[var(--text-secondary)]">地址</span>
                    <button className="text-xs text-blue-400 flex items-center gap-1">
                      编辑 <ChevronRight size={10} />
                    </button>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-[var(--text-secondary)]">酒店特色</span>
                    <button className="text-xs text-blue-400 flex items-center gap-1">
                      编辑 <ChevronRight size={10} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// --- Main Page ---
export default function AIPrivateDomainPage() {
  const [activeTab, setActiveTab] = useState<'knowledge' | 'xiaohongshu'>('knowledge');

  return (
    <div className="p-6 max-w-[1600px] mx-auto">
      {/* Tab Navigation */}
      <div className="flex items-center gap-1 mb-6 p-1 glass-card rounded-xl w-fit">
        <button
          onClick={() => setActiveTab('knowledge')}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            activeTab === 'knowledge'
              ? 'bg-blue-500/20 text-blue-400'
              : 'text-[var(--text-secondary)] hover:text-white hover:bg-white/5'
          }`}
        >
          <BookOpen size={16} />
          知识库
        </button>
        <button
          onClick={() => setActiveTab('xiaohongshu')}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            activeTab === 'xiaohongshu'
              ? 'bg-blue-500/20 text-blue-400'
              : 'text-[var(--text-secondary)] hover:text-white hover:bg-white/5'
          }`}
        >
          <Sparkles size={16} />
          小红书碰一碰
        </button>
      </div>

      {/* Content */}
      {activeTab === 'knowledge' ? <KnowledgeBase /> : <XiaohongshuGenerator />}
    </div>
  );
}
