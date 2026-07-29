$ErrorActionPreference = "Stop"

$projectRoot = (Get-Location).Path
$cardsRoot = Join-Path $projectRoot "public\tarot\cards"

Write-Host "Tai 78 anh Rider-Waite-Smith vao:" -ForegroundColor Cyan
Write-Host $cardsRoot

$cards = @(
    @{ Code = "0"; Target = "major\\00-the-fool.jpg" }
    @{ Code = "1"; Target = "major\\01-the-magician.jpg" }
    @{ Code = "2"; Target = "major\\02-the-high-priestess.jpg" }
    @{ Code = "3"; Target = "major\\03-the-empress.jpg" }
    @{ Code = "4"; Target = "major\\04-the-emperor.jpg" }
    @{ Code = "5"; Target = "major\\05-the-hierophant.jpg" }
    @{ Code = "6"; Target = "major\\06-the-lovers.jpg" }
    @{ Code = "7"; Target = "major\\07-the-chariot.jpg" }
    @{ Code = "8"; Target = "major\\08-strength.jpg" }
    @{ Code = "9"; Target = "major\\09-the-hermit.jpg" }
    @{ Code = "10"; Target = "major\\10-wheel-of-fortune.jpg" }
    @{ Code = "11"; Target = "major\\11-justice.jpg" }
    @{ Code = "12"; Target = "major\\12-the-hanged-man.jpg" }
    @{ Code = "13"; Target = "major\\13-death.jpg" }
    @{ Code = "14"; Target = "major\\14-temperance.jpg" }
    @{ Code = "15"; Target = "major\\15-the-devil.jpg" }
    @{ Code = "16"; Target = "major\\16-the-tower.jpg" }
    @{ Code = "17"; Target = "major\\17-the-star.jpg" }
    @{ Code = "18"; Target = "major\\18-the-moon.jpg" }
    @{ Code = "19"; Target = "major\\19-the-sun.jpg" }
    @{ Code = "20"; Target = "major\\20-judgement.jpg" }
    @{ Code = "21"; Target = "major\\21-the-world.jpg" }
    @{ Code = "w1"; Target = "wands\\ace-of-wands.jpg" }
    @{ Code = "w2"; Target = "wands\\two-of-wands.jpg" }
    @{ Code = "w3"; Target = "wands\\three-of-wands.jpg" }
    @{ Code = "w4"; Target = "wands\\four-of-wands.jpg" }
    @{ Code = "w5"; Target = "wands\\five-of-wands.jpg" }
    @{ Code = "w6"; Target = "wands\\six-of-wands.jpg" }
    @{ Code = "w7"; Target = "wands\\seven-of-wands.jpg" }
    @{ Code = "w8"; Target = "wands\\eight-of-wands.jpg" }
    @{ Code = "w9"; Target = "wands\\nine-of-wands.jpg" }
    @{ Code = "w10"; Target = "wands\\ten-of-wands.jpg" }
    @{ Code = "w11"; Target = "wands\\page-of-wands.jpg" }
    @{ Code = "w12"; Target = "wands\\knight-of-wands.jpg" }
    @{ Code = "w13"; Target = "wands\\queen-of-wands.jpg" }
    @{ Code = "w14"; Target = "wands\\king-of-wands.jpg" }
    @{ Code = "c1"; Target = "cups\\ace-of-cups.jpg" }
    @{ Code = "c2"; Target = "cups\\two-of-cups.jpg" }
    @{ Code = "c3"; Target = "cups\\three-of-cups.jpg" }
    @{ Code = "c4"; Target = "cups\\four-of-cups.jpg" }
    @{ Code = "c5"; Target = "cups\\five-of-cups.jpg" }
    @{ Code = "c6"; Target = "cups\\six-of-cups.jpg" }
    @{ Code = "c7"; Target = "cups\\seven-of-cups.jpg" }
    @{ Code = "c8"; Target = "cups\\eight-of-cups.jpg" }
    @{ Code = "c9"; Target = "cups\\nine-of-cups.jpg" }
    @{ Code = "c10"; Target = "cups\\ten-of-cups.jpg" }
    @{ Code = "c11"; Target = "cups\\page-of-cups.jpg" }
    @{ Code = "c12"; Target = "cups\\knight-of-cups.jpg" }
    @{ Code = "c13"; Target = "cups\\queen-of-cups.jpg" }
    @{ Code = "c14"; Target = "cups\\king-of-cups.jpg" }
    @{ Code = "s1"; Target = "swords\\ace-of-swords.jpg" }
    @{ Code = "s2"; Target = "swords\\two-of-swords.jpg" }
    @{ Code = "s3"; Target = "swords\\three-of-swords.jpg" }
    @{ Code = "s4"; Target = "swords\\four-of-swords.jpg" }
    @{ Code = "s5"; Target = "swords\\five-of-swords.jpg" }
    @{ Code = "s6"; Target = "swords\\six-of-swords.jpg" }
    @{ Code = "s7"; Target = "swords\\seven-of-swords.jpg" }
    @{ Code = "s8"; Target = "swords\\eight-of-swords.jpg" }
    @{ Code = "s9"; Target = "swords\\nine-of-swords.jpg" }
    @{ Code = "s10"; Target = "swords\\ten-of-swords.jpg" }
    @{ Code = "s11"; Target = "swords\\page-of-swords.jpg" }
    @{ Code = "s12"; Target = "swords\\knight-of-swords.jpg" }
    @{ Code = "s13"; Target = "swords\\queen-of-swords.jpg" }
    @{ Code = "s14"; Target = "swords\\king-of-swords.jpg" }
    @{ Code = "p1"; Target = "pentacles\\ace-of-pentacles.jpg" }
    @{ Code = "p2"; Target = "pentacles\\two-of-pentacles.jpg" }
    @{ Code = "p3"; Target = "pentacles\\three-of-pentacles.jpg" }
    @{ Code = "p4"; Target = "pentacles\\four-of-pentacles.jpg" }
    @{ Code = "p5"; Target = "pentacles\\five-of-pentacles.jpg" }
    @{ Code = "p6"; Target = "pentacles\\six-of-pentacles.jpg" }
    @{ Code = "p7"; Target = "pentacles\\seven-of-pentacles.jpg" }
    @{ Code = "p8"; Target = "pentacles\\eight-of-pentacles.jpg" }
    @{ Code = "p9"; Target = "pentacles\\nine-of-pentacles.jpg" }
    @{ Code = "p10"; Target = "pentacles\\ten-of-pentacles.jpg" }
    @{ Code = "p11"; Target = "pentacles\\page-of-pentacles.jpg" }
    @{ Code = "p12"; Target = "pentacles\\knight-of-pentacles.jpg" }
    @{ Code = "p13"; Target = "pentacles\\queen-of-pentacles.jpg" }
    @{ Code = "p14"; Target = "pentacles\\king-of-pentacles.jpg" }
)

$downloaded = 0
$skipped = 0

foreach ($card in $cards) {
    $destination = Join-Path $cardsRoot $card.Target
    $directory = Split-Path $destination -Parent
    New-Item -ItemType Directory -Force -Path $directory | Out-Null

    if ((Test-Path $destination) -and ((Get-Item $destination).Length -gt 10000)) {
        $skipped++
        continue
    }

    $url = "https://github.com/yunruse/tarot/raw/gh-pages/cards/color/$($card.Code).jpg"
    Write-Host "Dang tai $($card.Code).jpg -> $($card.Target)"

    $success = $false
    for ($attempt = 1; $attempt -le 3; $attempt++) {
        try {
            Invoke-WebRequest -Uri $url -OutFile $destination -MaximumRedirection 10
            if ((Get-Item $destination).Length -le 10000) {
                throw "File tai ve qua nho hoac khong phai anh."
            }
            $success = $true
            break
        }
        catch {
            if (Test-Path $destination) { Remove-Item $destination -Force }
            if ($attempt -eq 3) { throw }
            Start-Sleep -Seconds 2
        }
    }

    if ($success) { $downloaded++ }
}

Write-Host ""
Write-Host "Hoan tat. Tai moi: $downloaded | Da co san: $skipped" -ForegroundColor Green
Write-Host "Tong anh hop le:" ((Get-ChildItem $cardsRoot -Recurse -Filter *.jpg).Count)