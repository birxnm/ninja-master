import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Link from 'next/link';
import ThemeToggle from '../components/ThemeToggle';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Ninja Master | Premium AI Chess Dojo',
  description: 'Experience a world-class strategic environment. Play against 4 Ninja AI Grandmasters or challenge players worldwide.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-theme="dark">
      <body className={inter.className}>
        <div className="container">
          <header className="header-bar">
            <Link href="/" className="logo">
              NINJA
              <span className="logo-sub">MASTER</span>
            </Link>
            
            <div className="header-right">
              <nav className="nav-links">
                <Link href="/play" className="nav-link">Play</Link>
                <Link href="/coach" className="nav-link">AI Sensei</Link>
                <Link href="/leaderboard" className="nav-link">Leaderboard</Link>
                <Link href="/pro" className="nav-link nav-link-active">Pro Dojo</Link>
              </nav>
              <ThemeToggle />
            </div>
          </header>

          <main>{children}</main>

          <footer style={{ padding: '3rem 0', textAlign: 'center', color: 'var(--text-secondary)', fontSize: '0.85rem', borderTop: '1px solid var(--panel-border)', marginTop: '5rem' }}>
            <p>&copy; 2026 Ninja Master Chess Dojo. All rights reserved.</p>
            <div style={{ marginTop: '0.8rem', display: 'flex', justifyContent: 'center', gap: '2rem' }}>
              <Link href="#">Terms</Link>
              <Link href="#">Privacy</Link>
              <Link href="#">Support</Link>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
