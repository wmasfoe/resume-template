import { Metadata } from 'next'
import Script from 'next/script'

import './styles/globals.css'
import './styles/markdown.scss'

export const metadata: Metadata = {
  title: 'Resume Template | 前端开发工程师',
  description: '一个基于 Next.js、TypeScript 和 JSON 数据的在线简历模板，支持网页展示、AI 问答入口和 PDF 生成。',
  keywords: 'React, Vue, TypeScript, 前端开发, Web开发, JavaScript, Next.js',
  authors: [{ name: 'Resume Template' }],
  openGraph: {
    title: 'Resume Template | 前端开发工程师',
    description: '一个基于 Next.js、TypeScript 和 JSON 数据的在线简历模板，支持网页展示、AI 问答入口和 PDF 生成。',
    type: 'website',
    locale: 'zh_CN',
    siteName: 'Resume Template',
  },
  robots: {
    index: true,
    follow: true,
  },
  viewport: {
    width: 'device-width',
    initialScale: 1,
  },
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'Resume Template',
  },
  formatDetection: {
    telephone: false,
  },
  other: {
    'msapplication-TileColor': '#ffffff',
    'msapplication-tap-highlight': 'no',
    'mobile-web-app-capable': 'yes',
  },
}

const LocaleLayout = ({
  children,
}: {
  children: React.ReactNode
}) => {
  return (
    <html lang="zh-CN">
      <body>
        <Script
          id="schema-jsonld"
          type="application/ld+json"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'http://schema.org',
              '@type': 'Person',
              name: '张三',
              jobTitle: '前端开发工程师',
              url: 'https://example.com',
              sameAs: [
                'https://github.com/example-user',
              ]
            })
          }}
        />
        <div className="w-screen min-h-screen min-w-[300px]">
          {children}
        </div>
      </body>
    </html>
  )
}

export default LocaleLayout
