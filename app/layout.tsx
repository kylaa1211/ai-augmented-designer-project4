import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './globals.css';

export const metadata: Metadata = {
  title: 'Dear Groomer | Ginny’s Grooming',
  description: 'Write an illustrated postcard from your dog for your visit to Ginny’s Grooming.',
};

export default function Layout({ children }: { children: ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
