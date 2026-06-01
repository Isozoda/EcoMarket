'use client';

import { useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';

export default function CategoryDetailPage() {
  const params = useParams();
  const router = useRouter();
  const slug = params?.slug as string;

  useEffect(() => {
    if (slug) {
      router.replace(`/catalog?category=${slug}`);
    }
  }, [slug, router]);

  return (
    <div className="flex items-center justify-center min-h-[400px] select-none text-slate-400">
      <div className="flex flex-col items-center gap-3">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
        <span className="text-xs font-semibold text-slate-400 animate-pulse">
          Категория борборсозӣ мешавад...
        </span>
      </div>
    </div>
  );
}
