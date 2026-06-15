@echo off
REM HousePick Project Quick Start Script (Windows)
REM This script sets up the entire HousePick project locally

echo.
echo ========================================
echo   HousePick - Quick Start Setup
echo ========================================
echo.

REM Check prerequisites
echo 1/4 Checking prerequisites...

where node >nul 2>nul
if errorlevel 1 (
    echo [ERROR] Node.js not found. Please install from https://nodejs.org/
    pause
    exit /b 1
)

where git >nul 2>nul
if errorlevel 1 (
    echo [ERROR] Git not found. Please install from https://git-scm.com/
    pause
    exit /b 1
)

for /f "tokens=*" %%i in ('node --version') do set NODE_VERSION=%%i
for /f "tokens=*" %%i in ('npm --version') do set NPM_VERSION=%%i

echo [OK] Node.js: %NODE_VERSION%
echo [OK] npm: %NPM_VERSION%
echo.

REM Setup Backend
echo 2/4 Setting up Backend...
cd backend

if not exist "node_modules" (
    echo     Installing dependencies...
    call npm install
) else (
    echo     Dependencies already installed
)

if not exist ".env" (
    echo     Creating .env file...
    copy .env.example .env
    echo     [WARNING] Please update .env with your configuration
) else (
    echo     .env file exists
)

cd ..

REM Setup Frontend
echo.
echo 3/4 Frontend is ready ^(HTML/CSS/JS^)
echo     Location: .\frontend\
echo     Open index.html in browser to view
echo.

REM Final instructions
echo ========================================
echo   Setup Complete!
echo ========================================
echo.
echo Next Steps:
echo   1. Update backend\.env with your configuration
echo   2. Start MongoDB (local or use Atlas)
echo   3. Start backend: cd backend ^&^& npm run dev
echo   4. Start frontend: cd frontend ^&^& python -m http.server 8000
echo   5. Open http://localhost:8000 in browser
echo.
echo Documentation:
echo   - README.md - Project overview
echo   - docs\SETUP_GUIDE.md - Detailed setup instructions
echo   - docs\API_DOCUMENTATION.md - API endpoints
echo   - docs\SECURITY.md - Security guidelines
echo.
echo Happy developing! [OK]
echo.
pause
