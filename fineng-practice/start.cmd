@echo off
cd /d "%~dp0"
echo FinLab: http://127.0.0.1:5180
echo Press Ctrl+C to stop.
python -m http.server 5180 --bind 127.0.0.1 --directory dist
pause
