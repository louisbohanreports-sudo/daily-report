import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "The Situation Room — Daily Report",
  description: "Personal daily intelligence briefing",
  icons: {
    icon: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🕐</text></svg>",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark h-full antialiased">
      <body className="min-h-full flex flex-col bg-[#0a0a0f] text-[#f1f5f9]">
        <nav className="sticky top-0 z-50 glass-strong border-b border-white/5">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between">
            <a href="/" className="flex items-center gap-3 group">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-400 to-cyan-400 flex items-center justify-center text-[10px] font-bold text-[#0a0a0f]">
                SR
              </div>
              <div className="hidden sm:block">
                <div className="text-sm font-semibold text-[#f1f5f9]">
                  The Situation Room
                </div>
                <div className="text-[10px] text-[#94a3b8] font-mono">
                  Daily Intelligence Briefing
                </div>
              </div>
            </a>
            <div className="flex items-center gap-1">
              <NavLink href="/" icon="📊" label="Today" />
              <NavLink href="/history" icon="📅" label="History" />
              <NavLink href="/settings" icon="⚙️" label="Settings" />
            </div>
          </div>
        </nav>
        <main className="flex-1">{children}</main>
      </body>
    </html>
  );
}

function NavLink({ href, icon, label }: { href: string; icon: string; label: string }) {
  return (
    <a
      href={href}
      className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm text-[#94a3b8] hover:text-[#f1f5f9] hover:bg-white/5 transition-all duration-200"
    >
      <span className="text-base">{icon}</span>
      <span className="hidden sm:inline">{label}</span>
    </a>
  );
}
