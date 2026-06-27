import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Gamebook - Your Game. Your Legacy.',
  description: 'Premium gaming social platform for profiles, ranks, clips, and verified gamer identity.'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body><div className="particle"/><div className="particle"/><div className="particle"/><div className="particle"/><div className="particle"/>{children}</body></html>;
}
