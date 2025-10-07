"use client";

import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import BookCard from "@/components/books/BookCard";

interface Book {
  id: string;
  // ...outras propriedades relevantes
}

interface BooksCarouselProps {
  books: Book[];
}

export default function BooksCarousel({ books }: BooksCarouselProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    const container = scrollRef.current;
    if (!container) return;
    const scrollAmount = container.offsetWidth * 0.8;
    container.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    });
  };

  if (!books || books.length === 0) {
    return (
      <div className="w-full text-center text-muted-foreground py-10">
        Nenhum livro encontrado com os filtros atuais.
      </div>
    );
  }

  return (
    <div className="relative w-full">
      <div className="flex items-center justify-between mb-4">
        <Button
          variant="outline"
          size="icon"
          aria-label="Scroll left"
          onClick={() => scroll("left")}
          className="mr-4 border-2 border-primary bg-background shadow-lg hover:bg-primary hover:text-background transition-all duration-200 h-14 w-14 rounded-full flex items-center justify-center"
        >
          <ChevronLeft className="h-8 w-8" strokeWidth={2.5} />
        </Button>
        <Button
          variant="outline"
          size="icon"
          aria-label="Scroll right"
          onClick={() => scroll("right")}
          className="ml-4 border-2 border-primary bg-background shadow-lg hover:bg-primary hover:text-background transition-all duration-200 h-14 w-14 rounded-full flex items-center justify-center"
        >
          <ChevronRight className="h-8 w-8" strokeWidth={2.5} />
        </Button>
      </div>
      <div
        ref={scrollRef}
        className="flex gap-4 overflow-x-auto scroll-smooth scroll-px-4 pb-2 px-1"
        style={{ scrollSnapType: "x mandatory" }}
      >
        {books.slice(0, 8).map((book) => (
          <div
            key={book.id}
            className="min-w-[220px] max-w-[260px] flex-shrink-0 scroll-snap-align-start"
          >
            <BookCard book={book} />
          </div>
        ))}
      </div>
    </div>
  );
}
