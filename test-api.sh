# CDNZero API - cURL Commands
# Copy dan paste command di bawah ini ke terminal Windows (PowerShell atau CMD)

# ========================================
# 1. UPLOAD GAMBAR
# ========================================
# Ganti 'gambar.jpg' dengan path file Anda

# PowerShell:
curl.exe -X POST http://localhost:3000/api/upload -F "file=@gambar.jpg"

# CMD:
curl -X POST http://localhost:3000/api/upload -F "file=@gambar.jpg"


# ========================================
# 2. UPLOAD dengan path lengkap
# ========================================

# PowerShell:
curl.exe -X POST http://localhost:3000/api/upload -F "file=@C:\Users\HP\Pictures\foto.jpg"

# CMD:
curl -X POST http://localhost:3000/api/upload -F "file=@C:\Users\HP\Pictures\foto.jpg"


# ========================================
# 3. GET INFO FILE
# ========================================
# Ganti 'aB3xK9mZ' dengan ID dari hasil upload

# PowerShell:
curl.exe http://localhost:3000/api/upload?id=aB3xK9mZ

# CMD:
curl http://localhost:3000/api/upload?id=aB3xK9mZ


# ========================================
# 4. TEST ERROR - File tidak ditemukan
# ========================================

curl http://localhost:3000/api/upload?id=invalid123


# ========================================
# 5. TEST ERROR - Tidak ada file
# ========================================

curl -X POST http://localhost:3000/api/upload


# ========================================
# CONTOH RESPONSE SUKSES
# ========================================
# {
#   "success": true,
#   "data": {
#     "id": "aB3xK9mZ",
#     "url": "http://localhost:3000/uploads/images/aB3xK9mZ.jpg",
#     "direct_url": "http://localhost:3000/uploads/images/aB3xK9mZ.jpg",
#     "view_url": "http://localhost:3000/api/upload?id=aB3xK9mZ",
#     "filename": "aB3xK9mZ.jpg",
#     "original_name": "foto.jpg",
#     "size": 204800,
#     "width": 1920,
#     "height": 1080,
#     "mime_type": "image/jpeg",
#     "uploaded_at": "2025-06-01T10:30:00.000Z"
#   }
# }
