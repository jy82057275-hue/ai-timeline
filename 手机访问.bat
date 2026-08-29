@echo off
chcp 65001 >nul
cd /d "%~dp0"
title AI时间轴 - 手机访问服务器
node server.cjs
pause
