import { initializeApp } from 'firebase/app';
import { getAuth, createUserWithEmailAndPassword } from 'firebase/auth';

const firebaseConfig = {
  apiKey: "AIzaSyDt0wXutZGnuNdmOR8eZUM5r-iHX-DHAzA",
  authDomain: "lanchao-98527.firebaseapp.com",
  projectId: "lanchao-98527",
  storageBucket: "lanchao-98527.firebasestorage.app",
  messagingSenderId: "320966596540",
  appId: "1:320966596540:web:d91270ab980ab257e1fdb9"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

async function createAdmin() {
  try {
    console.log('Criando usuário admin de teste...');
    
    const userCredential = await createUserWithEmailAndPassword(
      auth,
      'admin@lanchao.com',
      'Admin@123456'
    );
    
    console.log('✅ Usuário admin criado com sucesso!');
    console.log('\nCredenciais de acesso:');
    console.log('Email: admin@lanchao.com');
    console.log('Senha: Admin@123456');
    console.log('\nAcesse: /admin/login');
    console.log('UID:', userCredential.user.uid);
    
    process.exit(0);
  } catch (error) {
    if (error.code === 'auth/email-already-in-use') {
      console.log('✅ Usuário admin já existe!');
      console.log('\nCredenciais de acesso:');
      console.log('Email: admin@lanchao.com');
      console.log('Senha: Admin@123456');
    } else {
      console.error('❌ Erro ao criar usuário admin:', error.message);
    }
    process.exit(0);
  }
}

createAdmin();
