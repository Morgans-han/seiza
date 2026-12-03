# PowerShell Script: Unduh Semua Aset Gambar Seiza no Merch ke Folder Lokal
# Jalankan script ini di terminal PowerShell jika ingin menyimpan seluruh gambar secara offline:
# powershell -ExecutionPolicy Bypass -File .\download-assets.ps1

Write-Host "Mulai mengunduh aset gambar Seiza no Merch..." -ForegroundColor Cyan

$assetsDir = Join-Path $PSScriptRoot "assets\images"
if (!(Test-Path $assetsDir)) {
    New-Item -ItemType Directory -Path $assetsDir -Force | Out-Null
    Write-Host "Folder dibuat: $assetsDir" -ForegroundColor Green
}

$headers = @{
    "Referer" = "https://seizanomerch.gt.tc/?i=1"
    "User-Agent" = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36"
}

$downloads = @{
    "logo_seiza_no_merch.jpg" = "https://seizanomerch.gt.tc/wp-content/uploads/2026/10/Picsart_26-10-28_20-25-47-2911-scaled.jpg"
    "hero_banner_1.jpg"       = "https://seizanomerch.gt.tc/wp-content/uploads/2026/10/Picsart_26-10-28_20-15-03-3741-1024x683.jpg"
    "hero_banner_2.jpg"       = "https://seizanomerch.gt.tc/wp-content/uploads/2026/10/Picsart_26-10-28_20-15-03-3741.jpg"
    "category_pants.webp"     = "https://seizanomerch.gt.tc/wp-content/uploads/2026/10/volcom-billow-loose-fit-jeans-bone-01L.webp"
    "category_caps.jpg"       = "https://seizanomerch.gt.tc/wp-content/uploads/2026/10/Picsart_26-10-28_20-32-33-2451.jpg"
    "category_shoes.jpg"      = "https://seizanomerch.gt.tc/wp-content/uploads/2026/10/Sepatu-Running-Nb-Rebel-V5-Urgent-Red_White-Mens.jpg"
    "category_jacket.jpg"     = "https://seizanomerch.gt.tc/wp-content/uploads/2026/10/Picsart_26-10-28_20-17-48-2891.jpg"
    "product_1.webp"          = "https://seizanomerch.gt.tc/wp-content/uploads/2026/10/volcom-fern-ins-gore-tex-pullover-snow-jacket-crystal-blue-womens-1L_ad58f42f-5ab1-4db7-9560-95dd19a8cf55.webp"
    "product_2.webp"          = "https://seizanomerch.gt.tc/wp-content/uploads/2026/10/quiksilver-glenbrook-longsleeve-shirt-forest-01L.webp"
    "product_3.webp"          = "https://seizanomerch.gt.tc/wp-content/uploads/2026/10/volcom-vital-hydro-pullover-hoodie-black3.webp"
    "product_4.webp"          = "https://seizanomerch.gt.tc/wp-content/uploads/2026/10/volcom-essential-pullover-hoodie-deep-blue2.webp"
    "product_5.webp"          = "https://seizanomerch.gt.tc/wp-content/uploads/2026/10/volcom-billow-loose-fit-jeans-rinse3-1024x1024.webp"
    "product_6.webp"          = "https://seizanomerch.gt.tc/wp-content/uploads/2026/10/volcom-billow-loose-fit-jeans-broken-blue-01-1024x1024.webp"
    "product_7.webp"          = "https://seizanomerch.gt.tc/wp-content/uploads/2026/10/volcom-billow-22-denim-shorts-desert-dirt-indigo-01-1024x1024.webp"
    "product_8.webp"          = "https://seizanomerch.gt.tc/wp-content/uploads/2026/10/volcom-billow-short-22-shorts-castlerock3-1024x1024.webp"
    "shoe_vans_skate_old_skool.jpg" = "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?q=80&w=900&auto=format&fit=crop"
    "shoe_adidas_samba_adv.jpg"     = "https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?q=80&w=900&auto=format&fit=crop"
    "shoe_nb_numeric_306.jpg"       = "https://images.unsplash.com/photo-1539185441755-769473a23570?q=80&w=900&auto=format&fit=crop"
    "shoe_nb_tom_knox_600.jpg"      = "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=900&auto=format&fit=crop"
    "shoe_vans_half_cab_92.jpg"     = "https://images.unsplash.com/photo-1543508282-6319a3e2621f?q=80&w=900&auto=format&fit=crop"
    "shoe_adidas_busenitz_pro.jpg"  = "https://images.unsplash.com/photo-1518002171953-a080ee817e1f?q=80&w=900&auto=format&fit=crop"
    "shoe_dc_court_graffik.jpg"     = "https://images.unsplash.com/photo-1552346154-21d32810aba3?q=80&w=900&auto=format&fit=crop"
    "shoe_etnies_marana.jpg"        = "https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=900&auto=format&fit=crop"
    "news_andy_anderson.webp" = "https://seizanomerch.gt.tc/wp-content/uploads/2026/10/maxresdefault_1_0d899396-c3a1-4417-b4a5-ac86d8c77e23-1024x576.webp"
    "news_vans.jpg"           = "https://seizanomerch.gt.tc/wp-content/uploads/2026/10/maxresdefault_f961c099-296a-4605-8132-c3277800039d-1024x576.jpg"
    "news_lawrence.webp"      = "https://seizanomerch.gt.tc/wp-content/uploads/2026/10/maxresdefault_1_62ec3c65-0d52-4153-9180-cb0f824e4a65-1024x576.webp"
}

foreach ($item in $downloads.GetEnumerator()) {
    $targetPath = Join-Path $assetsDir $item.Key
    Write-Host "Mengunduh $($item.Key)..." -NoNewline
    try {
        Invoke-WebRequest -Uri $item.Value -Headers $headers -OutFile $targetPath -TimeoutSec 15
        Write-Host " [OK]" -ForegroundColor Green
    } catch {
        Write-Host " [Gagal: $($_.Exception.Message)]" -ForegroundColor Yellow
    }
}

Write-Host "Selesai! File gambar disimpan di assets/images/" -ForegroundColor Cyan
