# 🛍️ Desafio eCommerce - Instruções de Instalação

## 📋 Pré-requisitos

1. **Node.js** (já instalado ✅)
2. **Docker Desktop** - [Download aqui](https://www.docker.com/products/docker-desktop/)

## 🚀 Instalação do Docker Desktop

1. Baixe o Docker Desktop do link acima
2. Execute o instalador
3. Reinicie o computador se solicitado
4. Abra o Docker Desktop e aguarde a inicialização

## 🔧 Como rodar o projeto

### Opção 1: Script Automático (Recomendado)
```powershell
# No PowerShell, execute:
cd "c:\Users\Lara\Desafio3_eCommerce"
.\start-project.ps1
```

### Opção 2: Manual
```powershell
# 1. Subir o banco de dados
docker-compose up -d

# 2. Popular o banco (aguarde 10 segundos após o comando anterior)
.\populate-database.ps1

# 3. Iniciar o backend (nova janela do PowerShell)
cd backend
npm run start:dev

# 4. Iniciar o frontend (nova janela do PowerShell)
cd frontend
npm run dev
```

## 🌐 URLs do Projeto

- **Frontend**: http://localhost:5173
- **Backend**: http://localhost:3000
- **Banco**: localhost:5433
- **PgAdmin**: http://localhost:5050

## 🐛 Troubleshooting

### Erro de conexão com banco
```powershell
# Verificar se o Docker está rodando
docker ps

# Recriar containers
docker-compose down
docker-compose up -d
```

### Portas ocupadas
```powershell
# Verificar portas em uso
netstat -an | findstr :3000
netstat -an | findstr :5173
netstat -an | findstr :5433
```

## 📊 Estrutura do Projeto

```
Desafio3_eCommerce/
├── backend/          # API NestJS
├── frontend/         # Interface React
├── docker-compose.yaml
├── start-project.ps1 # Script para iniciar tudo
└── populate-database.ps1 # Script para popular BD
```

## 🔑 Credenciais

- **PostgreSQL**: 
  - Host: localhost:5433
  - User: postgres
  - Password: 1234567
  - Database: mydatabase

- **PgAdmin**:
  - Email: me@example.com
  - Password: 1234567
