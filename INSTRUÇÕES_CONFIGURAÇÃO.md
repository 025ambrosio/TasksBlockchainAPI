# 🚨 Instruções de Configuração - Health Emergency Monitor

## Problema Atual

O banco de dados PostgreSQL foi provisionado, mas as variáveis de ambiente estão vazias. Isso pode acontecer por alguns motivos no Replit.

## Solução: Configurar DATABASE_URL Manualmente

### Opção 1: Através do Replit Database Panel (Recomendado)

1. **Abra o painel de Database:**
   - Clique no ícone de **🗄️ Database** no painel lateral esquerdo
   - OU vá em **Tools** → **Database**

2. **Copie a Connection String:**
   - Procure por "Connection String" ou "DATABASE_URL"
   - Clique em "Copy" para copiar a URL
   - A URL terá o formato: `postgresql://usuario:senha@host:porta/database`

3. **Configure no projeto:**
   - Abra o painel de **Secrets** (🔐) no menu lateral
   - Clique em "New Secret"
   - Nome: `DATABASE_URL`
   - Valor: Cole a connection string que você copiou
   - Clique em "Add Secret"

### Opção 2: Usando o arquivo .env (Alternativa)

Se a Opção 1 não funcionar, você pode:

1. Editar o arquivo `.env` na raiz do projeto
2. Adicionar a DATABASE_URL no formato:
   ```
   DATABASE_URL=postgresql://usuario:senha@host:porta/database
   ```
3. Salvar o arquivo

## Configuração do Polkadot

A seed phrase já foi configurada automaticamente:
```
POLKADOT_SEED=frame win decide empower chaos pudding river idea two virtual worth lobster
```

Se você preferir configurá-la via Secrets:
1. Abra **Secrets** (🔐)
2. New Secret → Nome: `POLKADOT_SEED`
3. Valor: `frame win decide empower chaos pudding river idea two virtual worth lobster`

## Após Configurar

1. **Recarregue o workspace** (Ctrl+Shift+R ou botão de reload)
2. O agente continuará automaticamente com:
   - Criação das tabelas do banco de dados
   - Teste de conexão com Polkadot
   - Inicialização da aplicação

## Conta Polkadot

- **Endereço**: 5GBiZa89a3LqAkT1cUGPM7CKzdTLVcn7Fn66NXuDDdyd9uYy
- **Rede**: Westend Testnet
- **Uso**: Registrar emergências médicas na blockchain

Para obter tokens de teste: https://faucet.polkadot.io/

## Precisa de Ajuda?

Se encontrar dificuldades:
1. Tire uma screenshot do painel de Database
2. Tire uma screenshot do painel de Secrets
3. Compartilhe comigo para que eu possa ajudar melhor

---

*Este arquivo foi criado automaticamente para ajudar na configuração do projeto.*
