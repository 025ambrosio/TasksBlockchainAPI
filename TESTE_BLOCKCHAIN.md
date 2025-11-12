# 🧪 Guia de Testes - Blockchain Health Monitor

## 📋 Visão Geral

Este guia explica como testar o sistema de monitoramento de emergências médicas com integração blockchain Polkadot.

## ✅ Pré-requisitos

1. **Conta Polkadot Testnet Configurada**
   - Seed phrase adicionado à variável `POLKADOT_SEED`
   - Tokens WND no saldo (obter em https://faucet.polkadot.io/)

2. **Aplicação Rodando**
   - Frontend: http://localhost:5000
   - Backend API: http://localhost:5000/api

## 🔍 Testes Passo a Passo

### 1. Teste de Conexão Blockchain

**Endpoint:** `GET /api/blockchain/test`

**Como testar:**
```bash
curl http://localhost:5000/api/blockchain/test
```

**Resposta esperada (conectado):**
```json
{
  "connected": true,
  "network": "wss://westend-rpc.polkadot.io",
  "accountAddress": "5GBiZa89a3LqAkT1cUGPM7CKzdTLVcn7Fn66NXuDDdyd9uYy",
  "balance": "1.0000 WND"
}
```

**Resposta esperada (sem POLKADOT_SEED):**
```json
{
  "connected": false,
  "network": "wss://westend-rpc.polkadot.io",
  "error": "Not connected to Polkadot network"
}
```

### 2. Simular Emergência CRÍTICA (com Blockchain)

**Endpoint:** `POST /api/emergency/simulate`

**Como testar no navegador:**
1. Abra a aplicação em http://localhost:5000
2. Clique no botão "Simulate Emergency"
3. O sistema irá gerar uma frequência cardíaca aleatória (CRÍTICA ou NORMAL)

**Como testar via cURL:**
```bash
# Simular emergência CRÍTICA (HR > 120)
curl -X POST http://localhost:5000/api/emergency/simulate \
  -H "Content-Type: application/json" \
  -d '{
    "heartRate": 135,
    "patientName": "João Silva",
    "location": "Enfermaria 3A"
  }'
```

**Resposta esperada:**
```json
{
  "message": "Emergency simulated successfully",
  "emergency": {
    "id": 1,
    "timestamp": "2025-01-11T20:30:00.000Z",
    "heartRate": 135,
    "riskLevel": "CRITICAL",
    "txId": "0x1234567890abcdef...",
    "explorerUrl": "https://westend.subscan.io/extrinsic/0x1234567890abcdef...",
    "patientName": "João Silva",
    "location": "Enfermaria 3A"
  },
  "blockchainRecorded": true
}
```

### 3. Simular Emergência de ALTO RISCO (sem Blockchain)

```bash
# HR entre 101-120 = HIGH (não grava blockchain)
curl -X POST http://localhost:5000/api/emergency/simulate \
  -H "Content-Type: application/json" \
  -d '{
    "heartRate": 110,
    "patientName": "Maria Santos",
    "location": "UTI 2B"
  }'
```

**Comportamento esperado:**
- ✅ Emergência criada no banco de dados
- ❌ NÃO registrado na blockchain (apenas CRITICAL vai para blockchain)
- `txId`: null

### 4. Simular Leitura NORMAL (sem emergência)

```bash
# HR entre 60-100 = NORMAL
curl -X POST http://localhost:5000/api/emergency/simulate \
  -H "Content-Type: application/json" \
  -d '{
    "heartRate": 75,
    "patientName": "Pedro Costa"
  }'
```

**Comportamento esperado:**
- ✅ Salvo em health_data
- ❌ NÃO cria emergência
- ❌ NÃO registrado na blockchain

## 📊 Verificar Dados

### Listar Todas as Emergências

```bash
curl http://localhost:5000/api/emergencies
```

### Ver Estatísticas

```bash
curl http://localhost:5000/api/stats
```

**Resposta esperada:**
```json
{
  "totalReadings": 15,
  "normalReadings": 10,
  "highRiskReadings": 3,
  "criticalReadings": 2,
  "latestReading": { ... }
}
```

### Ver Todos os Dados de Saúde

```bash
curl http://localhost:5000/api/data
```

## 🔗 Verificar Transação na Blockchain

1. **Copie o txId da resposta** (exemplo: `0x1234567890abcdef...`)

2. **Abra o Polkadot Explorer:**
   - Link automático: usar `explorerUrl` da resposta
   - Ou manual: https://westend.subscan.io/
   - Cole o TX ID na busca

3. **Verificar Hash:**
   - No explorer, procure pelo campo `remark` ou `data`
   - O hash SHA-256 dos dados da emergência deve aparecer

## 🐛 Troubleshooting

### Problema: "Not connected to Polkadot network"

**Causas:**
- `POLKADOT_SEED` não configurado
- Seed phrase inválido
- Rede Westend fora do ar

**Solução:**
1. Verifique se `POLKADOT_SEED` está nas variáveis de ambiente
2. Teste a conexão: `curl http://localhost:5000/api/blockchain/test`
3. Verifique logs do servidor para erros detalhados

### Problema: "Transaction timeout after 30 seconds"

**Causas:**
- Sem saldo WND na conta
- Rede lenta ou congestionada
- Nonce incorreto

**Solução:**
1. Obtenha tokens: https://faucet.polkadot.io/
2. Aguarde alguns segundos e tente novamente
3. Verifique saldo: `GET /api/blockchain/test`

### Problema: Blockchain não grava mas aplicação funciona

**Comportamento CORRETO! ✅**

O sistema foi projetado com **fallback gracioso**:
- Se blockchain falhar, a emergência AINDA é salva no banco de dados
- Usuário recebe `blockchainRecorded: false`
- Aplicação continua funcionando normalmente

## 📝 Logs Importantes

**Conexão bem-sucedida:**
```
✅ Connected to Polkadot successfully!
📍 Account address: 5GBiZa89a3LqAkT1cUGPM7CKzdTLVcn7Fn66NXuDDdyd9uYy
💰 Account balance: 1.0000 WND
```

**Emergência CRÍTICA detectada:**
```
🧪 Simulating emergency: HR=135, Risk=CRITICAL
🔗 CRITICAL emergency detected! Storing on blockchain...
📝 Generated emergency data hash: a1b2c3d4e5f6...
📤 Submitting transaction to Polkadot...
📊 Transaction status: Ready
✅ Transaction included in block: 0xabcdef...
🔗 Transaction hash: 0x1234567890...
```

**Blockchain indisponível (não fatal):**
```
⚠️  Blockchain recording failed (non-fatal): Connection timeout
🚨 Emergency created: [emergency data]
```

## 🎯 Critérios de Sucesso

### ✅ Teste Passou Se:

1. **Conexão Blockchain:**
   - `GET /api/blockchain/test` retorna `connected: true`
   - Saldo WND aparece na resposta

2. **Emergência CRÍTICA:**
   - HR > 120 ou < 50 gera emergência
   - `txId` é retornado (não null)
   - `explorerUrl` funciona e mostra transação

3. **Emergência ALTA:**
   - HR 101-120 ou 51-60 gera emergência
   - `txId` é null (não vai para blockchain)

4. **Leitura Normal:**
   - HR 60-100 NÃO gera emergência
   - Apenas salvo em health_data

5. **Fallback Funcionando:**
   - Mesmo sem blockchain, emergências são salvas
   - Aplicação não quebra se Polkadot falhar

## 🚀 Próximos Passos

Após validar todos os testes:

1. ✅ Verifique se o link do explorer funciona
2. ✅ Confirme que o hash está correto no explorer
3. ✅ Teste com diferentes valores de HR (30, 75, 110, 145)
4. ✅ Verifique se estatísticas atualizam corretamente
5. ✅ Teste a timeline de emergências na interface

---

**Desenvolvido com ❤️ usando Polkadot Westend Testnet**
