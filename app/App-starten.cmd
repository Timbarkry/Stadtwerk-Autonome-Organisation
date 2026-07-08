@echo off
rem Stadtwerk Autonom - Leitstand im Browser starten (kein Server noetig)
set "APP=%~dp0index.html"
if exist "C:\Program Files\Google\Chrome\Application\chrome.exe" (
  start "" "C:\Program Files\Google\Chrome\Application\chrome.exe" "%APP%"
) else if exist "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe" (
  start "" "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe" "%APP%"
) else (
  start "" "%APP%"
)
