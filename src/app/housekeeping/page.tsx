'use client';

import { useEffect, useState, useMemo } from 'react';
import { SprayCan, Search, CheckCircle2, Clock, AlertTriangle, RefreshCw, Filter } from 'lucide-react';
import { generateRooms, type Room, type RoomStatus } from '@/lib/mock-data';
import { cn } from '@/lib/utils';

type TaskStatus = 'pending' | 'in-progress' | 'completed';

interface CleaningTask {
  id: string;
  roomNumber: string;
  floor: number;
  type: string;
  taskType: 'cleaning' | 'inspection' | 'maintenance' | 'amenity';
  taskLabel: string;
  priority: 'high' | 'medium' | 'low';
  status: TaskStatus;
  assignee: string;
  createdAt: string;
  completedAt?: string;
}

const assignees = ['王阿姨', '李姐', '张姐', '刘阿姨', '陈姐'];

function generateTasks(rooms: Room[]): CleaningTask[] {
  const tasks: CleaningTask[] = [];
  let id = 1;

  rooms.forEach((room) => {
    if (room.status === 'cleaning') {
      tasks.push({
        id: `task-${id++}`,
        roomNumber: room.number,
        floor: room.floor,
        type: room.typeName,
        taskType: 'cleaning',
        taskLabel: '退房清洁',
        priority: 'high',
        status: 'pending',
        assignee: assignees[Math.floor(Math.random() * assignees.length)],
        createdAt: '09:30',
      });
    } else if (room.status === 'occupied') {
      if (Math.random() > 0.6) {
        tasks.push({
          id: `task-${id++}`,
          roomNumber: room.number,
          floor: room.floor,
          type: room.typeName,
          taskType: 'amenity',
          taskLabel: '补充用品',
          priority: 'medium',
          status: Math.random() > 0.5 ? 'completed' : 'pending',
          assignee: assignees[Math.floor(Math.random() * assignees.length)],
          createdAt: '10:00',
        });
      }
    } else if (room.status === 'maintenance') {
      tasks.push({
        id: `task-${id++}`,
        roomNumber: room.number,
        floor: room.floor,
        type: room.typeName,
        taskType: 'maintenance',
        taskLabel: '设备维修',
        priority: 'high',
        status: 'in-progress',
        assignee: '工程部-老周',
        createdAt: '08:00',
      });
    }
  });

  // Add some inspection tasks
  for (let i = 0; i < 3; i++) {
    const room = rooms[Math.floor(Math.random() * rooms.length)];
    tasks.push({
      id: `task-${id++}`,
      roomNumber: room.number,
      floor: room.floor,
      type: room.typeName,
      taskType: 'inspection',
      taskLabel: '主管查房',
      priority: 'medium',
      status: 'pending',
      assignee: '主管-赵经理',
      createdAt: '11:00',
    });
  }

  return tasks;
}

const taskTypeColors: Record<string, { bg: string; text: string }> = {
  cleaning: { bg: 'bg-amber-50', text: 'text-amber-700' },
  inspection: { bg: 'bg-blue-50', text: 'text-blue-700' },
  maintenance: { bg: 'bg-red-50', text: 'text-red-700' },
  amenity: { bg: 'bg-emerald-50', text: 'text-emerald-700' },
};

const statusIcons: Record<TaskStatus, React.ComponentType<{ className?: string }>> = {
  'pending': Clock,
  'in-progress': AlertTriangle,
  'completed': CheckCircle2,
};

const statusLabels: Record<TaskStatus, string> = {
  'pending': '待处理',
  'in-progress': '进行中',
  'completed': '已完成',
};

export default function HousekeepingPage() {
  const [rooms, setRooms] = useState<Room[]>([]);
  const [tasks, setTasks] = useState<CleaningTask[]>([]);
  const [mounted, setMounted] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState<string | null>(null);
  const [statusFilter, setStatusFilter] = useState<TaskStatus | null>(null);

  useEffect(() => {
    const r = generateRooms();
    setRooms(r);
    setTasks(generateTasks(r));
    setMounted(true);
  }, []);

  const filteredTasks = useMemo(() => {
    return tasks.filter((t) => {
      if (typeFilter && t.taskType !== typeFilter) return false;
      if (statusFilter && t.status !== statusFilter) return false;
      if (searchQuery && !t.roomNumber.includes(searchQuery) && !t.assignee.includes(searchQuery)) return false;
      return true;
    });
  }, [tasks, typeFilter, statusFilter, searchQuery]);

  const taskStats = useMemo(() => ({
    total: tasks.length,
    pending: tasks.filter((t) => t.status === 'pending').length,
    inProgress: tasks.filter((t) => t.status === 'in-progress').length,
    completed: tasks.filter((t) => t.status === 'completed').length,
  }), [tasks]);

  if (!mounted) return null;

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">管家服务</h1>
          <p className="text-sm text-muted-foreground mt-1">客房清洁、维修、查房任务管理</p>
        </div>
        <button
          onClick={() => { const r = generateRooms(); setRooms(r); setTasks(generateTasks(r)); }}
          className="flex items-center gap-2 px-3 py-2 rounded-lg border border-border hover:bg-secondary transition-colors text-sm"
        >
          <RefreshCw className="w-4 h-4" />
          刷新
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-card rounded-xl border border-border p-4">
          <div className="text-xs text-muted-foreground">总任务</div>
          <div className="text-2xl font-bold text-foreground mt-1 tabular-nums">{taskStats.total}</div>
        </div>
        <div className="bg-card rounded-xl border border-border p-4">
          <div className="text-xs text-muted-foreground">待处理</div>
          <div className="text-2xl font-bold text-amber-500 mt-1 tabular-nums">{taskStats.pending}</div>
        </div>
        <div className="bg-card rounded-xl border border-border p-4">
          <div className="text-xs text-muted-foreground">进行中</div>
          <div className="text-2xl font-bold text-blue-500 mt-1 tabular-nums">{taskStats.inProgress}</div>
        </div>
        <div className="bg-card rounded-xl border border-border p-4">
          <div className="text-xs text-muted-foreground">已完成</div>
          <div className="text-2xl font-bold text-emerald-500 mt-1 tabular-nums">{taskStats.completed}</div>
        </div>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-3 flex-wrap">
        <div className="relative flex-1 max-w-xs">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="搜索房间号或负责人..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 rounded-lg bg-card border border-border text-sm focus:outline-none focus:ring-2 focus:ring-[#D4A853]/30 transition-all"
          />
        </div>
        <div className="flex items-center gap-1.5">
          <Filter className="w-4 h-4 text-muted-foreground mr-1" />
          {(['cleaning', 'inspection', 'maintenance', 'amenity'] as const).map((type) => {
            const labels: Record<string, string> = { cleaning: '清洁', inspection: '查房', maintenance: '维修', amenity: '用品' };
            return (
              <button
                key={type}
                onClick={() => setTypeFilter(typeFilter === type ? null : type)}
                className={cn(
                  'px-3 py-1.5 rounded-lg text-xs font-medium transition-all',
                  typeFilter === type ? 'bg-[#D4A853] text-white' : 'bg-card border border-border text-muted-foreground hover:text-foreground'
                )}
              >
                {labels[type]}
              </button>
            );
          })}
        </div>
        <div className="flex items-center gap-1.5">
          {(['pending', 'in-progress', 'completed'] as const).map((s) => (
            <button
              key={s}
              onClick={() => setStatusFilter(statusFilter === s ? null : s)}
              className={cn(
                'px-3 py-1.5 rounded-lg text-xs font-medium transition-all',
                statusFilter === s ? 'bg-[#D4A853] text-white' : 'bg-card border border-border text-muted-foreground hover:text-foreground'
              )}
            >
              {statusLabels[s]}
            </button>
          ))}
        </div>
      </div>

      {/* Task List */}
      <div className="space-y-3">
        {filteredTasks.map((task) => {
          const StatusIcon = statusIcons[task.status];
          const typeColor = taskTypeColors[task.taskType];
          return (
            <div key={task.id} className="bg-card rounded-xl border border-border p-4 hover:shadow-md transition-shadow">
              <div className="flex items-center gap-4">
                <div className={cn('w-10 h-10 rounded-lg flex items-center justify-center shrink-0', typeColor.bg)}>
                  <SprayCan className={cn('w-5 h-5', typeColor.text)} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-foreground">{task.roomNumber}</span>
                    <span className={cn('px-2 py-0.5 rounded-full text-[10px] font-medium', typeColor.bg, typeColor.text)}>{task.taskLabel}</span>
                    {task.priority === 'high' && (
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-red-50 text-red-600">紧急</span>
                    )}
                  </div>
                  <div className="text-xs text-muted-foreground mt-1">{task.type} · {task.floor}F</div>
                </div>
                <div className="text-right shrink-0">
                  <div className="flex items-center gap-1.5">
                    <StatusIcon className={cn('w-4 h-4', task.status === 'completed' ? 'text-emerald-500' : task.status === 'in-progress' ? 'text-blue-500' : 'text-amber-500')} />
                    <span className={cn('text-xs font-medium', task.status === 'completed' ? 'text-emerald-500' : task.status === 'in-progress' ? 'text-blue-500' : 'text-amber-500')}>
                      {statusLabels[task.status]}
                    </span>
                  </div>
                  <div className="text-xs text-muted-foreground mt-1">{task.assignee}</div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  {task.status === 'pending' && (
                    <button
                      onClick={() => setTasks((prev) => prev.map((t) => t.id === task.id ? { ...t, status: 'in-progress' } : t))}
                      className="px-3 py-1.5 rounded-lg text-xs font-medium bg-blue-50 text-blue-600 hover:bg-blue-100 transition-colors"
                    >
                      开始
                    </button>
                  )}
                  {task.status === 'in-progress' && (
                    <button
                      onClick={() => setTasks((prev) => prev.map((t) => t.id === task.id ? { ...t, status: 'completed' } : t))}
                      className="px-3 py-1.5 rounded-lg text-xs font-medium bg-emerald-50 text-emerald-600 hover:bg-emerald-100 transition-colors"
                    >
                      完成
                    </button>
                  )}
                  {task.status === 'completed' && (
                    <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                  )}
                </div>
              </div>
            </div>
          );
        })}
        {filteredTasks.length === 0 && (
          <div className="flex flex-col items-center justify-center py-16 text-muted-foreground bg-card rounded-xl border border-border">
            <SprayCan className="w-10 h-10 mb-3 opacity-30" />
            <p className="text-sm">暂无匹配的任务</p>
          </div>
        )}
      </div>
    </div>
  );
}
