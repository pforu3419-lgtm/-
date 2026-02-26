@echo off
cd /d "%~dp0"
git add -A
git commit -m "Add sitemap.xml in client/public for thanaiyuttitham.com"
git push origin main
