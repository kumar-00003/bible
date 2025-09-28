import { getChapter, getBook } from '@/lib/bible';
import { notFound } from 'next/navigation';
import { Reader } from '@/components/bible/reader';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';

export default async function ChapterPage({ params }: { params: { bookId: string; chapterId: string } }) {
  const chapterData = await getChapter(params.bookId, params.chapterId).catch(() => null);
  const bookData = await getBook(params.bookId);

  if (!chapterData || !bookData) {
    notFound();
  }

  return (
    <div className="container mx-auto max-w-4xl px-4 py-8">
      <Breadcrumb className="mb-4">
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/">Books</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink href={`/book/${bookData.id}`} className="font-headline">{bookData.name}</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage className="font-headline">Chapter {chapterData.chapter}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      <h1 className="font-headline text-4xl font-bold tracking-tight lg:text-5xl mb-8">
        {chapterData.book}, Chapter {chapterData.chapter}
      </h1>
      <Reader chapter={chapterData} />
    </div>
  );
}
