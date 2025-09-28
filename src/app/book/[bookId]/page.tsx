import { getBook } from '@/lib/bible';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Button } from '@/components/ui/button';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';
import { Download } from 'lucide-react';

export default async function BookPage({ params }: { params: { bookId: string } }) {
  const book = await getBook(params.bookId);

  if (!book) {
    notFound();
  }

  return (
    <div className="container mx-auto max-w-5xl px-4 py-8">
      <Breadcrumb className="mb-8">
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/">Books</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage className="font-headline">{book.name}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      
      <div className="flex flex-col items-start gap-4 md:flex-row md:items-center md:justify-between mb-8">
        <h1 className="font-headline text-4xl font-bold tracking-tight lg:text-5xl">
          {book.name}
        </h1>
        <Button>
          <Download className="mr-2 h-4 w-4" />
          Download Book
        </Button>
      </div>

      <div className="rounded-lg border bg-card p-6">
        <h2 className="font-headline text-2xl font-semibold mb-6">Chapters</h2>
        <div className="grid grid-cols-5 gap-2 sm:grid-cols-8 md:grid-cols-10 lg:grid-cols-12">
          {Array.from({ length: book.chapters }, (_, i) => i + 1).map((chapter) => (
            <Link href={`/book/${book.id}/${chapter}`} key={chapter}>
              <Button
                variant="outline"
                className="h-12 w-12 text-lg transition-colors hover:bg-primary/10 hover:text-primary"
              >
                {chapter}
              </Button>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
