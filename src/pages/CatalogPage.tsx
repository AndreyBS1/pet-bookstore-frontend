import { useState, useMemo } from 'react';
import { FilterBar } from '../components/FilterBar';
import { BookCard } from '../components/BookCard';
import { BookDetailDialog } from '../components/BookDetailDialog';
import { books } from '../data/books';
import { Book, CartItem } from '../types/book';
import { toast } from 'sonner@2.0.3';
import { Input } from '../components/ui/input';
import { Search } from 'lucide-react';

interface CatalogPageProps {
  cartItems: CartItem[];
  onAddToCart: (book: Book) => void;
}

export function CatalogPage({ cartItems, onAddToCart }: CatalogPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [category, setCategory] = useState('all');
  const [condition, setCondition] = useState('all');
  const [sortBy, setSortBy] = useState('title');
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);

  // Filter and sort books
  const filteredBooks = useMemo(() => {
    let result = books.filter((book) => {
      const matchesSearch =
        book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        book.author.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = category === 'all' || book.category === category;
      const matchesCondition = condition === 'all' || book.condition === condition;
      return matchesSearch && matchesCategory && matchesCondition;
    });

    // Sort
    result.sort((a, b) => {
      switch (sortBy) {
        case 'price-asc':
          return a.price - b.price;
        case 'price-desc':
          return b.price - a.price;
        case 'title':
          return a.title.localeCompare(b.title);
        case 'author':
          return a.author.localeCompare(b.author);
        default:
          return 0;
      }
    });

    return result;
  }, [searchQuery, category, condition, sortBy]);

  return (
    <div className="min-h-screen bg-background">
      {/* Search Section */}
      <div className="border-b bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="max-w-2xl mx-auto">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search books by title or author..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 h-12"
              />
            </div>
          </div>
        </div>
      </div>

      <FilterBar
        category={category}
        condition={condition}
        sortBy={sortBy}
        onCategoryChange={setCategory}
        onConditionChange={setCondition}
        onSortChange={setSortBy}
        totalBooks={filteredBooks.length}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {filteredBooks.length === 0 ? (
          <div className="flex items-center justify-center h-64 text-muted-foreground">
            No books found
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredBooks.map((book) => (
              <BookCard
                key={book.id}
                book={book}
                onViewDetails={setSelectedBook}
                onAddToCart={onAddToCart}
              />
            ))}
          </div>
        )}
      </main>

      <BookDetailDialog
        book={selectedBook}
        open={!!selectedBook}
        onOpenChange={(open) => !open && setSelectedBook(null)}
        onAddToCart={onAddToCart}
      />
    </div>
  );
}
