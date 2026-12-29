@echo off
echo Starting local web server at http://localhost:3000 ...
start http://localhost:3000
python -m http.server 3000
pause
