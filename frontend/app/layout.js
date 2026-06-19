import "./globals.css";

export const metadata = {
  title: "Dev Memory Agent",
  description: "AI-powered developer profile that learns from your projects",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-terminal-bg text-terminal-text font-mono min-h-screen">
        {/* Top navigation bar */}
        <nav className="border-b border-terminal-border px-6 py-3 flex items-center gap-3">
          <span className="text-terminal-green text-lg">▲</span>
          <span className="text-terminal-text font-medium tracking-tight">
            dev<span className="text-terminal-cyan">.</span>memory
          </span>
          <span className="text-terminal-muted text-sm ml-2">// AI developer profile</span>
          <div className="ml-auto flex gap-4 text-sm">
            <a href="/" className="text-terminal-dim hover:text-terminal-cyan transition-colors">
              input
            </a>
            <a href="/dashboard" className="text-terminal-dim hover:text-terminal-cyan transition-colors">
              dashboard
            </a>
          </div>
        </nav>
        <main className="max-w-4xl mx-auto px-6 py-10">{children}</main>
      </body>
    </html>
  );
}
