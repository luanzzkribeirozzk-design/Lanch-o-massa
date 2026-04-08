import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { X, Plus, Minus } from 'lucide-react';
import { Product } from '@/lib/types';

interface ProductModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
  onAddToCart: (quantity: number) => void;
}

export default function ProductModal({
  product,
  isOpen,
  onClose,
  onAddToCart,
}: ProductModalProps) {
  const [quantity, setQuantity] = useState(1);

  if (!product) return null;

  const handleAddToCart = () => {
    onAddToCart(quantity);
    setQuantity(1);
    onClose();
  };

  const handleQuantityChange = (value: string) => {
    const num = parseInt(value) || 1;
    if (num > 0) setQuantity(num);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-foreground">
            {product.name}
          </DialogTitle>
          <button
            onClick={onClose}
            className="absolute right-4 top-4 text-muted-foreground hover:text-foreground"
          >
            <X className="w-5 h-5" />
          </button>
        </DialogHeader>

        <div className="space-y-6">
          {/* Product Image */}
          <div className="w-full h-64 bg-secondary/20 rounded-lg overflow-hidden flex items-center justify-center">
            {product.image ? (
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="text-6xl">🍔</div>
            )}
          </div>

          {/* Product Info */}
          <div className="space-y-4">
            {/* Description */}
            <div>
              <h3 className="text-sm font-semibold text-muted-foreground mb-2">
                Descrição
              </h3>
              <p className="text-base text-foreground leading-relaxed">
                {product.description}
              </p>
            </div>

            {/* Category */}
            <div>
              <h3 className="text-sm font-semibold text-muted-foreground mb-2">
                Categoria
              </h3>
              <p className="text-base text-foreground capitalize">
                {product.category.replace('-', ' ')}
              </p>
            </div>

            {/* Price */}
            <div className="bg-primary/10 p-4 rounded-lg">
              <p className="text-sm text-muted-foreground mb-1">Preço</p>
              <p className="text-3xl font-bold text-primary">
                R$ {product.price.toFixed(2)}
              </p>
            </div>

            {/* Availability */}
            <div>
              <p className="text-sm font-semibold">
                {product.available ? (
                  <span className="text-green-600">✓ Disponível</span>
                ) : (
                  <span className="text-destructive">✗ Indisponível</span>
                )}
              </p>
            </div>
          </div>

          {/* Quantity and Add to Cart */}
          {product.available && (
            <div className="space-y-4 border-t border-border pt-6">
              <div>
                <Label htmlFor="quantity" className="text-foreground font-semibold">
                  Quantidade
                </Label>
                <div className="flex items-center gap-2 mt-2">
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="h-10 w-10"
                  >
                    <Minus className="w-4 h-4" />
                  </Button>
                  <Input
                    id="quantity"
                    type="number"
                    min="1"
                    value={quantity}
                    onChange={(e) => handleQuantityChange(e.target.value)}
                    className="text-center w-20"
                  />
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => setQuantity(quantity + 1)}
                    className="h-10 w-10"
                  >
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              {/* Total Price */}
              <div className="bg-secondary/10 p-4 rounded-lg">
                <p className="text-sm text-muted-foreground mb-1">Total</p>
                <p className="text-2xl font-bold text-primary">
                  R$ {(product.price * quantity).toFixed(2)}
                </p>
              </div>

              {/* Add to Cart Button */}
              <Button
                onClick={handleAddToCart}
                className="w-full btn-primary py-6 text-lg font-semibold"
              >
                Adicionar ao Carrinho
              </Button>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
