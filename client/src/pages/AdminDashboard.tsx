import { useEffect, useState } from 'react';
import { auth, db } from '@/lib/firebase';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { collection, onSnapshot, query, updateDoc, doc } from 'firebase/firestore';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { LogOut, Loader2, AlertCircle } from 'lucide-react';
import { toast } from 'sonner';
import { Product, ProductCategory } from '@/lib/types';

/**
 * Admin Dashboard - Modern Casual Food Design
 * Manage products: prices, images, and availability
 */

export default function AdminDashboard() {
  const [user, setUser] = useState<any>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editData, setEditData] = useState<Partial<Product>>({});

  // Check authentication
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (!currentUser) {
        window.location.href = '/admin/login';
      } else {
        setUser(currentUser);
      }
    });

    return () => unsubscribe();
  }, []);

  // Load products
  useEffect(() => {
    if (!user) return;

    const q = query(collection(db, 'products'));
    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const productsData: Product[] = [];
        snapshot.forEach((doc) => {
          const data = doc.data();
          productsData.push({
            id: doc.id,
            name: data.name,
            description: data.description,
            price: data.price,
            image: data.image,
            available: data.available,
            category: data.category || 'combos',
            createdAt: data.createdAt?.toDate() || new Date(),
            updatedAt: data.updatedAt?.toDate() || new Date(),
          });
        });
        setProducts(productsData);
        setLoading(false);
      },
      (error) => {
        console.error('Erro ao carregar produtos:', error);
        toast.error('Erro ao carregar produtos');
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, [user]);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      localStorage.removeItem('lanchao_admin_token');
      localStorage.removeItem('lanchao_admin_email');
      window.location.href = '/admin/login';
    } catch (error) {
      toast.error('Erro ao fazer logout');
    }
  };

  const handleEditStart = (product: Product) => {
    setEditingId(product.id);
    setEditData({
      name: product.name,
      description: product.description,
      price: product.price,
      image: product.image,
      available: product.available,
    });
  };

  const handleEditCancel = () => {
    setEditingId(null);
    setEditData({});
  };

  const handleEditSave = async (productId: string) => {
    try {
      const productRef = doc(db, 'products', productId);
      await updateDoc(productRef, {
        ...editData,
        updatedAt: new Date(),
      });
      toast.success('Produto atualizado com sucesso!');
      setEditingId(null);
      setEditData({});
    } catch (error) {
      toast.error('Erro ao atualizar produto');
      console.error(error);
    }
  };

  const handleToggleAvailability = async (productId: string, currentAvailability: boolean) => {
    try {
      const productRef = doc(db, 'products', productId);
      await updateDoc(productRef, {
        available: !currentAvailability,
        updatedAt: new Date(),
      });
      toast.success(
        !currentAvailability ? 'Produto ativado' : 'Produto desativado'
      );
    } catch (error) {
      toast.error('Erro ao atualizar disponibilidade');
      console.error(error);
    }
  };

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="w-12 h-12 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-border sticky top-0 z-40">
        <div className="container flex items-center justify-between py-4">
          <div className="flex items-center gap-3">
            <div className="text-3xl">👨‍🍳</div>
            <div>
              <h1 className="text-2xl font-bold text-primary">Lanchão Admin</h1>
              <p className="text-sm text-muted-foreground">Painel de Controle</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-sm text-muted-foreground">Logado como</p>
              <p className="font-semibold text-foreground">{user.email}</p>
            </div>
            <Button
              onClick={handleLogout}
              variant="outline"
              className="gap-2"
            >
              <LogOut className="w-4 h-4" />
              Sair
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="container py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-foreground mb-2">
            Gerenciar Produtos
          </h2>
          <p className="text-muted-foreground">
            Edite preços, fotos e disponibilidade dos hambúrgueres
          </p>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
          </div>
        ) : products.length === 0 ? (
          <div className="text-center py-12">
            <AlertCircle className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground">Nenhum produto cadastrado</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => (
              <Card key={product.id} className="p-6 flex flex-col">
                {/* Product Image */}
                <div className="mb-4 h-40 bg-secondary/20 rounded-lg flex items-center justify-center overflow-hidden">
                  {editingId === product.id && editData.image ? (
                    <img
                      src={editData.image}
                      alt={editData.name || product.name}
                      className="w-full h-full object-cover"
                    />
                  ) : product.image ? (
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="text-4xl">🍔</div>
                  )}
                </div>

                {editingId === product.id ? (
                  // Edit Mode
                  <div className="space-y-4 flex-1">
                    {/* Name */}
                    <div>
                      <Label className="text-sm font-semibold">Nome</Label>
                      <Input
                        value={editData.name || ''}
                        onChange={(e) =>
                          setEditData({ ...editData, name: e.target.value })
                        }
                        className="mt-1"
                      />
                    </div>

                    {/* Description */}
                    <div>
                      <Label className="text-sm font-semibold">Descrição</Label>
                      <Input
                        value={editData.description || ''}
                        onChange={(e) =>
                          setEditData({ ...editData, description: e.target.value })
                        }
                        className="mt-1"
                      />
                    </div>

                    {/* Price */}
                    <div>
                      <Label className="text-sm font-semibold">Preço (R$)</Label>
                      <Input
                        type="number"
                        step="0.01"
                        value={editData.price || 0}
                        onChange={(e) =>
                          setEditData({ ...editData, price: parseFloat(e.target.value) })
                        }
                        className="mt-1"
                      />
                    </div>

                    {/* Image URL */}
                    <div>
                      <Label className="text-sm font-semibold">URL da Foto</Label>
                      <Input
                        value={editData.image || ''}
                        onChange={(e) =>
                          setEditData({ ...editData, image: e.target.value })
                        }
                        placeholder="https://..."
                        className="mt-1 text-xs"
                      />
                    </div>

                    {/* Buttons */}
                    <div className="flex gap-2 pt-4">
                      <Button
                        onClick={() => handleEditSave(product.id)}
                        className="flex-1 btn-primary"
                      >
                        Salvar
                      </Button>
                      <Button
                        onClick={handleEditCancel}
                        variant="outline"
                        className="flex-1"
                      >
                        Cancelar
                      </Button>
                    </div>
                  </div>
                ) : (
                  // View Mode
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-foreground mb-1">
                      {product.name}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-3">
                      {product.description}
                    </p>

                    {/* Availability Toggle */}
                    <div className="flex items-center justify-between mb-4 p-3 bg-secondary/10 rounded-lg">
                      <div>
                        <p className="text-sm font-semibold text-foreground">
                          Disponibilidade
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {product.available ? 'Ativo' : 'Inativo'}
                        </p>
                      </div>
                      <Switch
                        checked={product.available}
                        onCheckedChange={() =>
                          handleToggleAvailability(product.id, product.available)
                        }
                      />
                    </div>

                    {/* Price */}
                    <div className="mb-4 p-3 bg-primary/10 rounded-lg">
                      <p className="text-xs text-muted-foreground">Preço</p>
                      <p className="text-2xl font-bold text-primary">
                        R$ {product.price.toFixed(2)}
                      </p>
                    </div>

                    {/* Edit Button */}
                    <Button
                      onClick={() => handleEditStart(product)}
                      className="w-full btn-primary"
                    >
                      Editar
                    </Button>
                  </div>
                )}
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
