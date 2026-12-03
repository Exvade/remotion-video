$ErrorActionPreference = 'Stop'
$out = Join-Path $PSScriptRoot '../../public/brands/danova-digital/images/ai-ultron'
New-Item -ItemType Directory -Force -Path $out | Out-Null

$items = @(
  @{name='tony-stark-rdj-2008'; title='File:Robert Downey Jr-2008.JPG'; group='Tony Stark / pemeran'},
  @{name='tony-stark-rdj-iron-man-3'; title='File:Robert Downey Jr avp Iron Man 3 Paris.jpg'; group='Tony Stark / pemeran'},
  @{name='tony-stark-iron-man-panel'; title='File:Iron Man 2 Comic-Con Panel.jpg'; group='Tony Stark / pemeran'},
  @{name='iron-man-armor-nycc'; title='File:2023 NYCC Cosplay of Iron Man 01.jpg'; group='Iron Man / kostum nyata'},
  @{name='iron-man-armor-sdcc'; title='File:SDCC 2012 - Iron Man (7573609494).jpg'; group='Iron Man / kostum nyata'},
  @{name='iron-man-hulkbuster'; title='File:2015 Vermont Comic Con Cosplay of Iron Man Hulkbuster Armor.jpg'; group='Iron Man / kostum nyata'},
  @{name='ultron-cosplay-dragoncon'; title='File:Cosplay Ultron Dragon Con 2013.jpg'; group='Ultron / kostum nyata'},
  @{name='ultron-cosplay-nycc'; title='File:NYCC 2014 - Ultron (15500790262).jpg'; group='Ultron / kostum nyata'},
  @{name='ultron-cosplay-comiccon'; title='File:Ultron Cosplayer at the 2022 Comic-Con International.jpg'; group='Ultron / kostum nyata'},
  @{name='avengers-age-of-ultron-panel'; title='File:Avengers Age of Ultron SDCC 2014 panel.jpg'; group='Age of Ultron / pemeran'},
  @{name='avengers-age-of-ultron-panel-2'; title='File:SDCC 2014 Avengers Age of Ultron panel.jpg'; group='Age of Ultron / pemeran'},
  @{name='vision-cosplay'; title='File:Dragon Con 2015 - Vision (21914705011).jpg'; group='Vision / kostum nyata'},
  @{name='neural-network-model'; title='File:Simplified neural network model example.png'; group='Neural network / diagram'}
)

$manifest = @()
foreach ($item in $items) {
  $url = 'https://commons.wikimedia.org/w/api.php?action=query&prop=imageinfo&iiprop=url%7Cextmetadata%7Csize&iiurlwidth=1600&format=json&titles=' + [uri]::EscapeDataString($item.title)
  $json = & curl.exe -fsSL --retry 3 --retry-delay 2 -A 'RemotionAssetResearch/1.0' $url
  if ($LASTEXITCODE -ne 0) { Write-Warning "API gagal: $($item.title)"; continue }
  try { $data = ($json | Out-String | ConvertFrom-Json) } catch { Write-Warning "JSON gagal: $($item.title)"; continue }
  $page = $data.query.pages.PSObject.Properties.Value | Select-Object -First 1
  if (-not $page.imageinfo) { Write-Warning "Tidak ada gambar: $($item.title)"; continue }
  $info = $page.imageinfo[0]
  $sourceUrl = if ($info.thumburl) { $info.thumburl } else { $info.url }
  $ext = [IO.Path]::GetExtension(($info.url -split '\?')[0]).ToLowerInvariant()
  if ($ext -notin @('.jpg','.jpeg','.png','.webp')) { Write-Warning "Format dilewati: $($item.title)"; continue }
  $file = "$($item.name)$ext"
  & curl.exe -fsSL --retry 3 --retry-delay 2 -A 'RemotionAssetResearch/1.0' -o (Join-Path $out $file) $sourceUrl
  if ($LASTEXITCODE -ne 0) { Write-Warning "Unduhan gagal: $file"; continue }
  $manifest += [pscustomobject]@{file=$file; group=$item.group; source=$info.descriptionurl; imageUrl=$sourceUrl; artist=$info.extmetadata.Artist.value; license=$info.extmetadata.LicenseShortName.value; licenseUrl=$info.extmetadata.LicenseUrl.value}
  Write-Output $file
  Start-Sleep -Milliseconds 800
}
$manifest | ConvertTo-Json -Depth 4 | Set-Content -Encoding utf8 (Join-Path $out 'sources.json')
