import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'MCP Server Starter Kit — Model Context Protocol Enterprise Foundation',
  description: 'The battle-tested foundation for building scalable, enterprise-ready MCP tools and resources. Complete with OAuth/API key authentication, rate limiting, and dual Stdio/SSE transports.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased selection:bg-slate-800 selection:text-white">
        {children}
      </body>
    </html>
  );
}
