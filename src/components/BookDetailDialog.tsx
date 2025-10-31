import { Book } from '../types/book';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface BookDetailDialogProps {
  book: Book | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onAddToCart: (book: Book) => void;
}

export function BookDetailDialog({ book, open, onOpenChange, onAddToCart }: BookDetailDialogProps) {
  if (!book) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl">
        <div className="grid md:grid-cols-2 gap-6">
          {/* Image */}
          <div className="aspect-[3/4] overflow-hidden rounded-lg bg-muted">
            <ImageWithFallback
              src={book.image}
              alt={book.title}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Details */}
          <div className="flex flex-col">
            <DialogHeader>
              <DialogTitle>{book.title}</DialogTitle>
            </DialogHeader>
            
            <div className="space-y-4 mt-4">
              <div>
                <p className="text-muted-foreground">by {book.author}</p>
                {book.year && (
                  <p className="text-muted-foreground mt-1">{book.year}</p>
                )}
              </div>

              <div className="flex items-center gap-2">
                <Badge variant="outline">{book.category}</Badge>
                <Badge variant={book.condition === 'new' ? 'default' : 'secondary'}>
                  {book.condition}
                </Badge>
              </div>

              <div className="border-t pt-4">
                <p>{book.description}</p>
              </div>

              <div className="border-t pt-4 mt-auto">
                <div className="flex items-center justify-between">
                  <span>${book.price.toFixed(2)}</span>
                  <Button
                    onClick={() => {
                      onAddToCart(book);
                      onOpenChange(false);
                    }}
                  >
                    Add to Cart
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}