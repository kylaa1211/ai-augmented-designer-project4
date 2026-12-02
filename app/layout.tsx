import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './globals.css';

export const metadata: Metadata = {
  title: 'A Little Off the Top | Ginny’s Grooming',
  description: 'Make an illustrated groom ticket for your first visit to Ginny’s Grooming.',
};

export default function Layout({ children }: { children: ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
