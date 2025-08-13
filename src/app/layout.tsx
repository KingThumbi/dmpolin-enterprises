import './globals.css';
import Link from 'next/link';
import type { ReactNode } from 'react';

export const metadata = {
  title: 'Dmpolin Enterprises',
  description: 'Empowering communities, inspiring growth… beyond the horizon.',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="flex flex-col min-h-screen">
        {/* Navbar */}
        <header className="bg-white shadow">
          <nav className="container mx-auto flex justify-between items-center p-4">
            <Link href="/" className="text-xl font-bold text-blue-700">Dmpolin Enterprises</Link>
            <ul className="flex gap-6 text-sm font-medium">
              <li><Link href="/about">About</Link></li>
              <li><Link href="/branches">Branches</Link></li>
              <li><Link href="/contact">Contact</Link></li>
            </ul>
          </nav>
        </header>

        {/* Page Content */}
        <main className="flex-grow">{children}</main>

        {/* Footer */}
        <footer className="bg-gray-800 text-white p-4 text-center">
          <p>&copy; {new Date().getFullYear()} Dmpolin Enterprises. All rights reserved.</p>
        </footer>
      </body>
    </html>
  );
}
// This is the root layout for the Dmpolin Enterprises application.