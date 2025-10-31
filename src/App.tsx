import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { CartSheet } from './components/CartSheet';
import { MainPage } from './pages/MainPage';
import { CatalogPage } from './pages/CatalogPage';
import { MyBooksPage } from './pages/MyBooksPage';
import { ProfilePage } from './pages/ProfilePage';
import { Book, CartItem } from './types/book';
import { toast } from 'sonner@2.0.3';

export default function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const handleAddToCart = (book: Book) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === book.id);
      if (existing) {
        toast.success('Updated cart quantity');
        return prev.map((item) =>
          item.id === book.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      toast.success('Added to cart');
      return [...prev, { ...book, quantity: 1 }];
    });
  };

  const handleUpdateQuantity = (id: string, quantity: number) => {
    if (quantity < 1) return;
    setCartItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, quantity } : item))
    );
  };

  const handleRemoveItem = (id: string) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
    toast.success('Removed from cart');
  };

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <Router>
      <div className="min-h-screen bg-background flex flex-col">
        <Header
          cartCount={cartCount}
          onCartClick={() => setIsCartOpen(true)}
        />

        <Routes>
          <Route 
            path="/" 
            element={
              <MainPage 
                onAddToCart={handleAddToCart}
              />
            } 
          />
          <Route 
            path="/catalog" 
            element={
              <CatalogPage 
                cartItems={cartItems}
                onAddToCart={handleAddToCart}
              />
            } 
          />
          <Route 
            path="/my-books" 
            element={
              <MyBooksPage 
                cartItems={cartItems}
                onAddToCart={handleAddToCart}
              />
            } 
          />
          <Route path="/profile" element={<ProfilePage />} />
        </Routes>

        <Footer />

        <CartSheet
          open={isCartOpen}
          onOpenChange={setIsCartOpen}
          items={cartItems}
          onUpdateQuantity={handleUpdateQuantity}
          onRemoveItem={handleRemoveItem}
        />
      </div>
    </Router>
  );
}