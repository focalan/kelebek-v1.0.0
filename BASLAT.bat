@echo off
cd /d "%~dp0"
echo Kelebek v1.0.0
echo Open http://localhost:8000 in Chrome or Edge.
echo Stop the local server with Ctrl+C.
py -m http.server 8000 --bind 127.0.0.1
if errorlevel 1 pause
