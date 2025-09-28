'use client';

import Link from 'next/link';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { BookOpen } from 'lucide-react';

export function Header() {
  const logo = PlaceHolderImages.find((img) => img.id === 'logo');

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 max-w-7xl items-center">
        <div className="flex items-center space-x-4">
          <Link href="/" className="flex items-center space-x-2">
            <BookOpen className="h-7 w-7 text-primary" />
            <span className="font-headline text-2xl font-bold text-primary">
              Offline Light
            </span>
          </Link>
        </div>
        {/* Future nav items can go here */}
      </div>
    </header>
  );
}
