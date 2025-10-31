import { Book } from '../types/book';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface BookCardProps {
  book: Book;
  onViewDetails: (book: Book) => void;
  onAddToCart: (book: Book) => void;
}

export function BookCard({ book, onViewDetails, onAddToCart }: BookCardProps) {
  return (
    <Card className="group cursor-pointer hover:shadow-lg transition-shadow overflow-hidden">
      <div onClick={() => onViewDetails(book)}>
        <div className="aspect-[3/4] overflow-hidden bg-muted">
          <ImageWithFallback
            src={book.image}
            alt={book.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>
        <CardContent className="p-4">
          <div className="space-y-2">
            <div className="flex items-start justify-between gap-2">
              <h3 className="line-clamp-1">{book.title}</h3>
              <Badge
                variant={book.condition === 'new' ? 'default' : 'secondary'}
                className="shrink-0"
              >
                {book.condition}
              </Badge>
            </div>
            <p className="text-muted-foreground">{book.author}</p>
            <div className="flex items-center justify-between pt-2">
              <span>${book.price.toFixed(2)}</span>
              <Button
                size="sm"
                onClick={(e) => {
                  e.stopPropagation();
                  onAddToCart(book);
                }}
              >
                Add to Cart
              </Button>
            </div>
          </div>
        </CardContent>
      </div>
    </Card>
  );
}