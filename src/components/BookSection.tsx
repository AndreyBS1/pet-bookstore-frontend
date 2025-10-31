import { Book } from '../types/book';
import { BookCard } from './BookCard';
import { Button } from './ui/button';
import { ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

interface BookSectionProps {
  title: string;
  books: Book[];
  onViewDetails: (book: Book) => void;
  onAddToCart: (book: Book) => void;
}

export function BookSection({ title, books, onViewDetails, onAddToCart }: BookSectionProps) {
  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <h2>{title}</h2>
        <Link to="/catalog">
          <Button variant="ghost" className="gap-1">
            View All
            <ChevronRight className="h-4 w-4" />
          </Button>
        </Link>
      </div>
      
      <div className="overflow-x-auto pb-4 -mx-4 px-4">
        <div className="flex gap-6 min-w-min">
          {books.map((book) => (
            <div key={book.id} className="w-[240px] flex-shrink-0">
              <BookCard
                book={book}
                onViewDetails={onViewDetails}
                onAddToCart={onAddToCart}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
