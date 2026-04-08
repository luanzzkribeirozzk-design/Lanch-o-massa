import { useEffect, useState } from 'react';
import { ShoppingCart, ArrowRight, X } from 'lucide-react';

interface CartNotificationProps {
  show: boolean;
  productName: string;
  onClose: () => void;
}

export default function CartNotification({
  show,
  productName,
  onClose,
}: CartNotificationProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (show) {
      setIsVisible(true);
      const timer = setTimeout(() => {
        setIsVisible(false);
        onClose();
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [show, onClose]);

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 animate-in slide-in-from-bottom-4 duration-300">
      <div className="bg-green-500 text-white rounded-lg shadow-2xl p-4 max-w-sm">
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex items-start gap-3">
            <div className="mt-1">
              <ShoppingCart className="w-5 h-5 flex-shrink-0" />
            </div>
            <div>
              <p className="font-semibold text-sm">Adicionado ao carrinho!</p>
              <p className="text-xs opacity-90">{productName}</p>
            </div>
          </div>
          <button
            onClick={() => {
              setIsVisible(false);
              onClose();
            }}
            className="text-white hover:opacity-80 transition-opacity flex-shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Arrow pointing to cart */}
        <div className="flex items-center gap-2 text-xs font-semibold">
          <span>Clique no carrinho para finalizar</span>
          <ArrowRight className="w-4 h-4 animate-pulse" />
        </div>
      </div>
    </div>
  );
}
