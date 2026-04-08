# Deploy no Netlify - Painel Admin

## 📋 Pré-requisitos

1. Conta no GitHub (com o repositório)
2. Conta no Netlify (https://netlify.com)
3. Credenciais do Firebase atualizadas em `client/src/lib/firebase.ts`

## 🚀 Passo 1: Preparar o Repositório

### 1.1 Fazer upload para GitHub

```bash
# Se ainda não tem repositório
git init
git add .
git commit -m "Initial commit - Admin Panel"
git branch -M main
git remote add origin https://github.com/seu-usuario/seu-repositorio.git
git push -u origin main
```

### 1.2 Ou atualizar repositório existente

```bash
git add .
git commit -m "Admin panel setup"
git push origin main
```

## 🚀 Passo 2: Conectar ao Netlify

### 2.1 Acessar Netlify

1. Vá para https://netlify.com
2. Clique em "Sign up" (ou faça login se já tem conta)
3. Escolha "GitHub" para autenticação

### 2.2 Autorizar Netlify no GitHub

1. Clique em "Authorize netlify"
2. Confirme no GitHub

### 2.3 Criar novo site

1. Clique em "New site from Git"
2. Selecione "GitHub"
3. Procure pelo repositório `seu-repositorio`
4. Clique em "Deploy site"

## ⚙️ Configuração Automática

O arquivo `netlify.toml` já está configurado para:
- ✅ Instalar dependências com `pnpm`
- ✅ Fazer build com `pnpm build`
- ✅ Servir pasta `dist`
- ✅ Redirecionar todas as rotas para `index.html`

## 🔧 Variáveis de Ambiente (Opcional)

Se precisar adicionar variáveis de ambiente:

1. No Netlify, vá para "Site settings"
2. Clique em "Build & deploy"
3. Clique em "Environment"
4. Adicione suas variáveis

Exemplo:
```
VITE_FIREBASE_API_KEY=sua_chave
VITE_FIREBASE_PROJECT_ID=seu_projeto
```

## ✅ Verificar Deploy

1. Após alguns minutos, o site estará online
2. Netlify fornecerá uma URL como: `https://seu-site-admin.netlify.app`
3. Clique em "Visit site" para testar

## 🌍 Configurar Domínio Personalizado

### 3.1 No Netlify

1. Vá para "Site settings"
2. Clique em "Domain management"
3. Clique em "Add domain"
4. Digite seu domínio (ex: `admin.lanchao.com`)

### 3.2 No seu registrador de domínio

1. Acesse seu registrador (GoDaddy, Namecheap, etc)
2. Vá para configurações de DNS
3. Adicione um registro CNAME:
   - **Host**: `admin` (ou `www` dependendo)
   - **Value**: `seu-site-admin.netlify.app`

4. Aguarde propagação (pode levar até 48h)

## 🔐 Atualizar Credenciais Firebase

Antes de fazer deploy, certifique-se de que as credenciais estão corretas em `client/src/lib/firebase.ts`:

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

## 🔄 Fazer Deploy de Atualizações

Tudo é automático! Sempre que você fizer `git push` para `main`:

1. Netlify detecta a mudança
2. Faz build automático
3. Deploy em produção

## 🆘 Troubleshooting

### "Build failed"

1. Verifique se `pnpm install` funciona localmente
2. Verifique se `pnpm build` funciona localmente
3. Veja os logs no Netlify para mais detalhes

### "Página em branco"

1. Verifique o console do navegador (F12)
2. Verifique se as credenciais do Firebase estão corretas
3. Verifique se o Firestore está ativado no Firebase

### "Login não funciona"

1. Verifique se o usuário foi criado no Firebase
2. Verifique se a autenticação por email/senha está ativada
3. Verifique as regras de segurança do Firestore

## 📞 Suporte

- Netlify Docs: https://docs.netlify.com
- Firebase Docs: https://firebase.google.com/docs
- GitHub Docs: https://docs.github.com

---

**© 2026 Lanchão Massa**
