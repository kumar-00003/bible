export interface Verse {
  id: string;
  book: string;
  chapter: number;
  verse: number;
  text: string;
}

export interface Chapter {
  id: string;
  book: string;
  chapter: number;
  verses: Verse[];
}

export interface Book {
  id: string;
  name: string;
  chapters: number;
  testament: 'Old' | 'New';
}

const books: Book[] = [
  { id: 'GEN', name: 'Genesis', chapters: 50, testament: 'Old' },
  { id: 'EXO', name: 'Exodus', chapters: 40, testament: 'Old' },
  { id: 'LEV', name: 'Leviticus', chapters: 27, testament: 'Old' },
  { id: 'NUM', name: 'Numbers', chapters: 36, testament: 'Old' },
  { id: 'DEU', name: 'Deuteronomy', chapters: 34, testament: 'Old' },
  { id: 'JOS', name: 'Joshua', chapters: 24, testament: 'Old' },
  { id: 'JDG', name: 'Judges', chapters: 21, testament: 'Old' },
  { id: 'RUT', name: 'Ruth', chapters: 4, testament: 'Old' },
  { id: '1SA', name: '1 Samuel', chapters: 31, testament: 'Old' },
  { id: '2SA', name: '2 Samuel', chapters: 24, testament: 'Old' },
  { id: '1KI', name: '1 Kings', chapters: 22, testament: 'Old' },
  { id: '2KI', name: '2 Kings', chapters: 25, testament: 'Old' },
  { id: 'PSA', name: 'Psalms', chapters: 150, testament: 'Old' },
  { id: 'PRO', name: 'Proverbs', chapters: 31, testament: 'Old' },
  { id: 'MAT', name: 'Matthew', chapters: 28, testament: 'New' },
  { id: 'MRK', name: 'Mark', chapters: 16, testament: 'New' },
  { id: 'LUK', name: 'Luke', chapters: 24, testament: 'New' },
  { id: 'JHN', name: 'John', chapters: 21, testament: 'New' },
  { id: 'ACT', name: 'Acts', chapters: 28, testament: 'New' },
  { id: 'ROM', name: 'Romans', chapters: 16, testament: 'New' },
  { id: '1CO', name: '1 Corinthians', chapters: 16, testament: 'New' },
  { id: '2CO', name: '2 Corinthians', chapters: 13, testament: 'New' },
  { id: 'GAL', name: 'Galatians', chapters: 6, testament: 'New' },
  { id: 'EPH', name: 'Ephesians', chapters: 6, testament: 'New' },
  { id: 'PHP', name: 'Philippians', chapters: 4, testament: 'New' },
  { id: 'COL', name: 'Colossians', chapters: 4, testament: 'New' },
  { id: 'REV', name: 'Revelation', chapters: 22, testament: 'New' },
];

export const getBooks = async (): Promise<Book[]> => {
  // Simulate network delay
  await new Promise(res => setTimeout(res, 100));
  return books;
};

export const getBook = async (bookId: string): Promise<Book | undefined> => {
    // Simulate network delay
  await new Promise(res => setTimeout(res, 50));
  return books.find(b => b.id.toLowerCase() === bookId.toLowerCase());
};

export const getChapter = async (bookId: string, chapterId: string): Promise<Chapter> => {
    // Simulate network delay
    await new Promise(res => setTimeout(res, 200));

    const book = await getBook(bookId);
    if (!book) throw new Error("Book not found");
    
    const chapterNum = parseInt(chapterId, 10);
    if (isNaN(chapterNum) || chapterNum < 1 || chapterNum > book.chapters) {
        throw new Error("Chapter not found");
    }

    // Generate a semi-random number of verses for variety
    const verseCount = (book.chapters * chapterNum + 20) % 45 + 5;

    const verses: Verse[] = Array.from({ length: verseCount }, (_, i) => ({
        id: `${book.id}.${chapterNum}.${i + 1}`,
        book: book.name,
        chapter: chapterNum,
        verse: i + 1,
        text: `This is sample text for ${book.name} chapter ${chapterNum}, verse ${i + 1}. In the beginning God created the heavens and the earth. Now the earth was formless and empty, darkness was over the surface of the deep, and the Spirit of God was hovering over the waters. And God said, "Let there be light," and there was light.`
    }));

    return {
        id: `${book.id}.${chapterNum}`,
        book: book.name,
        chapter: chapterNum,
        verses: verses
    };
}
