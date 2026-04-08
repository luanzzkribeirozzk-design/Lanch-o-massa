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

const products = [
  {
    name: "X-Burguer",
    description: "Pão, carne, queijo e molho especial",
    price: 18.00,
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop",
    available: true
  },
  {
    name: "X-Salada",
    description: "Pão, carne, queijo, alface, tomate e molho",
    price: 22.00,
    image: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=400&h=300&fit=crop",
    available: true
  },
  {
    name: "X-Bacon",
    description: "Pão, carne, queijo, bacon crocante e molho especial",
    price: 26.00,
    image: "https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=400&h=300&fit=crop",
    available: true
  },
  {
    name: "Lanchão Massa Especial",
    description: "Nosso hambúrguer premium com dupla carne, queijo derretido, bacon, alface, tomate e molho da casa",
    price: 35.00,
    image: "https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?w=400&h=300&fit=crop",
    available: true
  }
];

async function initializeProducts() {
  try {
    console.log('Iniciando limpeza de produtos existentes...');
    
    // Delete existing products
    const q = query(collection(db, 'products'));
    const snapshot = await getDocs(q);
    
    for (const docSnapshot of snapshot.docs) {
      await deleteDoc(doc(db, 'products', docSnapshot.id));
    }
    
    console.log('Produtos existentes removidos.');
    console.log('Adicionando novos produtos...');
    
    // Add new products
    for (const product of products) {
      const docRef = await addDoc(collection(db, 'products'), {
        ...product,
        createdAt: new Date(),
        updatedAt: new Date()
      });
      console.log(`✓ Produto adicionado: ${product.name} (ID: ${docRef.id})`);
    }
    
    console.log('\n✅ Inicialização concluída com sucesso!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Erro ao inicializar produtos:', error);
    process.exit(1);
  }
}

initializeProducts();
