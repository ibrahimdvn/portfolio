# İbrahim Can Düven Portfolio

Kişisel portfolyo sitesi. Uygulama sunucusu Node.js kullanır; içerik ve yönetici oturumları PostgreSQL'de saklanır.

## Gereksinimler

- Node.js 22 veya üzeri
- Docker Desktop, PostgreSQL 17 container'ını çalıştırmak için

## İlk kurulum

1. `.env.example` dosyasını `.env` adıyla kopyala.
2. `.env` içinde `PGPASSWORD`, `ADMIN_USERNAME` ve `ADMIN_PASSWORD` değerlerini değiştir. Yönetici parolasını uzun ve benzersiz seç.
3. Bağımlılıkları kur:

```sh
npm install
```

4. PostgreSQL container'ını başlat, bağlantıyı bekle ve şema geçişlerini uygula:

```sh
npm run db:setup
npm run db:status
```

5. Uygulamayı başlat:

```sh
npm start
```

Site `http://localhost:3000` adresinde açılır. Uygulama başlarken PostgreSQL bağlantısını kontrol eder ve bekleyen migration'ları çalıştırır. Veritabanına bağlanamazsa uygulama dosya yedeğine geçmez, hata ile durur.

İlk yönetici girişi sırasında `.env` içindeki yönetici bilgileri parola özetiyle `admin_credentials` tablosuna eklenir. Projeler, notlar ve podcast bölümleri `site_content` JSONB alanında tutulur.

## Veritabanı yönetimi

Migration dosyaları `db/migrations/` dizinindedir. Uygulama migration'ları adlarına göre sıralı uygular ve `app_migrations` tablosuna kaydeder. Uygulanmış migration dosyalarını değiştirme; yeni değişiklikler için yeni SQL dosyası ekle.

PostgreSQL verileri `portfolio-postgres-data` adlı Docker volume'unda kalıcıdır. Container'ı durdurup başlatmak verileri silmez:

```sh
docker compose stop postgres
docker compose start postgres
```

Veritabanı yedeği al:

```sh
docker compose exec -T postgres pg_dump -U portfolio_app -d ibrahim_can_duven_site > portfolio-backup.sql
```

Yedek dosyasını güvenli sakla ve Git'e ekleme. Parolaları, `.env` dosyasını veya veritabanı yedeklerini depoya koyma.

## Derleme

```sh
npm run build
```

Üretilen statik dosyalar `dist/` dizinine yazılır. Dinamik içerik ve yönetici işlemleri için uygulama sunucusunun ve PostgreSQL'in birlikte çalışması gerekir.
