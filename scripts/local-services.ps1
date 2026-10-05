param(
    [Parameter(Mandatory = $true)]
    [ValidateSet('start', 'stop')][string]$Action,
    [Parameter(Mandatory = $true)]
    [ValidateSet('frontend', 'backend', 'all')][string]$Service
)

$ErrorActionPreference = 'Stop'
$projectRoot = Split-Path $PSScriptRoot -Parent
$runtimeDirectory = Join-Path $projectRoot '.tools'
New-Item -ItemType Directory -Path $runtimeDirectory -Force | Out-Null
$services = if ($Service -eq 'all') {
    if ($Action -eq 'start') { @('backend', 'frontend') } else { @('frontend', 'backend') }
} else { @($Service) }

try {
    foreach ($name in $services) {
        if ($Action -eq 'start' -and $name -eq 'backend') {
            Write-Host 'Backend: live Firebase Authentication and Cloud Firestore (managed by Google).'
            Write-Host 'No local backend is required. Stopping this website does not delete cloud data.'
            continue
        }
        $statePath = Join-Path $runtimeDirectory "$name-process.json"
        $running = $null
        if (Test-Path -LiteralPath $statePath) {
            $state = Get-Content -LiteralPath $statePath -Raw | ConvertFrom-Json
            $candidate = Get-Process -Id $state.Id -ErrorAction SilentlyContinue
            if ($candidate -and $candidate.StartTime.ToUniversalTime().Ticks.ToString() -eq $state.StartTicks) {
                $running = $candidate
            } else {
                Remove-Item -LiteralPath $statePath
            }
        }

        if ($Action -eq 'stop') {
            if ($running) {
                & taskkill.exe /PID $running.Id /T /F | Out-Null
                if ($LASTEXITCODE -ne 0) { throw "Could not stop $name (PID $($running.Id))." }
                Remove-Item -LiteralPath $statePath
                Write-Host "Stopped $name."
            } else {
                Write-Host "No $name process started by these scripts is running."
            }
            continue
        }

        if ($running) {
            if ($state.Mode -eq 'live') {
                Write-Host "$name is already running with live Firebase (PID $($running.Id))."
                continue
            }
            Write-Host 'Restarting frontend to use live Firebase.'
            & taskkill.exe /PID $running.Id /T /F | Out-Null
            if ($LASTEXITCODE -ne 0) { throw 'Could not stop the previous frontend.' }
            $running.WaitForExit()
            Remove-Item -LiteralPath $statePath
        }
        if (-not (Get-Command npm.cmd -ErrorAction SilentlyContinue)) {
            throw 'Install Node.js 22.12+ and reopen this window so npm is on PATH.'
        }
        if (-not (Test-Path (Join-Path $projectRoot 'node_modules'))) {
            throw 'Dependencies are missing. Run npm.cmd ci in the project folder first.'
        }
        $npmScript = 'dev'
        $command = '/d /s /c "npm.cmd run ' + $npmScript + ' > .tools\' + $name + '.log 2>&1"'
        $process = Start-Process -FilePath $env:ComSpec -ArgumentList $command -WorkingDirectory $projectRoot -WindowStyle Hidden -PassThru
        $startTicks = $process.StartTime.ToUniversalTime().Ticks.ToString()
        @{ Id = $process.Id; StartTicks = $startTicks; Mode = 'live' } | ConvertTo-Json | Set-Content -LiteralPath $statePath
        Start-Sleep -Seconds 2
        $process.Refresh()
        if ($process.HasExited) {
            Remove-Item -LiteralPath $statePath
            throw "$name exited during startup. See .tools\$name.log for details."
        }
        Write-Host "Started $name (PID $($process.Id)). Log: .tools\$name.log"
        Write-Host 'Frontend: http://127.0.0.1:3000/ - LIVE Firebase'
        Write-Host 'Other devices on your network: use this computer IPv4 address with port 3000 (see .tools\frontend.log).'
    }
} catch {
    Write-Host $_.Exception.Message -ForegroundColor Red
    exit 1
}
