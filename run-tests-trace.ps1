# Run tests and open latest trace in Playwright Trace Viewer
param([switch]$NoOpen)

Write-Host "Running Playwright tests..." -ForegroundColor Cyan
npx playwright test

if ($LASTEXITCODE -ne 0) {
    Write-Host "Tests failed, but continuing to trace viewer..." -ForegroundColor Yellow
}

# Find the latest trace.zip file
$latestTrace = Get-ChildItem ./test-results -Filter "trace.zip" -Recurse -ErrorAction SilentlyContinue | Sort-Object LastWriteTime -Descending | Select-Object -First 1

if ($latestTrace) {
    Write-Host "Found trace: $($latestTrace.FullName)" -ForegroundColor Green
    
    if (-not $NoOpen) {
        Write-Host "Opening trace viewer..." -ForegroundColor Cyan
        npx playwright show-trace $latestTrace.FullName
    }
} else {
    Write-Host "No trace files found!" -ForegroundColor Red
}
