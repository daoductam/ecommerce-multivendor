Write-Host "Starting Backend and Frontend..." -ForegroundColor Green

# Start Backend in a new window
Start-Process powershell -ArgumentList "-NoExit -Command 'cd ecommerce-multivendor; ./mvnw spring-boot:run'" -WindowStyle Normal

# Start Frontend in a new window
Start-Process powershell -ArgumentList "-NoExit -Command 'cd ecomerce-multivendor-frontend; npm start'" -WindowStyle Normal

Write-Host "Both processes initiated." -ForegroundColor Green
