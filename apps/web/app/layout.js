export default function RootLayout({ children }) {
  return (
    <html lang="zh-CN">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
        <title>AI短剧漫剧平台</title>
        <meta name="description" content="AI驱动的短剧漫剧智能创作平台" />
      </head>
      <body className="antialiased min-h-screen" style={{ backgroundColor: "#0a0a0f", color: "#e2e8f0", fontFamily: "'PingFang SC', 'Microsoft YaHei', sans-serif" }}>
        {children}
      </body>
    </html>
  );
}
