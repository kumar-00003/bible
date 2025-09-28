import { getBooks, type Book } from '@/lib/bible';
import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ArrowRight } from 'lucide-react';

export default async function Home() {
  const books = await getBooks();

  return (
    <div className="container mx-auto max-w-7xl px-4 py-8">
      <h1 className="font-headline text-4xl font-bold tracking-tight lg:text-5xl mb-8">
        The Holy Bible
      </h1>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {books.map((book) => (
          <Link href={`/book/${book.id}`} key={book.id} className="group">
            <Card className="h-full transition-all duration-300 ease-in-out hover:shadow-lg hover:border-primary">
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle className="font-headline text-xl">{book.name}</CardTitle>
                  <CardDescription>{book.chapters} Chapters</CardDescription>
                </div>
                <ArrowRight className="h-5 w-5 text-muted-foreground transition-transform duration-300 group-hover:translate-x-1 group-hover:text-primary" />
              </CardHeader>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
