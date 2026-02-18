@echo off
cd /d "%~dp0"
git add -A
git commit -m "Add sitemap.xml"
git push origin main
