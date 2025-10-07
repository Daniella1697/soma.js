// app/(routes)/books/page.tsx

export const dynamic = 'force-dynamic';

import { getBooks } from '@/data/book';
// import BookCard from '@/components/books/BookCard';
import BooksCarousel from '@/components/BooksCarousel';
import BookFilters from '@/components/books/BookFilters';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { BookOpenText } from 'lucide-react';
import { getGenres } from '@/data/genres';


// Este é um Server Component que busca os dados no servidor.
export default async function BookshelfPage({
    searchParams,
}: {
    searchParams: { search?: string; genre?: string; page?: string };
}) {

    // Busca os livros com base nos filtros (função getBooks já suporta isso)
    const allBooks = await getBooks(searchParams?.search, searchParams?.genre);
    const genres = await getGenres();

    // Paginação
    const booksPerPage = 8;
    const totalBooks = allBooks.length;
    const totalPages = Math.max(1, Math.ceil(totalBooks / booksPerPage));
    const currentPage = Math.max(1, Math.min(Number(searchParams?.page) || 1, totalPages));
    const startIdx = (currentPage - 1) * booksPerPage;
    const endIdx = startIdx + booksPerPage;
    const booksToShow = allBooks.slice(startIdx, endIdx);

    // Função para construir a URL da página
    function getPageUrl(page: number) {
        // Filtra apenas valores string, number ou boolean
        const safeParams: Record<string, string> = {};
        for (const key in searchParams) {
            const value = searchParams[key];
            if (
                typeof value === 'string' ||
                typeof value === 'number' ||
                typeof value === 'boolean'
            ) {
                safeParams[key] = String(value);
            }
        }
        safeParams.page = String(page);
        const params = new URLSearchParams(safeParams);
        return `/books?${params.toString()}`;
    }

    return (
        <section className="space-y-8">
            <h1 className="text-3xl font-bold flex items-center">
                <BookOpenText className="mr-3 h-7 w-7" />
                Minha Biblioteca
            </h1>
            {/* Área de Filtros e Busca */}
            <BookFilters genres={genres} />

            <div className="flex flex-col gap-4 md:flex-row md:justify-between">
                <p className="text-muted-foreground">
                    Exibindo {booksToShow.length} de {totalBooks} livros. Página {currentPage} de {totalPages}.
                </p>
            </div>

            {/* Carrossel de Livros */}
            <BooksCarousel books={booksToShow} />

            {/* Paginação */}
            <div className="flex justify-center gap-2 pt-4">
                <Button
                    variant="outline"
                    size="sm"
                    asChild
                    disabled={currentPage === 1}
                >
                    <Link href={getPageUrl(currentPage - 1)} aria-disabled={currentPage === 1}>
                        Anterior
                    </Link>
                </Button>
                <span className="px-3 py-2 text-muted-foreground text-sm">
                    Página {currentPage} de {totalPages}
                </span>
                <Button
                    variant="outline"
                    size="sm"
                    asChild
                    disabled={currentPage === totalPages}
                >
                    <Link href={getPageUrl(currentPage + 1)} aria-disabled={currentPage === totalPages}>
                        Próxima
                    </Link>
                </Button>
            </div>

            {/* Navegação rápida para Adicionar Novo Livro */}
            <div className="pt-8 text-center">
                <Button size="lg" asChild>
                    <Link href="/books/new">Adicionar Novo Livro</Link>
                </Button>
            </div>
        </section>
    );
}
