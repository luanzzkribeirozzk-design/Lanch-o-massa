import { useState } from 'react';
import { useCart } from '@/hooks/useCart';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Link } from 'wouter';
import { ArrowLeft, Loader2 } from 'lucide-react';
import { toast } from 'sonner';

/**
 * Checkout Page - Modern Casual Food Design
 * Collects customer data and sends order via WhatsApp
 */

export default function Checkout() {
  const { items, total, clearCart } = useCart();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    street: '',
    number: '',
    neighborhood: '',
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const validateForm = () => {
    if (!formData.name.trim()) {
      toast.error('Por favor, digite seu nome');
      return false;
    }
    if (!formData.street.trim()) {
      toast.error('Por favor, digite o nome da rua');
      return false;
    }
    if (!formData.number.trim()) {
      toast.error('Por favor, digite o número da casa');
      return false;
    }
    if (!formData.neighborhood.trim()) {
      toast.error('Por favor, digite o bairro');
      return false;
    }
    return true;
  };

  const handleSubmitOrder = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;
    if (items.length === 0) {
      toast.error('Seu carrinho está vazio');
      return;
    }

    setLoading(true);

    try {
      // Build order message
      const orderItems = items
        .map((item) => `• ${item.name} (x${item.quantity}) - R$ ${(item.price * item.quantity).toFixed(2)}`)
        .join('\n');

      const message = `
*NOVO PEDIDO - LANCHÃO MASSA*

*Cliente:* ${formData.name}
*Endereço:* ${formData.street}, ${formData.number}
*Bairro:* ${formData.neighborhood}

*Itens do Pedido:*
${orderItems}

*Total:* R$ ${total.toFixed(2)}

Confirme o pedido e o tempo de entrega.
      `.trim();

      // Encode message for WhatsApp
      const encodedMessage = encodeURIComponent(message);
      const whatsappUrl = `https://wa.me/5583981053745?text=${encodedMessage}`;

      // Open WhatsApp
      window.open(whatsappUrl, '_blank');

      // Clear cart and show success
      clearCart();
      toast.success('Pedido enviado! Você será redirecionado para o WhatsApp.');

      // Reset form
      setFormData({
        name: '',
        street: '',
        number: '',
        neighborhood: '',
      });

      // Redirect to menu after 2 seconds
      setTimeout(() => {
        window.location.href = '/';
      }, 2000);
    } catch (error) {
      console.error('Error submitting order:', error);
      toast.error('Erro ao enviar pedido. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-background">
        <div className="container py-12">
          <Link href="/">
            <Button variant="outline" className="gap-2 mb-8">
              <ArrowLeft className="w-4 h-4" />
              Voltar ao Cardápio
            </Button>
          </Link>

          <div className="flex flex-col items-center justify-center py-16">
            <div className="text-6xl mb-4">🛒</div>
            <h2 className="text-2xl font-bold text-foreground mb-2">Carrinho Vazio</h2>
            <p className="text-muted-foreground mb-8">
              Adicione alguns lanches deliciosos ao seu carrinho!
            </p>
            <Link href="/">
              <Button className="btn-primary">
                Ver Cardápio
              </Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container py-8">
        {/* Header */}
        <Link href="/">
          <Button variant="outline" className="gap-2 mb-8">
            <ArrowLeft className="w-4 h-4" />
            Voltar ao Cardápio
          </Button>
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form Section */}
          <div className="lg:col-span-2">
            <Card className="p-6">
              <h2 className="text-2xl font-bold text-foreground mb-6">
                Dados de Entrega
              </h2>

              <form onSubmit={handleSubmitOrder} className="space-y-6">
                {/* Name */}
                <div>
                  <Label htmlFor="name" className="text-foreground font-semibold">
                    Nome Completo
                  </Label>
                  <Input
                    id="name"
                    name="name"
                    type="text"
                    placeholder="Seu nome"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="mt-2"
                    required
                  />
                </div>

                {/* Street */}
                <div>
                  <Label htmlFor="street" className="text-foreground font-semibold">
                    Rua
                  </Label>
                  <Input
                    id="street"
                    name="street"
                    type="text"
                    placeholder="Nome da rua"
                    value={formData.street}
                    onChange={handleInputChange}
                    className="mt-2"
                    required
                  />
                </div>

                {/* Number and Neighborhood */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="number" className="text-foreground font-semibold">
                      Número da Casa
                    </Label>
                    <Input
                      id="number"
                      name="number"
                      type="text"
                      placeholder="Número"
                      value={formData.number}
                      onChange={handleInputChange}
                      className="mt-2"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="neighborhood" className="text-foreground font-semibold">
                      Bairro
                    </Label>
                    <Input
                      id="neighborhood"
                      name="neighborhood"
                      type="text"
                      placeholder="Bairro"
                      value={formData.neighborhood}
                      onChange={handleInputChange}
                      className="mt-2"
                      required
                    />
                  </div>
                </div>

                {/* Submit Button */}
                <Button
                  type="submit"
                  disabled={loading}
                  className="w-full btn-primary py-6 text-lg font-semibold mt-8"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin mr-2" />
                      Processando...
                    </>
                  ) : (
                    'Finalizar Pedido via WhatsApp'
                  )}
                </Button>
              </form>
            </Card>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <Card className="p-6 sticky top-24">
              <h3 className="text-xl font-bold text-foreground mb-4">
                Resumo do Pedido
              </h3>

              <div className="space-y-3 mb-6 pb-6 border-b border-border max-h-64 overflow-y-auto">
                {items.map((item) => (
                  <div key={item.productId} className="flex justify-between text-sm">
                    <span className="text-foreground">
                      {item.name} x{item.quantity}
                    </span>
                    <span className="font-semibold text-foreground">
                      R$ {(item.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-sm text-muted-foreground">
                  <span>Subtotal:</span>
                  <span>R$ {total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm text-muted-foreground">
                  <span>Taxa de entrega:</span>
                  <span>A confirmar</span>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-border flex justify-between items-center">
                <span className="text-lg font-bold text-foreground">Total:</span>
                <span className="text-2xl font-bold text-primary">
                  R$ {total.toFixed(2)}
                </span>
              </div>

              <p className="text-xs text-muted-foreground mt-4 text-center">
                O valor final será confirmado via WhatsApp
              </p>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
