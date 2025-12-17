# Script de teste da API FinApp (PowerShell)
# Para usar: Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
# Depois execute: .\test-api.ps1

$apiUrl = "http://localhost:3333"
$email = "teste@example.com"
$password = "senha123"
$token = ""

Write-Host "🚀 Iniciando testes da API FinApp" -ForegroundColor Green
Write-Host "API URL: $apiUrl" -ForegroundColor Cyan
Write-Host "==================================" -ForegroundColor Gray

# 1. Registrar novo usuário
Write-Host "`n1️⃣ Criando novo usuário..." -ForegroundColor Yellow

$registerBody = @{
    name     = "Usuário Teste"
    email    = $email
    password = $password
} | ConvertTo-Json

$registerResponse = Invoke-RestMethod -Uri "$apiUrl/users" `
    -Method Post `
    -ContentType "application/json" `
    -Body $registerBody

Write-Host "Response: $($registerResponse | ConvertTo-Json)" -ForegroundColor Cyan
$userId = $registerResponse.id
Write-Host "✅ Usuário criado com ID: $userId" -ForegroundColor Green

# 2. Login
Write-Host "`n2️⃣ Fazendo login..." -ForegroundColor Yellow

$loginBody = @{
    email    = $email
    password = $password
} | ConvertTo-Json

$loginResponse = Invoke-RestMethod -Uri "$apiUrl/login" `
    -Method Post `
    -ContentType "application/json" `
    -Body $loginBody

Write-Host "Response: $($loginResponse | ConvertTo-Json)" -ForegroundColor Cyan
$token = $loginResponse.token
Write-Host "✅ Token obtido: $($token.Substring(0, 20))..." -ForegroundColor Green

# 3. Obter dados do usuário
Write-Host "`n3️⃣ Obtendo dados do usuário..." -ForegroundColor Yellow

$headers = @{
    Authorization = "Bearer $token"
}

$meResponse = Invoke-RestMethod -Uri "$apiUrl/me" `
    -Method Get `
    -Headers $headers

Write-Host "Response: $($meResponse | ConvertTo-Json)" -ForegroundColor Cyan
Write-Host "✅ Usuário recuperado" -ForegroundColor Green

# 4. Criar uma receita
Write-Host "`n4️⃣ Criando uma receita..." -ForegroundColor Yellow

$date = Get-Date -Format "dd/MM/yyyy"

$receiveBody = @{
    description = "Salário"
    value       = 5000
    type        = "receita"
    date        = $date
} | ConvertTo-Json

$receiveResponse = Invoke-RestMethod -Uri "$apiUrl/receive" `
    -Method Post `
    -ContentType "application/json" `
    -Headers $headers `
    -Body $receiveBody

Write-Host "Response: $($receiveResponse | ConvertTo-Json)" -ForegroundColor Cyan
$receiveId = $receiveResponse.id
Write-Host "✅ Receita criada com ID: $receiveId" -ForegroundColor Green

# 5. Criar uma despesa
Write-Host "`n5️⃣ Criando uma despesa..." -ForegroundColor Yellow

$expenseBody = @{
    description = "Supermercado"
    value       = 150.50
    type        = "despesa"
    date        = $date
} | ConvertTo-Json

$expenseResponse = Invoke-RestMethod -Uri "$apiUrl/receive" `
    -Method Post `
    -ContentType "application/json" `
    -Headers $headers `
    -Body $expenseBody

Write-Host "Response: $($expenseResponse | ConvertTo-Json)" -ForegroundColor Cyan
$expenseId = $expenseResponse.id
Write-Host "✅ Despesa criada com ID: $expenseId" -ForegroundColor Green

# 6. Listar movimentações
Write-Host "`n6️⃣ Listando movimentações..." -ForegroundColor Yellow

$receivesResponse = Invoke-RestMethod -Uri "$apiUrl/receives?date=$date" `
    -Method Get `
    -Headers $headers

Write-Host "Response: $($receivesResponse | ConvertTo-Json)" -ForegroundColor Cyan
Write-Host "✅ Movimentações listadas" -ForegroundColor Green

# 7. Obter saldo
Write-Host "`n7️⃣ Obtendo saldo..." -ForegroundColor Yellow

$balanceResponse = Invoke-RestMethod -Uri "$apiUrl/balance?date=$date" `
    -Method Get `
    -Headers $headers

Write-Host "Response: $($balanceResponse | ConvertTo-Json)" -ForegroundColor Cyan
Write-Host "✅ Saldo obtido" -ForegroundColor Green

# 8. Atualizar movimentação
Write-Host "`n8️⃣ Atualizando movimentação..." -ForegroundColor Yellow

$updateBody = @{
    description = "Salário (atualizado)"
    value       = 5500
    type        = "receita"
    date        = $date
} | ConvertTo-Json

$updateResponse = Invoke-RestMethod -Uri "$apiUrl/receive/$receiveId" `
    -Method Put `
    -ContentType "application/json" `
    -Headers $headers `
    -Body $updateBody

Write-Host "Response: $($updateResponse | ConvertTo-Json)" -ForegroundColor Cyan
Write-Host "✅ Movimentação atualizada" -ForegroundColor Green

# 9. Deletar movimentação
Write-Host "`n9️⃣ Deletando movimentação..." -ForegroundColor Yellow

$deleteResponse = Invoke-RestMethod -Uri "$apiUrl/receives/delete?item_id=$expenseId" `
    -Method Delete `
    -Headers $headers

Write-Host "Response: $($deleteResponse | ConvertTo-Json)" -ForegroundColor Cyan
Write-Host "✅ Movimentação deletada" -ForegroundColor Green

Write-Host "`n==================================" -ForegroundColor Gray
Write-Host "✨ Todos os testes completados!" -ForegroundColor Green
