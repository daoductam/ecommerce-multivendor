@echo off
echo Starting Backend and Frontend...

:: Start Backend in a new window
start "Ecommerce Backend" cmd /k "cd ecommerce-multivendor && mvnw spring-boot:run"

:: Start Frontend in a new window
start "Ecommerce Frontend" cmd /k "cd ecomerce-multivendor-frontend && npm start"

echo Both processes initiated.
pause
