@echo off
echo ====================================================
echo  Creating AppsGeyser-ready ZIP file...
echo ====================================================
powershell -Command "$ProgressPreference = 'SilentlyContinue'; $files = Get-ChildItem -Path . -File | Where-Object { $_.Name -ne 'app-ready-for-appsgeyser.zip' -and $_.Name -ne 'DOUBLE_CLICK_TO_CREATE_ZIP.bat' }; Compress-Archive -Path $files.FullName -DestinationPath 'app-ready-for-appsgeyser.zip' -Force"
echo.
echo [DONE] File created: app-ready-for-appsgeyser.zip (Includes index.html + admin.html)
echo Upload 'app-ready-for-appsgeyser.zip' directly to AppsGeyser!
echo ====================================================
pause
