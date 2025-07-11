# Script para aguardar o PostgreSQL ficar pronto
Write-Host "🐳 Aguardando PostgreSQL no Docker..." -ForegroundColor Yellow

$maxAttempts = 30
$attempt = 0

do {
    $attempt++
    Write-Host "Tentativa $attempt de $maxAttempts..." -ForegroundColor Gray
    
    try {
        # Tenta conectar no PostgreSQL
        $env:PGPASSWORD="1234567"
        $result = psql -h localhost -p 5433 -U postgres -d postgres -c "SELECT 1;" 2>$null
        
        if ($LASTEXITCODE -eq 0) {
            Write-Host "✅ PostgreSQL está pronto!" -ForegroundColor Green
            
            # Criar o banco mydatabase
            Write-Host "📊 Criando banco mydatabase..." -ForegroundColor Yellow
            psql -h localhost -p 5433 -U postgres -d postgres -c "CREATE DATABASE mydatabase;" 2>$null
            
            Write-Host "🎉 Banco configurado e pronto para uso!" -ForegroundColor Green
            break
        }
    }
    catch {
        # Ignora erro e tenta novamente
    }
    
    Start-Sleep -Seconds 2
    
} while ($attempt -lt $maxAttempts)

if ($attempt -eq $maxAttempts) {
    Write-Host "❌ PostgreSQL não ficou pronto em tempo hábil" -ForegroundColor Red
    Write-Host "💡 Tente: docker-compose down && docker-compose up -d" -ForegroundColor Yellow
} else {
    Write-Host "🚀 Agora você pode rodar o backend: cd backend && npm run start:dev" -ForegroundColor Green
}
