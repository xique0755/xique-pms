import type { Metadata } from 'next';
import './globals.css';
import { Sidebar } from '@/components/layout/sidebar';
import { Header } from '@/components/layout/header';
import { PWAProvider } from '@/components/pwa-provider';

export const metadata: Metadata = {
  title: '喜雀 AIPMS | 智能酒店管理系统',
  description: '喜雀AIPMS - AI驱动的一站式酒店物业管理平台，让酒店运营更智能、更高效。',
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: '喜雀AIPMS',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN">
      <head>
        <meta name="theme-color" content="#D4A853" />
        <link rel="manifest" href="/manifest.json" />
      </head>
      <body className="antialiased">
        <PWAProvider />
        {children}
      </body>
    </html>
  );
}
