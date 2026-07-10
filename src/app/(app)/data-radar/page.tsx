'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Radar, TrendingUp, MapPin, BarChart3, Calendar,
  ArrowUp, ArrowDown, Minus, Hotel, Users, DollarSign
} from 'lucide-react';

export default function DataRadarPage() {
  const [period, setPeriod] = useState('week');

  const marketData = {
    avgOccupancy: 72.5,
    avgADR: 458,
    avgRevPAR: 332,
    marketOccupancy: 68.3,
    marketADR: 425,
    marketRevPAR: 290,
    demandIndex: 85,
    supplyIndex: 72,
  };

  const competitors = [
    { name: '本酒店', occupancy: 78.2, adr: 488, revpar: 382, rating: 4.8 },
    { name: '如家精选·周边', occupancy: 71.5, adr: 358, revpar: 256, rating: 4.3 },
    { name: '全季酒店·商圈', occupancy: 75.8, adr: 428, revpar: 324, rating: 4.5 },
    { name: '亚朵酒店·CBD', occupancy: 82.1, adr: 528, revpar: 434, rating: 4.7 },
    { name: '维也纳·火车站', occupancy: 65.3, adr: 318, revpar: 208, rating: 4.1 },
  ];

  const trends = [
    { date: '07-04', our: 72, market: 65 },
    { date: '07-05', our: 78, market: 70 },
    { date: '07-06', our: 85, market: 75 },
    { date: '07-07', our: 82, market: 72 },
    { date: '07-08', our: 76, market: 68 },
    { date: '07-09', our: 79, market: 71 },
    { date: '07-10', our: 78, market: 68 },
  ];

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-[#1A1F2E]">数据雷达</h1>
          <p className="text-sm text-[#6B7280] mt-1">行业数据洞察、竞品分析、市场趋势</p>
        </div>
        <div className="flex gap-2">
          {[
            { key: 'week', label: '本周' },
            { key: 'month', label: '本月' },
            { key: 'quarter', label: '本季度' },
          ].map(tab => (
            <button
              key={tab.key}
              onClick={() => setPeriod(tab.key)}
              className={`px-3 py-1.5 rounded-lg text-sm ${
                period === tab.key ? 'bg-[#1A1F2E] text-white' : 'bg-white text-[#6B7280]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* 市场概览 */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
        <Card>
          <CardContent className="pt-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-[#6B7280]">区域平均入住率</span>
              <Badge className="bg-[#10B981]/10 text-[#10B981]"><ArrowUp className="w-3 h-3 mr-1" />+3.2%</Badge>
            </div>
            <div className="text-2xl font-bold text-[#1A1F2E]">{marketData.marketOccupancy}%</div>
            <div className="mt-2 h-2 bg-gray-100 rounded-full overflow-hidden">
              <div className="h-full bg-[#3B82F6] rounded-full" style={{ width: `${marketData.marketOccupancy}%` }} />
            </div>
            <div className="text-xs text-[#6B7280] mt-1">本酒店 {marketData.avgOccupancy}% <span className="text-[#10B981]">高于市场</span></div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-[#6B7280]">区域平均房价</span>
              <Badge className="bg-[#10B981]/10 text-[#10B981]"><ArrowUp className="w-3 h-3 mr-1" />+5.8%</Badge>
            </div>
            <div className="text-2xl font-bold text-[#1A1F2E]">¥{marketData.marketADR}</div>
            <div className="mt-2 h-2 bg-gray-100 rounded-full overflow-hidden">
              <div className="h-full bg-[#D4A853] rounded-full" style={{ width: `${(marketData.marketADR / 600) * 100}%` }} />
            </div>
            <div className="text-xs text-[#6B7280] mt-1">本酒店 ¥{marketData.avgADR} <span className="text-[#10B981]">高于市场</span></div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-[#6B7280]">需求指数</span>
              <Badge className="bg-[#F59E0B]/10 text-[#F59E0B]"><Minus className="w-3 h-3 mr-1" />持平</Badge>
            </div>
            <div className="text-2xl font-bold text-[#1A1F2E]">{marketData.demandIndex}</div>
            <div className="mt-2 h-2 bg-gray-100 rounded-full overflow-hidden">
              <div className="h-full bg-[#F59E0B] rounded-full" style={{ width: `${marketData.demandIndex}%` }} />
            </div>
            <div className="text-xs text-[#6B7280] mt-1">供给指数 {marketData.supplyIndex} · 供需比 1.18</div>
          </CardContent>
        </Card>
      </div>

      {/* 入住率趋势 */}
      <Card className="mb-6">
        <CardHeader className="pb-2">
          <CardTitle className="text-lg flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-[#3B82F6]" />
            入住率趋势对比
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-end gap-3 h-48">
            {trends.map((t, i) => (
              <div key={t.date} className="flex-1 flex flex-col items-center gap-1">
                <div className="w-full flex gap-1 items-end h-40">
                  <div className="flex-1 bg-[#D4A853] rounded-t" style={{ height: `${t.our}%` }} title={`本酒店 ${t.our}%`} />
                  <div className="flex-1 bg-[#3B82F6]/40 rounded-t" style={{ height: `${t.market}%` }} title={`市场 ${t.market}%`} />
                </div>
                <span className="text-xs text-[#6B7280]">{t.date}</span>
              </div>
            ))}
          </div>
          <div className="flex gap-4 mt-3 justify-center">
            <div className="flex items-center gap-1"><div className="w-3 h-3 bg-[#D4A853] rounded" />本酒店</div>
            <div className="flex items-center gap-1"><div className="w-3 h-3 bg-[#3B82F6]/40 rounded" />区域市场</div>
          </div>
        </CardContent>
      </Card>

      {/* 竞品分析 */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-lg flex items-center gap-2">
            <Hotel className="w-5 h-5 text-[#D4A853]" />
            周边竞品对比
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-xs text-[#6B7280] border-b">
                  <th className="text-left py-2 px-3">酒店</th>
                  <th className="text-center py-2 px-3">入住率</th>
                  <th className="text-center py-2 px-3">平均房价</th>
                  <th className="text-center py-2 px-3">RevPAR</th>
                  <th className="text-center py-2 px-3">评分</th>
                </tr>
              </thead>
              <tbody>
                {competitors.map((comp, idx) => (
                  <tr key={comp.name} className={`border-b border-gray-50 ${idx === 0 ? 'bg-[#D4A853]/5' : ''}`}>
                    <td className="py-3 px-3">
                      <div className="flex items-center gap-2">
                        {idx === 0 && <Badge className="bg-[#D4A853]/10 text-[#D4A853] border-[#D4A853]/20 text-xs">本酒店</Badge>}
                        <span className={`font-medium ${idx === 0 ? 'text-[#D4A853]' : 'text-[#1A1F2E]'}`}>{comp.name}</span>
                      </div>
                    </td>
                    <td className="text-center py-3 px-3">
                      <div className="flex items-center justify-center gap-1">
                        <div className="w-16 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                          <div className="h-full bg-[#3B82F6] rounded-full" style={{ width: `${comp.occupancy}%` }} />
                        </div>
                        <span>{comp.occupancy}%</span>
                      </div>
                    </td>
                    <td className="text-center py-3 px-3 font-medium">¥{comp.adr}</td>
                    <td className="text-center py-3 px-3 font-medium">¥{comp.revpar}</td>
                    <td className="text-center py-3 px-3">
                      <div className="flex items-center justify-center gap-1">
                        <span className="font-bold">{comp.rating}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
