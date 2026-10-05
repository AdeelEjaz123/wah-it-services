@echo off
echo Allowing TCP port 3000 from your local network only.
powershell.exe -NoProfile -Command "$ErrorActionPreference = 'Stop'; try { $name = 'WahIT-LocalWebsite-3000'; if (Get-NetFirewallRule -Name $name -ErrorAction SilentlyContinue) { Enable-NetFirewallRule -Name $name } else { New-NetFirewallRule -Name $name -DisplayName 'Wah IT website - local network only' -Direction Inbound -Action Allow -Protocol TCP -LocalPort 3000 -RemoteAddress LocalSubnet -Profile Any | Out-Null }; Write-Host 'Local network access enabled.' } catch { Write-Host 'Setup failed. Right-click this file and select Run as administrator.'; Write-Host $_.Exception.Message; exit 1 }"
if errorlevel 1 (
    pause
    exit /b 1
)
pause
