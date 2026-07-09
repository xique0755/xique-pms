import type { Metadata } from 'next';
import './globals.css';
import { Sidebar } from '@/components/layout/sidebar';
import { Header } from '@/components/layout/header';

export const metadata: Metadata = {
  title: '喜雀 AIPMS | 智能酒店管理系统',
  description: '喜雀AIPMS - AI驱动的一站式酒店物业管理平台，让酒店运营更智能、更高效。',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN">
      <body className="antialiased">
        <div className="flex h-screen overflow-hidden">
          <Sidebar />
          <div className="flex-1 flex flex-col overflow-hidden">
            <Header />
            <main className="flex-1 overflow-y-auto bg-background">{children}</main>
          </div>
        </div>
      </body>
    </html>
  );
}
