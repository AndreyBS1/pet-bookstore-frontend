import { SharedUi } from '@/shared'
import { BookTypes, BookUi } from '@/units/book'
import Link from 'next/link'

// const books: BookTypes.Item[] = []

export default function IndexPage() {
  // Categorize books for different sections
  // const bestsellers = [books[0], books[4], books[7], books[2]] // The Minimalist Way, Philosophy of Being, Timeless Wisdom, Modern Architecture
  // const newArrivals = [books[6], books[0], books[5], books[2]] // Simplicity Principles, The Minimalist Way, Poetry Collection, Modern Architecture
  // const popular = [books[3], books[1], books[5], books[4]] // Classical Literature, Vintage Stories, Poetry Collection, Philosophy of Being
  const bestsellers: BookTypes.Item[] = [] // The Minimalist Way, Philosophy of Being, Timeless Wisdom, Modern Architecture
  const newArrivals: BookTypes.Item[] = [] // Simplicity Principles, The Minimalist Way, Poetry Collection, Modern Architecture
  const popular: BookTypes.Item[] = [] // Classical Literature, Vintage Stories, Poetry Collection, Philosophy of Being

  return (
    <div className="bg-background min-h-screen">
      {/* Hero Section */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        <div className="space-y-6 text-center">
          <h1 className="text-4xl md:text-5xl">Discover Your Next Great Read</h1>
          <p className="text-muted-foreground mx-auto max-w-2xl text-xl">
            A curated marketplace for book lovers. Find new and used books from philosophy to poetry.
          </p>
          <div className="flex justify-center gap-4 pt-4">
            <Link href="/catalog">
              <SharedUi.Button variant="color:primary size:lg">Browse Catalog</SharedUi.Button>
            </Link>
            <Link href="/my-books">
              <SharedUi.Button variant="color:outline size:lg">My Books</SharedUi.Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3">
          <SharedUi.Card.Container>
            <SharedUi.Card.Content className="space-y-4 p-6">
              <div className="bg-primary/10 flex h-12 w-12 items-center justify-center rounded-lg">
                <SharedUi.Icon name="book-open" className="text-primary h-6 w-6" />
              </div>
              <h3>Curated Selection</h3>
              <p className="text-muted-foreground">
                Handpicked books across philosophy, literature, poetry, and more.
              </p>
            </SharedUi.Card.Content>
          </SharedUi.Card.Container>

          <SharedUi.Card.Container>
            <SharedUi.Card.Content className="space-y-4 p-6">
              <div className="bg-primary/10 flex h-12 w-12 items-center justify-center rounded-lg">
                <SharedUi.Icon name="shopping-bag" className="text-primary h-6 w-6" />
              </div>
              <h3>New & Used</h3>
              <p className="text-muted-foreground">
                Choose from both new releases and carefully preserved vintage editions.
              </p>
            </SharedUi.Card.Content>
          </SharedUi.Card.Container>

          <SharedUi.Card.Container>
            <SharedUi.Card.Content className="space-y-4 p-6">
              <div className="bg-primary/10 flex h-12 w-12 items-center justify-center rounded-lg">
                <SharedUi.Icon name="library" className="text-primary h-6 w-6" />
              </div>
              <h3>Personal Library</h3>
              <p className="text-muted-foreground">
                Keep track of your collection and discover new titles based on your interests.
              </p>
            </SharedUi.Card.Content>
          </SharedUi.Card.Container>
        </div>
      </section>

      {/* CTA Section */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SharedUi.Card.Container className="bg-primary text-primary-foreground">
          <SharedUi.Card.Content className="space-y-4 p-12 text-center">
            <h2 className="text-3xl">Start Building Your Library Today</h2>
            <p className="mx-auto max-w-xl text-lg opacity-90">
              Join our community of readers and find books that inspire, educate, and entertain.
            </p>
            <Link href="/catalog">
              <SharedUi.Button variant="color:secondary size:lg" className="mt-4">
                Explore Books
              </SharedUi.Button>
            </Link>
          </SharedUi.Card.Content>
        </SharedUi.Card.Container>
      </section>

      {/* Bestsellers Section */}
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <BookUi.BookSection title="Bestsellers" books={bestsellers} />
      </section>

      {/* New Arrivals Section */}
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <BookUi.BookSection title="New Arrivals" books={newArrivals} />
      </section>

      {/* Popular Section */}
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <BookUi.BookSection title="Popular" books={popular} />
      </section>

      {/* <BookDetailDialog
        book={selectedBook}
        open={!!selectedBook}
        onOpenChange={(open) => !open && setSelectedBook(null)}
        onAddToCart={onAddToCart}
      /> */}
    </div>
  )
}
