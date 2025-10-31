import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { BookOpen, Library, ShoppingBag } from 'lucide-react';
import { Card, CardContent } from '../components/ui/card';
import { BookSection } from '../components/BookSection';
import { BookDetailDialog } from '../components/BookDetailDialog';
import { books } from '../data/books';
import { Book } from '../types/book';

interface MainPageProps {
  onAddToCart: (book: Book) => void;
}

export function MainPage({ onAddToCart }: MainPageProps) {
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);

  // Categorize books for different sections
  const bestsellers = [books[0], books[4], books[7], books[2]]; // The Minimalist Way, Philosophy of Being, Timeless Wisdom, Modern Architecture
  const newArrivals = [books[6], books[0], books[5], books[2]]; // Simplicity Principles, The Minimalist Way, Poetry Collection, Modern Architecture
  const popular = [books[3], books[1], books[5], books[4]]; // Classical Literature, Vintage Stories, Poetry Collection, Philosophy of Being

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="text-center space-y-6">
          <h1 className="text-4xl md:text-5xl">
            Discover Your Next Great Read
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            A curated marketplace for book lovers. Find new and used books from philosophy to poetry.
          </p>
          <div className="flex gap-4 justify-center pt-4">
            <Link to="/catalog">
              <Button size="lg">
                Browse Catalog
              </Button>
            </Link>
            <Link to="/my-books">
              <Button size="lg" variant="outline">
                My Books
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-3 gap-8">
          <Card>
            <CardContent className="p-6 space-y-4">
              <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                <BookOpen className="h-6 w-6 text-primary" />
              </div>
              <h3>Curated Selection</h3>
              <p className="text-muted-foreground">
                Handpicked books across philosophy, literature, poetry, and more.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6 space-y-4">
              <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                <ShoppingBag className="h-6 w-6 text-primary" />
              </div>
              <h3>New & Used</h3>
              <p className="text-muted-foreground">
                Choose from both new releases and carefully preserved vintage editions.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6 space-y-4">
              <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                <Library className="h-6 w-6 text-primary" />
              </div>
              <h3>Personal Library</h3>
              <p className="text-muted-foreground">
                Keep track of your collection and discover new titles based on your interests.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <Card className="bg-primary text-primary-foreground">
          <CardContent className="p-12 text-center space-y-4">
            <h2 className="text-3xl">Start Building Your Library Today</h2>
            <p className="text-lg opacity-90 max-w-xl mx-auto">
              Join our community of readers and find books that inspire, educate, and entertain.
            </p>
            <Link to="/catalog">
              <Button size="lg" variant="secondary" className="mt-4">
                Explore Books
              </Button>
            </Link>
          </CardContent>
        </Card>
      </section>

      {/* Bestsellers Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <BookSection
          title="Bestsellers"
          books={bestsellers}
          onViewDetails={setSelectedBook}
          onAddToCart={onAddToCart}
        />
      </section>

      {/* New Arrivals Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <BookSection
          title="New Arrivals"
          books={newArrivals}
          onViewDetails={setSelectedBook}
          onAddToCart={onAddToCart}
        />
      </section>

      {/* Popular Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <BookSection
          title="Popular"
          books={popular}
          onViewDetails={setSelectedBook}
          onAddToCart={onAddToCart}
        />
      </section>

      <BookDetailDialog
        book={selectedBook}
        open={!!selectedBook}
        onOpenChange={(open) => !open && setSelectedBook(null)}
        onAddToCart={onAddToCart}
      />
    </div>
  );
}