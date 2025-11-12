# Sistema de Monitoramento de Emergências Médicas com Blockchain

Sistema de monitoramento de saúde em tempo real que registra emergências médicas críticas na blockchain Polkadot para garantir imutabilidade e verificação.

## 🚀 Funcionalidades

- **Monitoramento de Frequência Cardíaca**: Acompanhamento em tempo real dos batimentos cardíacos
- **Classificação de Risco**: Automática baseada nos níveis de frequência cardíaca
  - NORMAL: 60-100 BPM
  - HIGH: 101-140 BPM ou 40-59 BPM  
  - CRITICAL: >140 BPM ou <40 BPM
- **Registro Blockchain**: Emergências críticas são registradas na blockchain Polkadot Westend
- **Dashboard Interativo**: Visualização de estatísticas e histórico de emergências
- **Persistência de Dados**: Suporte para PostgreSQL ou armazenamento em memória

## 🔐 Segurança

### Variáveis de Ambiente (Replit Secrets)

**IMPORTANTE**: Nunca commite suas chaves privadas no Git!

As seguintes variáveis devem ser configuradas nos **Replit Secrets**:

1. **POLKADOT_SEED** (Obrigatório para blockchain)
   - Seed phrase de 12 palavras da sua conta Polkadot
   - Exemplo: `word1 word2 word3 ... word12`
   - ⚠️ **NUNCA compartilhe ou commite esta chave!**

2. **DATABASE_URL** (Opcional - auto-gerado)
   - URL de conexão PostgreSQL
   - Criado automaticamente ao provisionar banco no Replit

### Como Configurar no Replit:

1. Abra o painel lateral "Secrets" (🔐)
2. Adicione `POLKADOT_SEED` com sua seed phrase
3. O `DATABASE_URL` é criado automaticamente ao provisionar o banco

## 📦 Instalação Local

```bash
# Instalar dependências
npm install

# Executar migrações do banco (se usar PostgreSQL)
npm run db:push

# Iniciar servidor de desenvolvimento
npm run dev
```

## 🌐 Tecnologias

### Backend
- **Express.js**: Framework web
- **Polkadot.js**: Integração com blockchain
- **Drizzle ORM**: Gerenciamento de banco de dados
- **PostgreSQL**: Banco de dados (via Neon)

### Frontend
- **React**: Interface de usuário
- **Vite**: Build tool
- **TailwindCSS**: Estilização
- **Shadcn/ui**: Componentes
- **TanStack Query**: Gerenciamento de estado

## 🔗 Blockchain

O sistema usa a rede **Westend** (testnet) do Polkadot para registrar emergências críticas.

- Rede: `wss://westend-rpc.polkadot.io`
- Explorer: https://westend.subscan.io

### Como Funciona:

1. Sistema detecta frequência cardíaca CRÍTICA
2. Cria hash SHA-256 dos dados da emergência
3. Registra hash na blockchain via extrinsic `system.remark`
4. Retorna transaction ID para verificação

## 🏥 Endpoints da API

### Health Data
- `GET /api/data` - Listar todos os registros
- `GET /api/stats` - Estatísticas gerais

### Emergências
- `GET /api/emergencies` - Listar emergências
- `POST /api/emergency/simulate` - Simular emergência

### Blockchain
- `GET /api/blockchain/test` - Status da conexão Polkadot

## 📝 Estrutura do Projeto

```
├── client/              # Frontend React
│   ├── src/
│   │   ├── components/  # Componentes UI
│   │   ├── pages/       # Páginas da aplicação
│   │   └── lib/         # Utilitários
├── server/              # Backend Express
│   ├── blockchain.ts    # Integração Polkadot
│   ├── storage.ts       # Camada de persistência
│   ├── routes.ts        # Rotas da API
│   └── db.ts           # Configuração do banco
├── shared/
│   └── schema.ts        # Schemas compartilhados
└── .env.example         # Exemplo de variáveis de ambiente
```

## ⚡ Desenvolvimento

### Simular Emergência

Use o botão "Simulate Emergency" no dashboard ou:

```bash
curl -X POST http://localhost:5000/api/emergency/simulate \
  -H "Content-Type: application/json" \
  -d '{
    "heartRate": 150,
    "patientName": "Test Patient",
    "location": "Test Location"
  }'
```

## 🔒 Boas Práticas de Segurança

1. ✅ Use Replit Secrets para variáveis sensíveis
2. ✅ Nunca commite `.env` files
3. ✅ Mantenha seed phrases seguras e privadas
4. ✅ Use testnet (Westend) para desenvolvimento
5. ✅ Revise o `.gitignore` antes de commits

## 📄 Licença

Este projeto é para fins educacionais e de demonstração.

---

**⚠️ AVISO**: Este é um projeto de demonstração. Não use em produção sem implementar:
- Autenticação de usuários
- Criptografia de dados médicos
- Conformidade com HIPAA/LGPD
- Auditorias de segurança
