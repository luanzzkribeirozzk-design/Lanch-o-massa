# Lanchão Massa - Painel Admin

Painel administrativo para gerenciar o cardápio do Lanchão Massa. Edite preços, fotos e disponibilidade dos produtos **sem precisar de código**.

## 🎯 Funcionalidades

- ✅ Login com Firebase Auth
- ✅ Editar nome do produto
- ✅ Editar descrição
- ✅ Editar preço
- ✅ Editar foto (URL)
- ✅ Ativar/desativar produtos
- ✅ Sincronização em tempo real com site cliente

## 🚀 Como Rodar Localmente

### Pré-requisitos

- Node.js 18+
- pnpm (ou npm)

### Instalação

```bash
# Instalar dependências
pnpm install

# Rodar em desenvolvimento
pnpm dev

# Build para produção
pnpm build

# Preview do build
pnpm preview
```

## 🔧 Configuração Firebase

Atualize as credenciais em `client/src/lib/firebase.ts`:

```typescript
const firebaseConfig = {
  apiKey: "SEU_API_KEY",
  authDomain: "seu-projeto.firebaseapp.com",
  projectId: "seu-projeto",
  storageBucket: "seu-projeto.firebasestorage.app",
  messagingSenderId: "seu-messaging-sender-id",
  appId: "seu-app-id"
};
```

## 👨‍💼 Criar Usuário Admin

1. Acesse Firebase Console: https://console.firebase.google.com
2. Vá para "Autenticação"
3. Clique em "Adicionar usuário"
4. Digite email e senha
5. Clique em "Adicionar usuário"

Agora você pode fazer login no painel!

## 📦 Deploy

### Netlify (Recomendado)

Veja `DEPLOY_NETLIFY.md` para instruções completas.

### Vercel

```bash
npm i -g vercel
vercel
```

### Seu próprio servidor

```bash
pnpm build
# Copiar pasta dist/ para seu servidor
```

## 📁 Estrutura do Projeto

```
client/
  src/
    pages/
      AdminLogin.tsx      # Página de login
      AdminDashboard.tsx  # Painel de controle
    components/           # Componentes reutilizáveis
    contexts/             # React contexts
    lib/
      firebase.ts         # Configuração Firebase
      types.ts            # Tipos TypeScript

server/                   # Servidor Express
shared/                   # Tipos compartilhados
scripts/                  # Scripts úteis
```

## 🎨 Design

- **Tipografia**: Poppins + Inter
- **Cores**: Laranja vibrante (#FF6B35) + Creme (#FFF8F0)
- **Framework**: React 19 + TailwindCSS 4
- **UI Components**: shadcn/ui

## 📖 Como Usar

1. Faça login com suas credenciais
2. Você verá todos os produtos em cards
3. Clique em "Editar" em qualquer produto
4. Modifique os campos que desejar
5. Clique em "Salvar"

As mudanças aparecem **imediatamente** no site cliente!

## 📞 Contato

- **Endereço**: Rua Janduí Alves Porto, 47 - Massaranduba, PB
- **WhatsApp**: (83) 98105-3745

## 📚 Documentação

- [Firebase Docs](https://firebase.google.com/docs)
- [React Docs](https://react.dev)
- [TailwindCSS Docs](https://tailwindcss.com)
- [Netlify Docs](https://docs.netlify.com)

## 📄 Licença

MIT

---

**© 2026 Lanchão Massa - Cardápio Online**
