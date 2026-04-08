import { initializeApp } from 'firebase/app';
import { getFirestore, collection, addDoc, query, getDocs, deleteDoc, doc } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyDt0wXutZGnuNdmOR8eZUM5r-iHX-DHAzA",
  authDomain: "lanchao-98527.firebaseapp.com",
  projectId: "lanchao-98527",
  storageBucket: "lanchao-98527.firebasestorage.app",
  messagingSenderId: "320966596540",
  appId: "1:320966596540:web:d91270ab980ab257e1fdb9"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// Imagens diferentes e de qualidade para cada categoria
const images = {
  combos: [
    "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&h=400&fit=crop",
    "https://images.unsplash.com/photo-1550547660-d9450f859450?w=500",
    "https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?w=500&h=400&fit=crop",
    "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&h=400&fit=crop",
    "https://images.unsplash.com/photo-1550547660-d9450f859450?w=500",
    "https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?w=500&h=400&fit=crop",
    "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&h=400&fit=crop",
  ],
  "hamburguer-tradicional": [
    "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&h=400&fit=crop",
    "https://images.unsplash.com/photo-1550547660-d9450f859450?w=500",
    "https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?w=500&h=400&fit=crop",
    "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&h=400&fit=crop",
  ],
  "hamburguer-especial": [
    "https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?w=500&h=400&fit=crop",
    "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&h=400&fit=crop",
    "https://images.unsplash.com/photo-1550547660-d9450f859450?w=500",
    "https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?w=500&h=400&fit=crop",
  ],
  pastel: [
    "https://images.unsplash.com/photo-1600788148184-403f7691d8a1?w=500",
    "https://images.unsplash.com/photo-1600788148184-403f7691d8a1?w=500",
    "https://images.unsplash.com/photo-1600788148184-403f7691d8a1?w=500",
    "https://images.unsplash.com/photo-1600788148184-403f7691d8a1?w=500",
    "https://images.unsplash.com/photo-1600788148184-403f7691d8a1?w=500",
    "https://images.unsplash.com/photo-1600788148184-403f7691d8a1?w=500",
    "https://images.unsplash.com/photo-1600788148184-403f7691d8a1?w=500",
  ],
  panqueca: [
    "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=500&h=400&fit=crop",
    "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=500&h=400&fit=crop",
  ],
  espaguete: [
    "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=500&h=400&fit=crop",
    "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=500&h=400&fit=crop",
  ],
  baguete: [
    "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&h=400&fit=crop",
    "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&h=400&fit=crop",
  ],
  "hot-dog": [
    "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&h=400&fit=crop",
    "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&h=400&fit=crop",
  ],
  bebidas: [
    "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=500&h=400&fit=crop",
    "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=500&h=400&fit=crop",
    "https://images.unsplash.com/photo-1554866585-acbb2f46b34c?w=500",
    "https://images.unsplash.com/photo-1554866585-acbb2f46b34c?w=500",
    "https://images.unsplash.com/photo-1585238341710-4b4e6ceaf302?w=500",
    "https://images.unsplash.com/photo-1585238341710-4b4e6ceaf302?w=500",
  ],
  "batata-frita": [
    "https://images.unsplash.com/photo-1599599810694-b5ac4dd33e2d?w=500",
    "https://images.unsplash.com/photo-1599599810694-b5ac4dd33e2d?w=500",
    "https://images.unsplash.com/photo-1599599810694-b5ac4dd33e2d?w=500",
  ],
};

const products = [
  // COMBOS
  { name: "Combo #1 – Especial", description: "1 hambúrguer especial, 1 batata frita, 1 refrigerante lata, 1 maionese temperada", price: 30.00, category: "combos", imageIndex: 0 },
  { name: "Combo #2 – Baguete Frango", description: "1 baguete 30cm, 1 refrigerante lata, 1 batata frita, 1 maionese temperada", price: 30.00, category: "combos", imageIndex: 1 },
  { name: "Combo #3 – Baguete Calabresa", description: "1 baguete 30cm, 1 refrigerante lata, 1 batata frita, 1 maionese temperada", price: 30.00, category: "combos", imageIndex: 2 },
  { name: "Combo #4 – Especial X-Tudo", description: "1 X-Tudo especial, 1 refrigerante lata, 1 batata frita, 1 maionese temperada", price: 35.00, category: "combos", imageIndex: 3 },
  { name: "Combo #5 – Tradicional X-Tudo", description: "1 X-Tudo tradicional, 1 refrigerante lata, 1 batata frita, 1 maionese temperada", price: 27.00, category: "combos", imageIndex: 4 },
  { name: "Combo #6 – Gigantão 1KG", description: "1 lanche gigantão 1kg, 1 refrigerante 1 litro, 1 batata frita, 2 maioneses temperadas", price: 45.00, category: "combos", imageIndex: 5 },
  { name: "Super Combo Artesanal", description: "Hambúrguer artesanal (pão brioche, 180g carne, queijo cheddar, queijo prato, bacon, alface e molho da casa), Batata frita, Refrigerante 350ml", price: 29.99, category: "combos", imageIndex: 6 },

  // HAMBÚRGUER TRADICIONAL
  { name: "Hambúrguer Tradicional", description: "Pão de gergelim, carne, ovo, presunto, mussarela, salsicha, alface, tomate e molho especial", price: 12.00, category: "hamburguer-tradicional", imageIndex: 0 },
  { name: "Hambúrguer Calabresa", description: "Pão de gergelim, carne, ovo, presunto, mussarela, salsicha, calabresa, alface, tomate e molho especial", price: 15.00, category: "hamburguer-tradicional", imageIndex: 1 },
  { name: "Hambúrguer Frango", description: "Pão de gergelim, carne, frango, ovo, presunto, mussarela, salsicha, alface, tomate e molho especial", price: 15.00, category: "hamburguer-tradicional", imageIndex: 2 },
  { name: "Hambúrguer X-Tudo", description: "Pão de gergelim, 2 carnes, calabresa, frango, ovo, presunto, mussarela, salsicha, alface, tomate e molho especial", price: 17.00, category: "hamburguer-tradicional", imageIndex: 3 },

  // HAMBÚRGUER ESPECIAL
  { name: "Hambúrguer Especial", description: "Pão gigante, 2 carnes, 2 ovos, presunto, mussarela, salsicha, alface, tomate e molho especial", price: 20.00, category: "hamburguer-especial", imageIndex: 0 },
  { name: "Hambúrguer Especial Calabresa", description: "Pão gigante, 2 carnes, 2 ovos, calabresa, presunto, mussarela, salsicha, alface, tomate e molho especial", price: 25.00, category: "hamburguer-especial", imageIndex: 1 },
  { name: "Hambúrguer Especial Frango", description: "Pão gigante, 2 carnes, 2 ovos, frango, presunto, mussarela, salsicha, alface, tomate e molho especial", price: 25.00, category: "hamburguer-especial", imageIndex: 2 },
  { name: "Hambúrguer Especial X-Tudo", description: "Pão gigante, 2 carnes, 2 ovos, calabresa, frango, presunto, mussarela, salsicha, alface, tomate e molho especial", price: 30.00, category: "hamburguer-especial", imageIndex: 3 },

  // PASTEL
  { name: "Pastel Misto", description: "Queijo, presunto e salsicha", price: 8.00, category: "pastel", imageIndex: 0 },
  { name: "Pastel Pizza", description: "Queijo, presunto, salsicha, tomate e orégano", price: 10.00, category: "pastel", imageIndex: 1 },
  { name: "Pastel Frango", description: "Frango desfiado e queijo", price: 10.00, category: "pastel", imageIndex: 2 },
  { name: "Pastel Calabresa", description: "Calabresa e queijo", price: 10.00, category: "pastel", imageIndex: 3 },
  { name: "Pastel Carne", description: "Carne moída, queijo e azeitona", price: 10.00, category: "pastel", imageIndex: 4 },
  { name: "Pastel X-Tudo", description: "Frango desfiado, queijo, salsicha, calabresa e presunto", price: 13.00, category: "pastel", imageIndex: 5 },
  { name: "Pastel Queijo", description: "Queijo coalho, mussarela e orégano", price: 12.00, category: "pastel", imageIndex: 6 },

  // PANQUECA
  { name: "Panqueca Frango", description: "Molho vermelho, frango e queijo", price: 17.00, category: "panqueca", imageIndex: 0 },
  { name: "Panqueca Carne", description: "Molho vermelho, carne moída e queijo", price: 16.00, category: "panqueca", imageIndex: 1 },

  // ESPAGUETE
  { name: "Espaguete Frango", description: "Molho vermelho, frango, queijo e presunto", price: 18.00, category: "espaguete", imageIndex: 0 },
  { name: "Espaguete Carne", description: "Molho vermelho, carne moída, queijo e presunto", price: 17.00, category: "espaguete", imageIndex: 1 },

  // BAGUETE
  { name: "Baguete Frango", description: "Pão francês 30cm, creme de frango desfiado, presunto, mussarela, alface, tomate e molho especial", price: 22.00, category: "baguete", imageIndex: 0 },
  { name: "Baguete Calabresa", description: "Pão francês 30cm, calabresa, presunto, mussarela, alface, tomate e molho especial", price: 22.00, category: "baguete", imageIndex: 1 },

  // HOT DOG 25CM
  { name: "Hot Dog Carne", description: "Pão 25cm, carne moída, 2 salsichas, mussarela, vinagrete, ovo de codorna, batata palha e molho especial", price: 20.00, category: "hot-dog", imageIndex: 0 },
  { name: "Hot Dog Frango", description: "Pão 25cm, frango, 2 salsichas, mussarela, vinagrete, batata palha e molho especial", price: 20.00, category: "hot-dog", imageIndex: 1 },

  // BEBIDAS
  { name: "Suco Natural 500ml (sem leite)", description: "Sabores: cajá, caju, maracujá, graviola, morango, uva", price: 6.00, category: "bebidas", imageIndex: 0 },
  { name: "Suco Natural 500ml (com leite)", description: "Sabores: cajá, caju, maracujá, graviola, morango, uva", price: 8.00, category: "bebidas", imageIndex: 1 },
  { name: "Refrigerante Lata", description: "Refrigerante 350ml", price: 5.00, category: "bebidas", imageIndex: 2 },
  { name: "Refrigerante 1 Litro", description: "Refrigerante 1 litro", price: 8.00, category: "bebidas", imageIndex: 3 },
  { name: "Água sem Gás", description: "Água mineral 500ml", price: 3.00, category: "bebidas", imageIndex: 4 },
  { name: "Água com Gás", description: "Água com gás 500ml", price: 4.00, category: "bebidas", imageIndex: 5 },

  // BATATA FRITA
  { name: "Batata Frita Pequena", description: "Porção pequena de batata frita crocante", price: 10.00, category: "batata-frita", imageIndex: 0 },
  { name: "Batata Frita Média", description: "Porção média de batata frita crocante", price: 15.00, category: "batata-frita", imageIndex: 1 },
  { name: "Batata Frita Grande", description: "Porção grande de batata frita crocante", price: 20.00, category: "batata-frita", imageIndex: 2 },
];

async function populateCardapio() {
  try {
    console.log('Limpando produtos existentes...');
    
    const q = query(collection(db, 'products'));
    const snapshot = await getDocs(q);
    
    for (const docSnapshot of snapshot.docs) {
      await deleteDoc(doc(db, 'products', docSnapshot.id));
    }
    
    console.log('Produtos removidos.');
    console.log(`Adicionando ${products.length} produtos...\n`);
    
    for (const product of products) {
      const categoryImages = images[product.category] || images.combos;
      const image = categoryImages[product.imageIndex % categoryImages.length];
      
      const docRef = await addDoc(collection(db, 'products'), {
        name: product.name,
        description: product.description,
        price: product.price,
        category: product.category,
        image: image,
        available: true,
        createdAt: new Date(),
        updatedAt: new Date()
      });
      console.log(`✓ ${product.name} - R$ ${product.price.toFixed(2)}`);
    }
    
    console.log(`\n✅ Cardápio populado com sucesso! Total: ${products.length} produtos`);
    process.exit(0);
  } catch (error) {
    console.error('❌ Erro ao popular cardápio:', error);
    process.exit(1);
  }
}

populateCardapio();
