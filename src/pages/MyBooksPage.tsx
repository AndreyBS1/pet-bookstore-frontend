import { useState } from 'react';
import { BookCard } from '../components/BookCard';
import { BookDetailDialog } from '../components/BookDetailDialog';
import { Book, CartItem } from '../types/book';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { books } from '../data/books';

interface MyBooksPageProps {
  cartItems: CartItem[];
  onAddToCart: (book: Book) => void;
}

export function MyBooksPage({ cartItems, onAddToCart }: MyBooksPageProps) {
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);

  // Mock user's library - in a real app this would come from a database
  const myLibrary = books.slice(0, 3);
  const wishlist = books.slice(3, 6);

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1>My Books</h1>
          <p className="text-muted-foreground mt-2">
            Manage your personal library and wishlist
          </p>
        </div>

        <Tabs defaultValue="library" className="space-y-6">
          <TabsList>
            <TabsTrigger value="library">My Library</TabsTrigger>
            <TabsTrigger value="wishlist">Wishlist</TabsTrigger>
            <TabsTrigger value="history">Purchase History</TabsTrigger>
          </TabsList>

          <TabsContent value="library" className="space-y-4">
            {myLibrary.length === 0 ? (
              <div className="flex items-center justify-center h-64 text-muted-foreground">
                Your library is empty. Start adding books from the catalog!
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {myLibrary.map((book) => (
                  <BookCard
                    key={book.id}
                    book={book}
                    onViewDetails={setSelectedBook}
                    onAddToCart={onAddToCart}
                  />
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="wishlist" className="space-y-4">
            {wishlist.length === 0 ? (
              <div className="flex items-center justify-center h-64 text-muted-foreground">
                Your wishlist is empty
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {wishlist.map((book) => (
                  <BookCard
                    key={book.id}
                    book={book}
                    onViewDetails={setSelectedBook}
                    onAddToCart={onAddToCart}
                  />
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="history" className="space-y-4">
            <div className="flex items-center justify-center h-64 text-muted-foreground">
              No purchase history yet
            </div>
          </TabsContent>
        </Tabs>
      </div>

      <BookDetailDialog
        book={selectedBook}
        open={!!selectedBook}
        onOpenChange={(open) => !open && setSelectedBook(null)}
        onAddToCart={onAddToCart}
      />
    </div>
  );
}
