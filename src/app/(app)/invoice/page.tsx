'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import {
  FileText, Search, Filter, Download, Plus, Printer,
  CheckCircle2, Clock, AlertCircle, Receipt
} from 'lucide-react';

interface Invoice {
  id: string;
  invoiceNo: string;
  type: '增值税普通' | '增值税专用' | '电子发票';
  guestName: string;
  roomNo: string;
  amount: number;
  tax: number;
  status: 'pending' | 'issued' | 'voided';
  issueDate: string;
  buyerName: string;
  buyerTaxNo: string;
  items: string;
}

const mockInvoices: Invoice[] = [
  {
    id: '1', invoiceNo: 'INV-2025-0001', type: '增值税专用',
    guestName: '王建国', roomNo: '801', amount: 12800, tax: 724.53,
    status: 'issued', issueDate: '2025-07-10',
    buyerName: '深圳科技有限公司', buyerTaxNo: '91440300MA5XXXXX',
    items: '住宿费'
  },
  {
    id: '2', invoiceNo: 'INV-2025-0002', type: '增值税普通',
    guestName: '李小红', roomNo: '302', amount: 680, tax: 38.49,
    status: 'issued', issueDate: '2025-07-10',
    buyerName: '个人', buyerTaxNo: '-',
    items: '住宿费'
  },
  {
    id: '3', invoiceNo: 'INV-2025-0003', type: '电子发票',
    guestName: '张明', roomNo: '505', amount: 1280, tax: 72.45,
    status: 'pending', issueDate: '',
    buyerName: '广州贸易有限公司', buyerTaxNo: '91440100MA5XXXXX',
    items: '住宿费+餐饮费'
  },
  {
    id: '4', invoiceNo: 'INV-2025-0004', type: '增值税普通',
    guestName: '陈伟', roomNo: '203', amount: 420, tax: 23.77,
    status: 'voided', issueDate: '2025-07-09',
    buyerName: '个人', buyerTaxNo: '-',
    items: '住宿费（已作废）'
  },
];

export default function InvoicePage() {
  const [invoices, setInvoices] = useState<Invoice[]>(mockInvoices);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [showNewInvoice, setShowNewInvoice] = useState(false);

  const filteredInvoices = invoices.filter(inv => {
    const matchSearch = inv.guestName.includes(searchTerm) ||
      inv.invoiceNo.includes(searchTerm) ||
      inv.buyerName.includes(searchTerm);
    const matchStatus = statusFilter === 'all' || inv.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const stats = {
    total: invoices.length,
    issued: invoices.filter(i => i.status === 'issued').length,
    pending: invoices.filter(i => i.status === 'pending').length,
    totalAmount: invoices.filter(i => i.status === 'issued').reduce((sum, i) => sum + i.amount, 0),
  };

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-[#1A1F2E]">发票管理</h1>
          <p className="text-sm text-[#6B7280] mt-1">开票、查询、作废、统计</p>
        </div>
        <Button onClick={() => setShowNewInvoice(true)} className="bg-gradient-to-r from-[#D4A853] to-[#F59E0B] text-white">
          <Plus className="w-4 h-4 mr-2" /> 开具发票
        </Button>
      </div>

      {/* 统计 */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <Card>
          <CardContent className="pt-4">
            <div className="text-sm text-[#6B7280]">发票总数</div>
            <div className="text-2xl font-bold text-[#1A1F2E] mt-1">{stats.total}</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-4">
            <div className="text-sm text-[#6B7280]">已开具</div>
            <div className="text-2xl font-bold text-[#10B981] mt-1">{stats.issued}</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-4">
            <div className="text-sm text-[#6B7280]">待开具</div>
            <div className="text-2xl font-bold text-[#F59E0B] mt-1">{stats.pending}</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-4">
            <div className="text-sm text-[#6B7280]">开票金额</div>
            <div className="text-2xl font-bold text-[#D4A853] mt-1">¥{stats.totalAmount.toLocaleString()}</div>
          </CardContent>
        </Card>
      </div>

      {/* 筛选 */}
      <Card className="mb-6">
        <CardContent className="pt-4">
          <div className="flex flex-wrap gap-3">
            <div className="flex-1 min-w-[200px]">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input
                  placeholder="搜索客人姓名/发票号/购方名称"
                  value={searchTerm}
                  onChange={e => setSearchTerm(e.target.value)}
                  className="pl-9"
                />
              </div>
            </div>
            <select
              value={statusFilter}
              onChange={e => setStatusFilter(e.target.value)}
              className="px-3 py-2 border border-gray-200 rounded-lg text-sm"
            >
              <option value="all">全部状态</option>
              <option value="pending">待开具</option>
              <option value="issued">已开具</option>
              <option value="voided">已作废</option>
            </select>
            <Button variant="outline"><Download className="w-4 h-4 mr-2" />导出</Button>
          </div>
        </CardContent>
      </Card>

      {/* 发票列表 */}
      <Card>
        <CardContent className="pt-4">
          <div className="space-y-3">
            {filteredInvoices.map(inv => (
              <div key={inv.id} className="flex items-center gap-4 p-4 rounded-xl border border-gray-100 hover:border-[#D4A853]/30 hover:bg-[#D4A853]/5 transition-colors">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  inv.status === 'issued' ? 'bg-[#10B981]/10' :
                  inv.status === 'pending' ? 'bg-[#F59E0B]/10' : 'bg-gray-100'
                }`}>
                  <FileText className={`w-5 h-5 ${
                    inv.status === 'issued' ? 'text-[#10B981]' :
                    inv.status === 'pending' ? 'text-[#F59E0B]' : 'text-gray-400'
                  }`} />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-[#1A1F2E]">{inv.invoiceNo}</span>
                    <Badge variant="outline" className="text-xs">{inv.type}</Badge>
                    {inv.status === 'issued' && <Badge className="bg-[#10B981]/10 text-[#10B981] border-[#10B981]/20">已开具</Badge>}
                    {inv.status === 'pending' && <Badge className="bg-[#F59E0B]/10 text-[#F59E0B] border-[#F59E0B]/20">待开具</Badge>}
                    {inv.status === 'voided' && <Badge className="bg-gray-100 text-gray-500">已作废</Badge>}
                  </div>
                  <div className="text-sm text-[#6B7280] mt-1">
                    {inv.guestName} · {inv.roomNo}房 · {inv.buyerName}
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-bold text-[#1A1F2E]">¥{inv.amount.toLocaleString()}</div>
                  <div className="text-xs text-[#6B7280]">税额 ¥{inv.tax.toFixed(2)}</div>
                </div>
                <div className="flex gap-2">
                  {inv.status === 'pending' && (
                    <Button size="sm" className="bg-[#10B981] text-white">开具</Button>
                  )}
                  {inv.status === 'issued' && (
                    <>
                      <Button size="sm" variant="outline"><Printer className="w-3 h-3" /></Button>
                      <Button size="sm" variant="outline" className="text-[#EF4444]">作废</Button>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* 新建发票弹窗 */}
      {showNewInvoice && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4" onClick={() => setShowNewInvoice(false)}>
          <div className="bg-white rounded-2xl max-w-md w-full p-6" onClick={e => e.stopPropagation()}>
            <h3 className="text-lg font-bold mb-4">开具发票</h3>
            <div className="space-y-4">
              <div>
                <label className="text-sm text-[#6B7280]">发票类型</label>
                <select className="w-full mt-1 px-3 py-2 border border-gray-200 rounded-lg">
                  <option>增值税普通发票</option>
                  <option>增值税专用发票</option>
                  <option>电子发票</option>
                </select>
              </div>
              <div>
                <label className="text-sm text-[#6B7280]">客人姓名</label>
                <Input className="mt-1" placeholder="请输入客人姓名" />
              </div>
              <div>
                <label className="text-sm text-[#6B7280]">房间号</label>
                <Input className="mt-1" placeholder="如：801" />
              </div>
              <div>
                <label className="text-sm text-[#6B7280]">购方名称</label>
                <Input className="mt-1" placeholder="公司名称或个人" />
              </div>
              <div>
                <label className="text-sm text-[#6B7280]">纳税人识别号</label>
                <Input className="mt-1" placeholder="专票必填" />
              </div>
              <div>
                <label className="text-sm text-[#6B7280]">开票金额</label>
                <Input className="mt-1" type="number" placeholder="¥0.00" />
              </div>
              <div>
                <label className="text-sm text-[#6B7280]">开票项目</label>
                <Input className="mt-1" placeholder="住宿费/餐饮费/会议费" />
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <Button variant="outline" className="flex-1" onClick={() => setShowNewInvoice(false)}>取消</Button>
              <Button className="flex-1 bg-gradient-to-r from-[#D4A853] to-[#F59E0B] text-white" onClick={() => setShowNewInvoice(false)}>确认开具</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
