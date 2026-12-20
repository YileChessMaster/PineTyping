param(
    [Parameter(Mandatory)][string]$WebViewSdk,
    [Parameter(Mandatory)][string]$MakeNsis
)

$ErrorActionPreference = 'Stop'
$WebViewSdk = (Resolve-Path -LiteralPath $WebViewSdk).Path
$MakeNsis = (Resolve-Path -LiteralPath $MakeNsis).Path
$compiler = Join-Path $env:WINDIR 'Microsoft.NET\Framework64\v4.0.30319\csc.exe'
$managed = Join-Path $WebViewSdk 'lib\net462'
$tempRoot = (Resolve-Path -LiteralPath ([IO.Path]::GetTempPath())).Path
$stage = Join-Path $tempRoot ("PineTyping-build-" + [guid]::NewGuid())
$release = Join-Path $PSScriptRoot 'release'
$output = Join-Path $release 'PineTyping-Setup-1.5.0-x64.exe'

New-Item -ItemType Directory -Force $release,(Join-Path $stage 'practice\assets') | Out-Null
Push-Location $PSScriptRoot
try {
    $core = Join-Path $managed 'Microsoft.Web.WebView2.Core.dll'
    $winForms = Join-Path $managed 'Microsoft.Web.WebView2.WinForms.dll'
    $compilerArgs = @('/nologo', '/target:winexe', '/platform:x64', '/codepage:65001',
        "/out:$stage\PineTyping.exe", '/win32icon:assets\pine.ico',
        "/reference:$core", "/reference:$winForms", 'Desktop.cs')
    & $compiler @compilerArgs
    if ($LASTEXITCODE -ne 0) { throw "C# compilation failed ($LASTEXITCODE)." }

    Copy-Item -LiteralPath $core,$winForms,(Join-Path $WebViewSdk 'runtimes\win-x64\native\WebView2Loader.dll') -Destination $stage
    Copy-Item -LiteralPath (Join-Path $WebViewSdk 'LICENSE.txt') -Destination (Join-Path $stage 'WebView2-LICENSE.txt')
    Copy-Item -LiteralPath index.html,app.css,app.js -Destination (Join-Path $stage 'practice')
    Copy-Item -LiteralPath assets\forest.webp,assets\boy.webp -Destination (Join-Path $stage 'practice\assets')

    & $MakeNsis /V2 /INPUTCHARSET UTF8 "/DPINE_STAGE=$stage" "/DPINE_OUTPUT=$output" installer.nsi
    if ($LASTEXITCODE -ne 0) { throw "Installer compilation failed ($LASTEXITCODE)." }
    Get-Item -LiteralPath $output
}
finally {
    Pop-Location
    $resolved = (Resolve-Path -LiteralPath $stage).Path
    if ($resolved -eq $stage -and (Split-Path -Parent $resolved) -eq $tempRoot) {
        Remove-Item -LiteralPath $resolved -Recurse -Force
    }
}
