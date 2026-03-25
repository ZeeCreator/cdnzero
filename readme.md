# CDNZero

CDNZero adalah REST API untuk upload file (khususnya gambar) dengan fungsi serupa seperti imgbb.com. Dibangun menggunakan Express.js dan Multer, mendukung deployment di berbagai platform seperti Vercel, Netlify, atau server tradisional.

## Fitur

- 🚀 Upload gambar dengan REST API
- 🖼️ Support format: JPEG, PNG, GIF, WebP
- 📦 Maksimal ukuran file: 10MB
- 🔒 Rate limiting (50 upload/IP/jam)
- 💾 Penyimpanan metadata ke JSON database
- 🌐 CORS enabled untuk akses dari berbagai domain
- ☁️ Serverless-compatible (Vercel, Netlify)

## Prasyarat

- Node.js >= 18.0.0
- npm atau yarn

## Instalasi

```bash
# Clone repository
git clone <repository-url>
cd cdnzero

# Install dependencies
npm install
```

## Menjalankan Server

### Development Mode

```bash
npm run dev
```

Server akan berjalan di `http://localhost:3000` dan auto-reload saat ada perubahan file.

### Production Mode

```bash
npm start
```

## API Endpoint

### 1. Upload File

**Endpoint:** `POST /api/upload`

**Content-Type:** `multipart/form-data`

**Parameter:**
| Nama | Tipe | Deskripsi |
|------|------|-----------|
| `file` | File | File gambar yang akan diupload |

**Contoh Request (cURL):**
```bash
curl -X POST http://localhost:3000/api/upload \
  -F "file=@/path/to/your/image.png"
```

**Contoh Request (PowerShell):**
```powershell
curl.exe -X POST http://localhost:3000/api/upload \
  -F "file=@C:\Users\HP\Pictures\Wallpaper\gambar.png"
```

**Response Sukses:**
```json
{
  "success": true,
  "data": {
    "id": "abc12345",
    "url": "http://localhost:3000/uploads/images/abc12345.png",
    "direct_url": "http://localhost:3000/uploads/images/abc12345.png",
    "view_url": "http://localhost:3000/api/upload?id=abc12345",
    "filename": "abc12345.png",
    "original_name": "gambar.png",
    "size": 102400,
    "width": 1920,
    "height": 1080,
    "mime_type": "image/png",
    "uploaded_at": "2026-03-26T10:00:00.000Z"
  }
}
```

**Response Error:**
```json
{
  "success": false,
  "error": "Terjadi kesalahan saat upload"
}
```

### 2. Get File Info

**Endpoint:** `GET /api/upload?id={file_id}`

**Parameter:**
| Nama | Tipe | Deskripsi |
|------|------|-----------|
| `id` | String | ID file yang diupload |

**Contoh Request:**
```bash
curl http://localhost:3000/api/upload?id=abc12345
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "abc12345",
    "url": "http://localhost:3000/uploads/images/abc12345.png",
    "direct_url": "http://localhost:3000/uploads/images/abc12345.png",
    "view_url": "http://localhost:3000/api/upload?id=abc12345",
    "filename": "abc12345.png",
    "original_name": "gambar.png",
    "size": 102400,
    "width": 1920,
    "height": 1080,
    "mime_type": "image/png",
    "uploaded_at": "2026-03-26T10:00:00.000Z"
  }
}
```

## URL yang Dihasilkan

Setelah upload berhasil, Anda akan mendapatkan beberapa URL:

| URL | Deskripsi |
|-----|-----------|
| `url` / `direct_url` | URL langsung ke file gambar |
| `view_url` | URL endpoint untuk info file |
| `id` | ID unik file untuk referensi |

## Konfigurasi

Edit file `config/config.js` untuk menyesuaikan:

```javascript
const config = {
  baseUrl: 'http://localhost:3000',        // Base URL server
  uploadDir: './uploads/images',           // Direktori upload
  allowedTypes: ['image/jpeg', 'image/png', 'image/gif', 'image/webp'], // Format yang diizinkan
  maxSize: 10 * 1024 * 1024,               // Max size 10MB
  dbPath: './data/uploads.json',           // Path database
  rateLimit: {
    maxUploads: 50,                        // Max upload per IP
    windowMs: 60 * 60 * 1000               // Window time (1 jam)
  }
};
```

## Deployment

### Vercel

```bash
npm install -g vercel
vercel
```

### Netlify

```bash
npm install -g netlify-cli
netlify deploy
```

### Server Tradisional

```bash
npm install
npm start
```

Pastikan environment variable `PORT` dan `BASE_URL` diset sesuai kebutuhan.

## Struktur Folder

```
cdnzero/
├── api/
│   ├── index.js          # Entry point API
│   └── upload.js         # Handler upload endpoint
├── config/
│   └── config.js         # Konfigurasi aplikasi
├── lib/
│   ├── Database.js       # Database helper
│   ├── Response.js       # Response formatter
│   └── Uploader.js       # Upload utility functions
├── public/               # Frontend static files
├── uploads/              # Uploaded files storage
├── data/                 # Database JSON storage
├── server.js             # Express server
└── package.json
```

## Testing

Gunakan script yang tersedia:

**Windows:**
```bash
test-api.bat
```

**Linux/Mac:**
```bash
./test-api.sh
```

Atau gunakan cURL manual seperti contoh di atas.

## License

MIT

---

**Dibuat dengan ❤️ menggunakan Express.js**
