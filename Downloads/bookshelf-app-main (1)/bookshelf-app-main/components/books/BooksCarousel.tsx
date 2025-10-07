'use client';

import { Book, Genre } from '@prisma/client';
import BookCard from './BookCard';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useRef } from 'react';
import { Button } from '@/components/ui/button';

type BookWithGenre = Book & { genre: Genre | null };

export default function BooksCarousel({ books }: { books: BookWithGenre[] }) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (!scrollRef.current) return;
    const scrollAmount = scrollRef.current.clientWidth * 0.8;
    scrollRef.current.scrollBy({
      left: direction === 'left' ? -scrollAmount : scrollAmount,
      behavior: 'smooth',
    });
  };

  if (!books || books.length === 0) {
    return <p className="text-center text-muted-foreground">Nenhum livro encontrado.</p>;
  }

  return (
    <div className="relative w-full">
      {/* Botão esquerdo */}
      <Button
        size="icon"
        variant="outline"
        onClick={() => scroll('left')}
        className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-background/80 backdrop-blur-sm"
      >
        <ChevronLeft className="h-5 w-5" />
      </Button>

      {/* Área de rolagem */}
      <div
        ref={scrollRef}
        className="flex gap-4 overflow-x-auto scroll-smooth scrollbar-hide px-10 py-4"
        style={{
          scrollSnapType: 'x mandatory',
        }}
      >
        {books.slice(0, 8).map((book) => (
          <div
            key={book.id}
            className="flex-shrink-0 w-[200px] scroll-snap-align-start"
          >
            <BookCard book={book} />
          </div>
        ))}
      </div>

      {/* Botão direito */}
      <Button
        size="icon"
        variant="outline"
        onClick={() => scroll('right')}
        className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-background/80 backdrop-blur-sm"
      >
        <ChevronRight className="h-5 w-5" />
      </Button>
    </div>
  );
}
