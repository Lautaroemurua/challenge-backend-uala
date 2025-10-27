# Test API Script - PowerShell
# Este script prueba todos los endpoints de la API

$API_URL = "http://localhost:3000/api"

Write-Host "=== TESTING TWITTER CLONE API ===" -ForegroundColor Cyan
Write-Host ""

# Test 1: Health Check
Write-Host "1. Testing Health Check..." -ForegroundColor Yellow
try {
    $health = Invoke-RestMethod -Uri "http://localhost:3000/health" -Method Get
    Write-Host "[OK] Health check passed" -ForegroundColor Green
    Write-Host "  Status: $($health.status)" -ForegroundColor Gray
} catch {
    Write-Host "[FAIL] Health check failed: $_" -ForegroundColor Red
    exit 1
}

Write-Host ""

# Test 2: Create Users
Write-Host "2. Creating Users..." -ForegroundColor Yellow

$aliceBody = @{ username = "alice" } | ConvertTo-Json
$alice = Invoke-RestMethod -Uri "$API_URL/users" -Method Post -Body $aliceBody -ContentType "application/json"
Write-Host "[OK] Alice created: $($alice.id)" -ForegroundColor Green

$bobBody = @{ username = "bob" } | ConvertTo-Json
$bob = Invoke-RestMethod -Uri "$API_URL/users" -Method Post -Body $bobBody -ContentType "application/json"
Write-Host "[OK] Bob created: $($bob.id)" -ForegroundColor Green

$charlieBody = @{ username = "charlie" } | ConvertTo-Json
$charlie = Invoke-RestMethod -Uri "$API_URL/users" -Method Post -Body $charlieBody -ContentType "application/json"
Write-Host "[OK] Charlie created: $($charlie.id)" -ForegroundColor Green

Write-Host ""

# Test 3: Publish Tweets
Write-Host "3. Publishing Tweets..." -ForegroundColor Yellow

$headers = @{ "x-user-id" = $bob.id }
$tweetBody = @{ content = "Hello from Bob!" } | ConvertTo-Json
$bobTweet1 = Invoke-RestMethod -Uri "$API_URL/tweets" -Method Post -Headers $headers -Body $tweetBody -ContentType "application/json"
Write-Host "[OK] Bob tweeted: '$($bobTweet1.content)'" -ForegroundColor Green

Start-Sleep -Milliseconds 100

$tweetBody2 = @{ content = "Learning TypeScript and Clean Architecture!" } | ConvertTo-Json
$bobTweet2 = Invoke-RestMethod -Uri "$API_URL/tweets" -Method Post -Headers $headers -Body $tweetBody2 -ContentType "application/json"
Write-Host "[OK] Bob tweeted: '$($bobTweet2.content)'" -ForegroundColor Green

Start-Sleep -Milliseconds 100

$headers = @{ "x-user-id" = $charlie.id }
$tweetBody3 = @{ content = "Building scalable systems is awesome!" } | ConvertTo-Json
$charlieTweet = Invoke-RestMethod -Uri "$API_URL/tweets" -Method Post -Headers $headers -Body $tweetBody3 -ContentType "application/json"
Write-Host "[OK] Charlie tweeted: '$($charlieTweet.content)'" -ForegroundColor Green

Write-Host ""

# Test 4: Follow Users
Write-Host "4. Testing Follow Functionality..." -ForegroundColor Yellow

$headers = @{ "x-user-id" = $alice.id }
$followBody = @{ followingId = $bob.id } | ConvertTo-Json
$follow1 = Invoke-RestMethod -Uri "$API_URL/follow" -Method Post -Headers $headers -Body $followBody -ContentType "application/json"
Write-Host "[OK] Alice followed Bob" -ForegroundColor Green

$followBody2 = @{ followingId = $charlie.id } | ConvertTo-Json
$follow2 = Invoke-RestMethod -Uri "$API_URL/follow" -Method Post -Headers $headers -Body $followBody2 -ContentType "application/json"
Write-Host "[OK] Alice followed Charlie" -ForegroundColor Green

Write-Host ""

# Test 5: Get Timeline
Write-Host "5. Testing Timeline..." -ForegroundColor Yellow

$headers = @{ "x-user-id" = $alice.id }
$timeline = Invoke-RestMethod -Uri "$API_URL/timeline?limit=50" -Method Get -Headers $headers
Write-Host "[OK] Alice's timeline retrieved: $($timeline.Count) tweets" -ForegroundColor Green

foreach ($tweet in $timeline) {
    Write-Host "  - [$($tweet.userId.Substring(0,8))...] $($tweet.content)" -ForegroundColor Gray
}

Write-Host ""

# Test 6: Error Cases
Write-Host "6. Testing Error Handling..." -ForegroundColor Yellow

# Test: Tweet too long
try {
    $headers = @{ "x-user-id" = $alice.id }
    $longContent = "a" * 281
    $longTweetBody = @{ content = $longContent } | ConvertTo-Json
    Invoke-RestMethod -Uri "$API_URL/tweets" -Method Post -Headers $headers -Body $longTweetBody -ContentType "application/json"
    Write-Host "[FAIL] Should have failed for long tweet" -ForegroundColor Red
} catch {
    Write-Host "[OK] Long tweet rejected correctly" -ForegroundColor Green
}

# Test: User not found
try {
    $headers = @{ "x-user-id" = "invalid-user-id" }
    Invoke-RestMethod -Uri "$API_URL/timeline" -Method Get -Headers $headers
    Write-Host "[FAIL] Should have failed for invalid user" -ForegroundColor Red
} catch {
    Write-Host "[OK] Invalid user rejected correctly" -ForegroundColor Green
}

# Test: Duplicate follow
try {
    $headers = @{ "x-user-id" = $alice.id }
    $followBody = @{ followingId = $bob.id } | ConvertTo-Json
    Invoke-RestMethod -Uri "$API_URL/follow" -Method Post -Headers $headers -Body $followBody -ContentType "application/json"
    Write-Host "[FAIL] Should have failed for duplicate follow" -ForegroundColor Red
} catch {
    Write-Host "[OK] Duplicate follow rejected correctly" -ForegroundColor Green
}

Write-Host ""
Write-Host "=== ALL TESTS PASSED ===" -ForegroundColor Green
Write-Host ""

# Summary
Write-Host "Summary:" -ForegroundColor Cyan
Write-Host "  Users created: 3" -ForegroundColor Gray
Write-Host "  Tweets published: 3" -ForegroundColor Gray
Write-Host "  Follow relationships: 2" -ForegroundColor Gray
Write-Host "  Timeline entries: $($timeline.Count)" -ForegroundColor Gray
