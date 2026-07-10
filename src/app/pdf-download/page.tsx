'use client';

import { useState } from 'react';
import { FileText, Download, Eye, Sparkles, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function PDFDownloadPage() {
  const [loading, setLoading] = useState(false);

  const handleDownload = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/pdf/intro');
      if (!response.ok) throw new Error('PDF 生成失败');
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = '喜雀AIPMS-功能介绍与使用指南.pdf';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (err) {
      console.error('Download failed:', err);
      alert('下载失败，请重试');
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-[#0a0e1a]">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0a0e1a] via-[#0f1729] to-[#0a0e1a]" />
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-[#1E40AF]/15 rounded-full blur-[150px]" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-[#D4A853]/10 rounded-full blur-[120px]" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 py-12">
        {/* Back link */}
        <Link href="/about" className="inline-flex items-center gap-2 text-[#94A3B8] hover:text-white transition-colors mb-8">
          <ArrowLeft className="w-4 h-4" />
          <span className="text-sm">返回功能介绍页</span>
        </Link>

        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#D4A853]/10 border border-[#D4A853]/20 mb-6">
            <FileText className="w-4 h-4 text-[#D4A853]" />
            <span className="text-[#D4A853] text-sm font-medium">PDF 文档</span>
          </div>
          <h1 className="text-3xl font-bold text-white mb-3">
            喜雀 AIPMS 功能介绍与使用指南
          </h1>
          <p className="text-[#94A3B8]">完整的软件功能说明、操作指南与商业模式文档</p>
        </div>

        {/* PDF Preview */}
        <div className="rounded-2xl bg-white/[0.03] border border-white/[0.08] overflow-hidden mb-8">
          <div className="flex items-center justify-between px-6 py-4 border-b border-white/[0.06]">
            <div className="flex items-center gap-3">
              <FileText className="w-5 h-5 text-[#D4A853]" />
              <span className="text-white text-sm font-medium">喜雀AIPMS-功能介绍与使用指南.pdf</span>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={handleDownload}
                disabled={loading}
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-[#1E40AF] to-[#D4A853] hover:from-[#1E40AF]/90 hover:to-[#D4A853]/90 text-white text-sm font-medium transition-all disabled:opacity-50"
              >
                {loading ? (
                  <>
                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    生成中...
                  </>
                ) : (
                  <>
                    <Download className="w-4 h-4" />
                    下载 PDF
                  </>
                )}
              </button>
            </div>
          </div>
          <div className="h-[600px] bg-white">
            <iframe
              src="/api/pdf/intro"
              className="w-full h-full"
              title="PDF Preview"
            />
          </div>
        </div>

        {/* Document info */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-4 rounded-xl bg-white/[0.03] border border-white/[0.06] text-center">
            <p className="text-[#D4A853] text-2xl font-bold mb-1">15+</p>
            <p className="text-[#94A3B8] text-sm">页数</p>
          </div>
          <div className="p-4 rounded-xl bg-white/[0.03] border border-white/[0.06] text-center">
            <p className="text-[#D4A853] text-2xl font-bold mb-1">33+</p>
            <p className="text-[#94A3B8] text-sm">功能模块</p>
          </div>
          <div className="p-4 rounded-xl bg-white/[0.03] border border-white/[0.06] text-center">
            <p className="text-[#D4A853] text-2xl font-bold mb-1">A4</p>
            <p className="text-[#94A3B8] text-sm">标准文档</p>
          </div>
        </div>

        {/* Direct link */}
        <div className="mt-8 p-4 rounded-xl bg-white/[0.03] border border-white/[0.06]">
          <p className="text-[#94A3B8] text-sm mb-2">直接访问链接（可分享）：</p>
          <code className="text-[#D4A853] text-sm break-all">
            /api/pdf/intro
          </code>
        </div>
      </div>
    </div>
  );
}
