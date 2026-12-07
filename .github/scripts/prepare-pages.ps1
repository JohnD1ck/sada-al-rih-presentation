$ErrorActionPreference = "Stop"

$repositoryRoot = (Resolve-Path (Join-Path (Join-Path $PSScriptRoot "..") "..")).Path
$distributionDirectory = Join-Path $repositoryRoot "dist"
$outputDirectory = Join-Path $distributionDirectory "pages-ready"
$manifestPath = Join-Path $distributionDirectory ".sada-al-rih-pages-ready-manifest.json"
$manifestFormat = "sada-al-rih-pages-v1"
$runId = [Guid]::NewGuid().ToString("N")
$stagingDirectory = Join-Path $distributionDirectory ".pages-ready-staging-$runId"
$backupDirectory = Join-Path $distributionDirectory ".pages-ready-backup-$runId"
$manifestTemporaryPath = Join-Path $distributionDirectory ".pages-ready-manifest-$runId.tmp"
$manifestBackupPath = Join-Path $distributionDirectory ".pages-ready-manifest-backup-$runId.tmp"
$utf8WithoutBom = [System.Text.UTF8Encoding]::new($false)

$files = @(
  @{ Source = "src/index.html"; Destination = "index.html" },
  @{ Source = "src/styles/main.css"; Destination = "styles/main.css" },
  @{ Source = "src/scripts/main.js"; Destination = "scripts/main.js" },
  @{ Source = "src/data/manuscript.md"; Destination = "data/manuscript.md" },
  @{ Source = "assets/riot/ionia-region.jpg"; Destination = "assets/riot/ionia-region.jpg" },
  @{ Source = "assets/riot/Yasuo_0.jpg"; Destination = "assets/riot/Yasuo_0.jpg" },
  @{ Source = "assets/riot/Yone_0.jpg"; Destination = "assets/riot/Yone_0.jpg" }
)
$expectedFiles = @($files | ForEach-Object { $_.Destination } | Sort-Object)
$expectedDirectories = @("assets", "assets/riot", "data", "scripts", "styles") | Sort-Object
$stagingCreated = $false
$manifestTemporaryCreated = $false

function Get-ArtifactInventory([string]$Directory) {
  $rootItem = Get-Item -LiteralPath $Directory -Force -ErrorAction Stop
  if (-not $rootItem.PSIsContainer -or ($rootItem.Attributes -band [System.IO.FileAttributes]::ReparsePoint)) {
    throw "Artifact path is not a regular directory: $Directory"
  }

  $filePaths = @()
  $directoryPaths = @()
  foreach ($item in Get-ChildItem -LiteralPath $Directory -Force -Recurse -ErrorAction Stop) {
    if ($item.Attributes -band [System.IO.FileAttributes]::ReparsePoint) {
      throw "Artifact contains a link or reparse point: $($item.FullName)"
    }

    $relativePath = $item.FullName.Substring($Directory.Length + 1).Replace("\", "/")
    if ($item.PSIsContainer) {
      $directoryPaths += $relativePath
    } else {
      $filePaths += $relativePath
    }
  }

  [pscustomobject]@{
    Files = @($filePaths | Sort-Object)
    Directories = @($directoryPaths | Sort-Object)
  }
}

function Assert-ArtifactInventory([string]$Directory) {
  $inventory = Get-ArtifactInventory $Directory
  $fileDifferences = @(Compare-Object -ReferenceObject $expectedFiles -DifferenceObject $inventory.Files)
  $directoryDifferences = @(Compare-Object -ReferenceObject $expectedDirectories -DifferenceObject $inventory.Directories)
  if ($fileDifferences.Count -gt 0 -or $directoryDifferences.Count -gt 0) {
    throw "The artifact tree does not exactly match the configured website file allowlist: $Directory"
  }
}

function Get-ArtifactHashes([string]$Directory) {
  $hashes = @{}
  foreach ($relativePath in $expectedFiles) {
    $path = Join-Path $Directory $relativePath
    $hashes[$relativePath] = (Get-FileHash -LiteralPath $path -Algorithm SHA256).Hash.ToUpperInvariant()
  }
  return $hashes
}

function Assert-ArtifactHashes($Actual, $Expected, [string]$Description) {
  foreach ($relativePath in $expectedFiles) {
    if (-not $Actual.ContainsKey($relativePath) -or $Actual[$relativePath] -ne $Expected[$relativePath]) {
      throw "$Description differs from its verified manifest: $relativePath"
    }
  }
}

function Read-ArtifactManifest([string]$Path) {
  $item = Get-Item -LiteralPath $Path -Force -ErrorAction Stop
  if ($item.PSIsContainer -or ($item.Attributes -band [System.IO.FileAttributes]::ReparsePoint)) {
    throw "Artifact manifest is not a regular file: $Path"
  }

  $document = Get-Content -LiteralPath $Path -Raw -Encoding UTF8 | ConvertFrom-Json -ErrorAction Stop
  if ($document.format -cne $manifestFormat) {
    throw "Unrecognized artifact manifest; preserving existing files: $Path"
  }

  $hashes = @{}
  foreach ($entry in @($document.files)) {
    $relativePath = [string]$entry.path
    $hash = [string]$entry.sha256
    if ($expectedFiles -notcontains $relativePath -or $hashes.ContainsKey($relativePath) -or $hash -notmatch "^[A-Fa-f0-9]{64}$") {
      throw "Invalid entry in artifact manifest; preserving existing files: $Path"
    }
    $hashes[$relativePath] = $hash.ToUpperInvariant()
  }

  $differences = @(Compare-Object -ReferenceObject $expectedFiles -DifferenceObject @($hashes.Keys | Sort-Object))
  if ($differences.Count -gt 0) {
    throw "Artifact manifest does not describe the exact allowlist; preserving existing files: $Path"
  }
  return $hashes
}

function Write-ArtifactManifest([string]$Path, $Hashes) {
  $entries = @(
    foreach ($relativePath in $expectedFiles) {
      [pscustomobject]@{
        path = $relativePath
        sha256 = $Hashes[$relativePath]
      }
    }
  )
  $document = [pscustomobject]@{
    format = $manifestFormat
    files = $entries
  }
  $json = ConvertTo-Json -InputObject $document -Depth 4
  [System.IO.File]::WriteAllText($Path, $json, $utf8WithoutBom)
}

New-Item -ItemType Directory -Path $distributionDirectory -Force | Out-Null
foreach ($temporaryPath in @($stagingDirectory, $backupDirectory, $manifestTemporaryPath, $manifestBackupPath)) {
  if (Test-Path -LiteralPath $temporaryPath) {
    throw "Refusing to overwrite an existing temporary path: $temporaryPath"
  }
}

try {
  New-Item -ItemType Directory -Path $stagingDirectory -Force | Out-Null
  $stagingCreated = $true

  foreach ($file in $files) {
    $sourcePath = Join-Path $repositoryRoot $file.Source
    $destinationPath = Join-Path $stagingDirectory $file.Destination
    $destinationParent = Split-Path -Parent $destinationPath

    if (-not (Test-Path -LiteralPath $sourcePath -PathType Leaf)) {
      throw "Required website file is missing: $($file.Source)"
    }

    New-Item -ItemType Directory -Path $destinationParent -Force | Out-Null
    Copy-Item -LiteralPath $sourcePath -Destination $destinationPath

    if ($file.Source -eq "src/styles/main.css") {
      $cssContent = [System.IO.File]::ReadAllText($sourcePath)
      $cssContent = $cssContent.Replace("../../assets/riot/", "../assets/riot/")
      [System.IO.File]::WriteAllText($destinationPath, $cssContent, $utf8WithoutBom)
    }
  }

  Assert-ArtifactInventory $stagingDirectory
  $stagedHashes = Get-ArtifactHashes $stagingDirectory
  $sourceManuscriptHash = (Get-FileHash -LiteralPath (Join-Path $repositoryRoot "src/data/manuscript.md") -Algorithm SHA256).Hash.ToUpperInvariant()
  if ($stagedHashes["data/manuscript.md"] -ne $sourceManuscriptHash) {
    throw "The staged manuscript differs from the source manuscript."
  }

  $existingManifestHashes = $null
  if (Test-Path -LiteralPath $manifestPath) {
    $existingManifestHashes = Read-ArtifactManifest $manifestPath
  }

  $existingArtifactMatches = $false
  if (Test-Path -LiteralPath $outputDirectory) {
    Assert-ArtifactInventory $outputDirectory
    $existingHashes = Get-ArtifactHashes $outputDirectory
    if ($null -ne $existingManifestHashes) {
      Assert-ArtifactHashes $existingHashes $existingManifestHashes "Existing dist/pages-ready"
    } else {
      Assert-ArtifactHashes $existingHashes $stagedHashes "Unmarked dist/pages-ready"
    }
    $existingArtifactMatches = $true
  }

  Write-ArtifactManifest $manifestTemporaryPath $stagedHashes
  $manifestTemporaryCreated = $true

  if ($existingArtifactMatches) {
    $existingHashes = Get-ArtifactHashes $outputDirectory
    $sameAsStaged = $true
    foreach ($relativePath in $expectedFiles) {
      if ($existingHashes[$relativePath] -ne $stagedHashes[$relativePath]) {
        $sameAsStaged = $false
        break
      }
    }

    if ($sameAsStaged) {
      if ($null -eq $existingManifestHashes) {
        Move-Item -LiteralPath $manifestTemporaryPath -Destination $manifestPath
        $manifestTemporaryCreated = $false
      }
      Write-Output "Existing dist/pages-ready exactly matches the freshly validated artifact; preserved and verified it."
      return
    }
  }

  $outputBackedUp = $false
  $newOutputInstalled = $false
  $manifestBackedUp = $false
  $newManifestInstalled = $false
  try {
    if ($existingArtifactMatches) {
      Move-Item -LiteralPath $outputDirectory -Destination $backupDirectory
      $outputBackedUp = $true
    }

    Move-Item -LiteralPath $stagingDirectory -Destination $outputDirectory
    $stagingCreated = $false
    $newOutputInstalled = $true

    if (Test-Path -LiteralPath $manifestPath) {
      Move-Item -LiteralPath $manifestPath -Destination $manifestBackupPath
      $manifestBackedUp = $true
    }
    Move-Item -LiteralPath $manifestTemporaryPath -Destination $manifestPath
    $manifestTemporaryCreated = $false
    $newManifestInstalled = $true
  } catch {
    $rollbackErrors = @()
    try {
      if ($newManifestInstalled -and (Test-Path -LiteralPath $manifestPath)) {
        Remove-Item -LiteralPath $manifestPath -Force
      }
      if ($manifestBackedUp -and (Test-Path -LiteralPath $manifestBackupPath)) {
        Move-Item -LiteralPath $manifestBackupPath -Destination $manifestPath
      }
    } catch {
      $rollbackErrors += "Manifest rollback failed: $($_.Exception.Message)"
    }

    try {
      if ($newOutputInstalled -and (Test-Path -LiteralPath $outputDirectory)) {
        Assert-ArtifactInventory $outputDirectory
        Assert-ArtifactHashes (Get-ArtifactHashes $outputDirectory) $stagedHashes "New artifact during rollback"
        Remove-Item -LiteralPath $outputDirectory -Recurse -Force
      }
      if ($outputBackedUp -and (Test-Path -LiteralPath $backupDirectory) -and -not (Test-Path -LiteralPath $outputDirectory)) {
        Move-Item -LiteralPath $backupDirectory -Destination $outputDirectory
      }
    } catch {
      $rollbackErrors += "Artifact rollback failed: $($_.Exception.Message)"
    }

    if ($rollbackErrors.Count -gt 0) {
      throw "Artifact replacement failed and rollback was incomplete. Preserve and inspect dist before continuing. $($rollbackErrors -join '; ')"
    }
    throw
  }

  foreach ($generatedBackup in @($backupDirectory, $manifestBackupPath)) {
    if (Test-Path -LiteralPath $generatedBackup) {
      try {
        Remove-Item -LiteralPath $generatedBackup -Recurse -Force
      } catch {
        Write-Warning "Verified old artifact backup was retained at $generatedBackup"
      }
    }
  }

  Write-Output "Prepared and validated Pages artifact at $outputDirectory"
  Write-Output "Included files:"
  $expectedFiles | ForEach-Object { Write-Output "  $_" }
  Write-Output "Manuscript SHA-256: $sourceManuscriptHash"
} finally {
  if ($stagingCreated -and (Test-Path -LiteralPath $stagingDirectory)) {
    Remove-Item -LiteralPath $stagingDirectory -Recurse -Force
  }
  if ($manifestTemporaryCreated -and (Test-Path -LiteralPath $manifestTemporaryPath)) {
    Remove-Item -LiteralPath $manifestTemporaryPath -Force
  }
}
