@echo off
setlocal
python "%~dp0start_book.py"
if errorlevel 1 (
  pause
  exit /b 1
)
endlocal
