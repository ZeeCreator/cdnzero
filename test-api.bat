@echo off
REM ========================================
REM CDNZero API - Windows cURL Commands
REM ========================================

echo.
echo ========================================
echo  CDNZero API - cURL Test Commands
echo ========================================
echo.

REM Set your API base URL
set API_URL=http://localhost:3000

echo [1] UPLOAD - Upload gambar
echo ========================================
echo.
REM Ganti 'gambar.jpg' dengan path file gambar Anda
curl -X POST %API_URL%/api/upload ^
  -F "file=@gambar.jpg"
echo.
echo.

echo [2] GET INFO - Ambil info file berdasarkan ID
echo ========================================
echo.
REM Ganti 'aB3xK9mZ' dengan file ID yang didapat dari upload
curl %API_URL%/api/upload?id=aB3xK9mZ
echo.
echo.

echo [3] UPLOAD dengan path lengkap
echo ========================================
echo.
REM Contoh dengan path lengkap file
REM curl -X POST %API_URL%/api/upload ^
REM   -F "file=@C:\Users\HP\Pictures\foto.jpg"
echo.
echo.

echo [4] Test koneksi API
echo ========================================
echo.
curl %API_URL%/api/upload
echo.
echo.

echo Selesai!
pause
