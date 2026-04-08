import { useState, useMemo, useRef, useEffect } from 'react';
import { useProducts } from '@/contexts/ProductContext';
import { useCart } from '@/hooks/useCart';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ShoppingCart, Loader2, AlertCircle, ChevronRight, ChevronLeft } from 'lucide-react';
import { Link } from 'wouter';
import { toast } from 'sonner';
import ProductModal from '@/components/ProductModal';
import CartNotification from '@/components/CartNotification';
import { Product, ProductCategory } from '@/lib/types';

/**
 * Menu Page - Modern Casual Food Design
 * Displays all products with categories and product details modal
 */

const CATEGORIES: { id: ProductCategory; label: string; icon: string }[] = [
  { id: 'combos', label: 'Combos', icon: '📦' },
  { id: 'hamburguer-tradicional', label: 'Hambúrguer Tradicional', icon: '🍔' },
  { id: 'hamburguer-especial', label: 'Hambúrguer Especial', icon: '👑' },
  { id: 'pastel', label: 'Pastel', icon: '🥟' },
  { id: 'panqueca', label: 'Panqueca', icon: '🥞' },
  { id: 'espaguete', label: 'Espaguete', icon: '🍝' },
  { id: 'baguete', label: 'Baguete', icon: '🥖' },
  { id: 'hot-dog', label: 'Hot Dog', icon: '🌭' },
  { id: 'bebidas', label: 'Bebidas', icon: '🥤' },
  { id: 'batata-frita', label: 'Batata Frita', icon: '🍟' },
];

export default function Menu() {
  const { products, loading, error } = useProducts();
  const { items, addItem, itemCount } = useCart();
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory>('combos');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [showNotification, setShowNotification] = useState(false);
  const [notificationProduct, setNotificationProduct] = useState('');
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const filteredProducts = useMemo(() => {
    return products.filter((p) => p.category === selectedCategory);
  }, [products, selectedCategory]);

  const handleProductClick = (product: Product) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  const handleAddToCart = (quantity: number) => {
    if (!selectedProduct) return;

    for (let i = 0; i < quantity; i++) {
      addItem({
        productId: selectedProduct.id,
        name: selectedProduct.name,
        price: selectedProduct.price,
        quantity: 1,
        image: selectedProduct.image,
        category: selectedProduct.category,
      });
    }

    setNotificationProduct(selectedProduct.name);
    setShowNotification(true);
  };

  // Check scroll position
  const checkScroll = () => {
    if (scrollContainerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
      setCanScrollLeft(scrollLeft > 0);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  useEffect(() => {
    checkScroll();
    const container = scrollContainerRef.current;
    container?.addEventListener('scroll', checkScroll);
    window.addEventListener('resize', checkScroll);
    return () => {
      container?.removeEventListener('scroll', checkScroll);
      window.removeEventListener('resize', checkScroll);
    };
  }, []);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = 300;
      scrollContainerRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="w-12 h-12 animate-spin text-primary" />
          <p className="text-foreground">Carregando cardápio...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-4 text-center">
          <AlertCircle className="w-12 h-12 text-destructive" />
          <p className="text-foreground font-semibold">Erro ao carregar cardápio</p>
          <p className="text-muted-foreground">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-white shadow-md border-b border-border">
        <div className="container flex items-center justify-between py-4">
          <div className="flex items-center gap-3">
            <div className="text-3xl font-bold text-primary">Lanchão</div>
            <div>
              <p className="text-sm text-muted-foreground">Cardápio Online</p>
            </div>
          </div>
          <Link href="/checkout">
            <Button className="relative gap-2 btn-primary">
              <ShoppingCart className="w-5 h-5" />
              <span>Carrinho</span>
              {itemCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-destructive text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold">
                  {itemCount}
                </span>
              )}
            </Button>
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary/15 to-secondary/15 py-12 md:py-16 border-b border-border">
        <div className="container text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Bem-vindo ao Lanchão Massa
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Os melhores lanches da região, preparados com ingredientes frescos e muito sabor.
            Peça agora e receba em sua porta!
          </p>
        </div>
      </section>

      {/* Contact Info */}
      <section className="bg-secondary/5 py-6 border-b border-border">
        <div className="container flex flex-col md:flex-row items-center justify-center gap-6 text-center md:text-left">
          <div>
            <p className="text-sm text-muted-foreground font-semibold">📍 Endereço</p>
            <p className="font-semibold text-foreground">
              Rua Janduí Alves Porto, 47 - Massaranduba, PB
            </p>
          </div>
          <div className="hidden md:block w-px h-12 bg-border" />
          <div>
            <p className="text-sm text-muted-foreground font-semibold">📱 WhatsApp</p>
            <a
              href="https://wa.me/5583981053745"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-primary hover:text-orange-600 transition-colors"
            >
              (83) 98105-3745
            </a>
          </div>
        </div>
      </section>

      {/* Categories with Scroll Indicators */}
      <section className="py-6 border-b border-border sticky top-20 bg-white z-30 shadow-sm">
        <div className="container">
          <div className="relative">
            {/* Left Scroll Button */}
            {canScrollLeft && (
              <button
                onClick={() => scroll('left')}
                className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white rounded-full p-2 shadow-md hover:shadow-lg transition-shadow"
              >
                <ChevronLeft className="w-5 h-5 text-primary" />
              </button>
            )}

            {/* Categories Container */}
            <div
              ref={scrollContainerRef}
              className="flex overflow-x-auto gap-3 pb-2 px-8 md:px-0 md:flex-wrap md:justify-start scroll-smooth"
              style={{ scrollBehavior: 'smooth' }}
            >
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-4 py-2 rounded-full font-semibold whitespace-nowrap transition-all flex items-center gap-2 ${
                    selectedCategory === cat.id
                      ? 'bg-primary text-white shadow-md'
                      : 'bg-secondary/20 text-foreground hover:bg-secondary/30'
                  }`}
                >
                  <span>{cat.icon}</span>
                  <span>{cat.label}</span>
                </button>
              ))}
            </div>

            {/* Right Scroll Button */}
            {canScrollRight && (
              <button
                onClick={() => scroll('right')}
                className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white rounded-full p-2 shadow-md hover:shadow-lg transition-shadow"
              >
                <ChevronRight className="w-5 h-5 text-primary" />
              </button>
            )}
          </div>

          {/* Scroll Hint */}
          {canScrollRight && (
            <div className="text-center mt-3 md:hidden">
              <p className="text-xs text-muted-foreground">
                ← Deslize para ver mais categorias →
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-12 md:py-16">
        <div className="container">
          <h3 className="text-3xl font-bold text-foreground mb-8">
            {CATEGORIES.find((c) => c.id === selectedCategory)?.label}
          </h3>

          {filteredProducts.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground">Nenhum produto disponível nesta categoria.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((product) => (
                <Card
                  key={product.id}
                  className="product-card overflow-hidden flex flex-col cursor-pointer hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                  onClick={() => handleProductClick(product)}
                >
                  {/* Product Image */}
                  <div className="relative h-48 bg-secondary/20 overflow-hidden">
                    {product.image ? (
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-4xl bg-gradient-to-br from-primary/10 to-secondary/10">
                        🍔
                      </div>
                    )}

                    {/* Availability Badge */}
                    {product.available ? (
                      <div className="absolute top-3 right-3 bg-green-500 text-white px-3 py-1 rounded-full text-sm font-semibold shadow-md">
                        Disponível
                      </div>
                    ) : (
                      <div className="absolute top-3 right-3 bg-destructive text-white px-3 py-1 rounded-full text-sm font-semibold shadow-md">
                        Indisponível
                      </div>
                    )}
                  </div>

                  {/* Product Info */}
                  <div className="flex-1 p-4 flex flex-col">
                    <h4 className="text-lg font-bold text-foreground mb-1">
                      {product.name}
                    </h4>
                    <p className="text-sm text-muted-foreground mb-4 flex-1 line-clamp-2">
                      {product.description}
                    </p>

                    {/* Price and Button */}
                    <div className="flex items-center justify-between pt-4 border-t border-border">
                      <span className="text-2xl font-bold text-primary">
                        R$ {product.price.toFixed(2)}
                      </span>
                      <Button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleProductClick(product);
                        }}
                        disabled={!product.available}
                        className="btn-primary"
                      >
                        Ver
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Product Modal */}
      <ProductModal
        product={selectedProduct}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAddToCart={handleAddToCart}
      />

      {/* Cart Notification */}
      <CartNotification
        show={showNotification}
        productName={notificationProduct}
        onClose={() => setShowNotification(false)}
      />

      {/* Footer */}
      <footer className="bg-foreground text-background py-8 mt-12 border-t border-border">
        <div className="container text-center">
          <p className="mb-2">© 2026 Lanchão Massa - Todos os direitos reservados</p>
          <p className="text-sm opacity-80">
            Desenvolvido com ❤️ para sua satisfação
          </p>
        </div>
      </footer>
    </div>
  );
}
