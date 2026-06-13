# Gramado 2026 — App de Votação

App para o grupo escolher as atrações da viagem para Gramado de 02 a 09 de julho de 2026.

## Como colocar online (passo a passo — tudo gratuito)

### PASSO 1 — Criar conta no Supabase (banco de dados gratuito)

1. Acesse https://supabase.com e clique em "Start your project"
2. Crie uma conta com Google ou GitHub (gratuito)
3. Clique em "New project"
4. Dê o nome: `gramado2026`
5. Escolha região: South America (São Paulo)
6. Crie uma senha forte e guarde
7. Aguarde ~2 minutos para o projeto criar
8. Vá em **Settings → API**
9. Copie:
   - **Project URL** (ex: https://abcdefgh.supabase.co)
   - **anon public key** (chave longa)

### PASSO 2 — Criar a tabela de votos no Supabase

1. No painel do Supabase, clique em **SQL Editor**
2. Cole e execute o SQL abaixo:

```sql
CREATE TABLE votos (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  pessoa TEXT NOT NULL CHECK (pessoa IN ('Vivi', 'Amanda', 'Cristian', 'Neto')),
  atracao_id TEXT NOT NULL,
  voto TEXT NOT NULL CHECK (voto IN ('quero_muito', 'gostei', 'passo')),
  criado_em TIMESTAMP DEFAULT NOW(),
  UNIQUE(pessoa, atracao_id)
);

ALTER TABLE votos ENABLE ROW LEVEL SECURITY;
CREATE POLICY "votos_publico" ON votos FOR ALL USING (true) WITH CHECK (true);
```

3. Clique em **Run** — deve aparecer "Success"

### PASSO 3 — Subir o código no GitHub (gratuito)

1. Acesse https://github.com e crie uma conta se não tiver
2. Clique em **New repository**
3. Nome: `gramado2026-app`
4. Deixe **Public** (necessário para Vercel gratuito)
5. Clique em **Create repository**
6. No terminal, dentro da pasta do projeto, execute:

```bash
git init
git add .
git commit -m "primeiro commit"
git branch -M main
git remote add origin https://github.com/SEU_USUARIO/gramado2026-app.git
git push -u origin main
```

### PASSO 4 — Deploy na Vercel (hospedagem gratuita)

1. Acesse https://vercel.com e clique em **Sign Up**
2. Entre com sua conta do **GitHub**
3. Clique em **Add New → Project**
4. Encontre o repositório `gramado2026-app` e clique em **Import**
5. Na tela de configuração, clique em **Environment Variables** e adicione:
   - Nome: `VITE_SUPABASE_URL` → Valor: sua URL do Supabase
   - Nome: `VITE_SUPABASE_ANON_KEY` → Valor: sua chave anon do Supabase
6. Clique em **Deploy**
7. Aguarde ~1 minuto
8. Pronto! Sua URL será algo como: **https://gramado2026-app.vercel.app**

### PASSO 5 — Compartilhar com o grupo

Envie a URL no WhatsApp do grupo:
> "Acesse o app da viagem e vote nas atrações que você quer fazer em Gramado! -> https://gramado2026-app.vercel.app"

Cada pessoa entra no próprio celular, seleciona seu nome e vota!

## Para rodar localmente (desenvolvimento)

```bash
# Instalar dependências
npm install

# Criar arquivo .env com suas credenciais do Supabase
cp .env.example .env
# Edite o .env com suas chaves reais

# Rodar em modo desenvolvimento
npm run dev
```

> O app funciona 100% offline sem o Supabase (votos salvos no localStorage). Configure o Supabase para sincronizar entre os celulares de todos.

## Tecnologias utilizadas (todas gratuitas)

- React + TypeScript + Vite
- Tailwind CSS
- Supabase (banco de dados em tempo real)
- Vercel (hospedagem)
- Zustand (estado global)
- Framer Motion (animações)
