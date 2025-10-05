# 🚗 Sigorta Acentesi Yönetim Sistemi

Modern, PWA destekli sigorta acente yönetim sistemi. Kasko ve trafik sigortası teklif alma, müşteri yönetimi ve araç takibi için geliştirilmiştir.

## ✨ Özellikler

### 📱 PWA (Progressive Web App)
- **Offline çalışma** - İnternet olmadan da kullanılabilir
- **Ana ekrana ekleme** - Native app gibi çalışır
- **Push notifications** - Anlık bildirimler
- **Background sync** - Otomatik veri senkronizasyonu

### 🚗 Sigorta Yönetimi
- **Kasko sorgulama** - Tüm sigorta şirketlerinde fiyat karşılaştırması
- **Trafik sigortası** - Hızlı teklif alma
- **Müşteri yönetimi** - CRUD operasyonları
- **Araç takibi** - Araç bilgileri ve geçmiş
- **Poliçe yönetimi** - Poliçe oluşturma ve takip
- **Ödeme takibi** - Ödeme geçmişi ve durumu
- **Raporlama** - Detaylı analiz ve raporlar

### 🎯 Kullanıcı Deneyimi
- **Responsive tasarım** - Mobil ve desktop uyumlu
- **Modern UI** - Tailwind CSS ile şık arayüz
- **Hızlı arama** - Anlık filtreleme
- **Form validasyonu** - Hata kontrolü
- **Bildirim sistemi** - İşlem geri bildirimleri

## 🛠️ Teknoloji Yığını

### Frontend
- **React 19** - Modern UI framework
- **TypeScript** - Tip güvenliği
- **Tailwind CSS** - Utility-first CSS
- **React Router** - Sayfa yönlendirme
- **Heroicons** - İkon kütüphanesi

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **TypeScript** - Tip güvenliği
- **MySQL** - Veritabanı
- **Sequelize** - ORM

### PWA
- **Service Worker** - Offline desteği
- **Web App Manifest** - App metadata
- **Cache API** - Veri önbellekleme
- **Background Sync** - Senkronizasyon

## 🚀 Kurulum

### Gereksinimler
- Node.js 16+ 
- npm veya yarn
- MySQL 8.0+

### Adımlar

1. **Repository'yi klonlayın:**
```bash
git clone https://github.com/kullanici-adi/sigorta-acentesi.git
cd sigorta-acentesi
```

2. **Bağımlılıkları yükleyin:**
```bash
# Ana bağımlılıklar
npm install

# Client bağımlılıkları
cd client
npm install

# Server bağımlılıkları
cd ../server
npm install
```

3. **Veritabanını kurun:**
```bash
# MySQL'de veritabanı oluşturun
mysql -u root -p
CREATE DATABASE sigorta_acentesi;
```

4. **Environment dosyalarını oluşturun:**
```bash
# Server için
cp server/.env.example server/.env

# Client için (gerekirse)
cp client/.env.example client/.env
```

5. **Uygulamayı başlatın:**
```bash
# Development mode
npm run dev

# Veya ayrı ayrı
npm run client  # Frontend (port 3000)
npm run server  # Backend (port 5000)
```

## 📁 Proje Yapısı

```
sigorta-acentesi/
├── client/                 # React Frontend
│   ├── public/            # PWA dosyaları
│   │   ├── manifest.json  # PWA manifest
│   │   ├── sw.js         # Service Worker
│   │   └── offline.html  # Offline sayfası
│   ├── src/
│   │   ├── components/   # React bileşenleri
│   │   ├── pages/        # Sayfa bileşenleri
│   │   ├── hooks/        # Custom hooks
│   │   └── App.tsx       # Ana uygulama
│   └── package.json
├── server/                # Node.js Backend
│   ├── src/
│   │   ├── controllers/  # API controllers
│   │   ├── models/       # Veritabanı modelleri
│   │   ├── routes/       # API routes
│   │   └── config/       # Konfigürasyon
│   └── package.json
├── database/              # Veritabanı şemaları
├── docs/                  # Dokümantasyon
├── .gitignore            # Git ignore
└── README.md             # Bu dosya
```

## 🔧 Geliştirme

### Local Development
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000
- **PWA Test**: Chrome DevTools → Application → Manifest

### PWA Test
```bash
# HTTPS ile test (PWA özellikleri için)
npm run build
npx serve -s build -l 3000
```

### Build
```bash
# Production build
npm run build

# Client build
cd client && npm run build

# Server build
cd server && npm run build
```

## 📱 PWA Özellikleri

### Kurulum
1. Tarayıcıda uygulamayı açın
2. Install prompt'u kabul edin
3. Ana ekrana ekleyin

### Offline Kullanım
- Temel sayfalar cache'de
- Müşteri/araç bilgileri görüntülenebilir
- Bağlantı gelince otomatik senkronize

### Push Notifications
- Yeni teklif bildirimleri
- Ödeme hatırlatmaları
- Sistem güncellemeleri

## 🤝 Katkıda Bulunma

1. Fork yapın
2. Feature branch oluşturun (`git checkout -b feature/amazing-feature`)
3. Commit yapın (`git commit -m 'Add amazing feature'`)
4. Push yapın (`git push origin feature/amazing-feature`)
5. Pull Request oluşturun

## 📄 Lisans

Bu proje MIT lisansı altında lisanslanmıştır. Detaylar için [LICENSE](LICENSE) dosyasına bakın.

## 📞 İletişim

- **Proje Sahibi**: [Adınız]
- **Email**: [email@example.com]
- **GitHub**: [@kullanici-adi](https://github.com/kullanici-adi)

## 🙏 Teşekkürler

- React ekibine
- Tailwind CSS ekibine
- PWA geliştiricilerine
- Açık kaynak topluluğuna

