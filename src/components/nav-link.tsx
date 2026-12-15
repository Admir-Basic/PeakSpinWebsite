'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';

/** Link u zaglavlju koji označi otvorenu stranicu (pozadina i crta dole u boji linka). */
export function NavLink({ href, className = '', activeClass = '', children }: { href: string; className?: string; activeClass?: string; children: ReactNode }) {
  const path = usePathname() ?? '';
  const norm = (p: string) => (p.endsWith('/') ? p : `${p}/`);
  const active = norm(path).startsWith(norm(href));
  return (
    <Link
      href={href}
      aria-current={active ? 'page' : undefined}
      className={`${className} ${active ? `bg-white/10 shadow-[inset_0_-2px_0_currentColor] ${activeClass}` : ''}`}
    >
      {children}
    </Link>
  );
}
