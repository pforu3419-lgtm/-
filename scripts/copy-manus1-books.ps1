$src = "C:\Users\USER\Downloads\F7C6~1\1FFAB~1"
$dest = "C:\Users\USER\Downloads\F7C6~1\client\public\books-manus1"
if (!(Test-Path $dest)) { New-Item -ItemType Directory -Force -Path $dest | Out-Null }
$files = Get-ChildItem -LiteralPath $src -Filter "*.jpg" | Sort-Object Name | Select-Object -First 16
$i = 1
foreach ($f in $files) {
  Copy-Item -LiteralPath $f.FullName -Destination (Join-Path $dest "book-$i.jpg") -Force
  $i++
}
Write-Output "Copied $($files.Count) images to books-manus1"
