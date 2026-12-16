# İbrahim Can Düven – Merakın İzinde

Teknoloji, bilim ve insan üzerine merakla düşünen İbrahim Can Düven'in kişisel web sitesi. Projeler, araştırma yazıları, düşünsel çalışmalar ve kişisel öğrenme yolculuğu bu platformda bir araya gelir.

## 1. Teknolojik Altyapı

Proje, modern web teknolojileri kullanılarak oluşturulmuş statik bir web sitesi ve sunucu taraflı işlevlerden oluşur.

**Kullanılan teknolojiler:**
- **Hosting ve dağıtım:** Netlify
- **Sunucu taraflı işlemler:** Netlify Functions
- **Veritabanı:** Netlify Database (PostgreSQL)
- **İçerik yönetimi:** PostgreSQL tabanlı merkezi içerik sistemi
- **Kimlik doğrulama:** Sunucu taraflı yönetici oturumu

Site içerikleri ve yönetici oturumları merkezi PostgreSQL veritabanında saklanır. Böylece içerik yönetimi, statik site dosyalarından bağımsız olarak gerçekleştirilir.

## 2. Veritabanı Yapılandırması

Netlify üzerinde dağıtım yapılmadan önce Netlify Database etkinleştirilmeli ve ilgili veritabanı projeye bağlanmalıdır.

`netlify/database/migrations/` dizininde bulunan SQL geçiş dosyası, veritabanının başlangıç yapılandırmasını gerçekleştirir. İlk kurulum sırasında gerekli tablolar oluşturulur ve sitenin mevcut herkese açık içerikleri başlangıç verisi olarak veritabanına aktarılır.

Yönetici parolası ve veritabanı bağlantı bilgileri kaynak kod içerisinde tutulmaz. Bu bilgiler yalnızca Netlify proje ortam değişkenleri üzerinden yönetilir.

## 3. Yerel Geliştirme Ortamı

Projeyi yerel ortamda çalıştırmak için **Node.js 22.12 veya üzeri** bir sürüm gereklidir. Ayrıca yerel PostgreSQL altyapısı Docker Compose aracılığıyla çalıştırılır.

### Kurulum ve çalıştırma

Proje dizininde aşağıdaki komutlar sırasıyla çalıştırılır:

```bash
npm install
npm run build
docker compose up -d
npm start
```

Kurulum tamamlandıktan sonra web sitesi aşağıdaki yerel adres üzerinden görüntülenebilir:

`http://localhost:3000`

### Ortam değişkenleri

PostgreSQL bağlantı bilgileri ve yönetici hesabına ilişkin yapılandırmalar `.env` dosyası üzerinden okunur.

Gizli bilgiler içeren bu dosya kesinlikle GitHub deposuna eklenmemelidir. Ortam değişkenlerinin doğru tanımlandığından ve yerel veritabanı bağlantısının çalıştığından emin olunmalıdır.

Yerel PostgreSQL verileri, Docker tarafından oluşturulan `portfolio-postgres-data` adlı kalıcı volume içerisinde saklanır. Böylece konteyner yeniden başlatılsa veya durdurulsa bile veritabanı verileri korunur.

## 4. Netlify Dağıtımı (Deployment)

Projenin yayınlanması için öncelikle GitHub deposu Netlify projesine bağlanmalıdır.

Dağıtım yapılandırması `netlify.toml` dosyası üzerinden yönetilir. Bu dosya derleme komutunu ve yayınlanacak dizini tanımlar.

Derleme işlemi sırasında yalnızca tarayıcı tarafında kullanılmasına izin verilen dosyalar `dist/` dizinine aktarılır. Sunucu tarafındaki kodlar, SQL geçiş dosyaları, dokümantasyon ve ortam yapılandırma dosyaları statik yayın paketine dahil edilmez.

### Netlify Functions

Sunucu taraflı işlemler `netlify/functions/` dizininde bulunan Netlify Functions aracılığıyla gerçekleştirilir.

Uygulamanın API uç noktaları şunlardır:

| API Endpoint | İşlev |
|---|---|
| `/api/content` | Site içeriklerinin alınması ve yönetilmesi |
| `/api/login` | Yönetici oturumunun başlatılması |
| `/api/session` | Mevcut yönetici oturumunun doğrulanması |
| `/api/logout` | Yönetici oturumunun sonlandırılması |

Veritabanı şeması ve başlangıç içerikleri `netlify/database/migrations/` dizinindeki SQL geçişleri aracılığıyla oluşturulur.

**Güvenlik gereksinimleri:**

Yönetici parolası, PostgreSQL bağlantı bilgileri ve diğer gizli yapılandırma değerleri GitHub deposunda saklanmamalıdır. Bu bilgiler Netlify ortam değişkenleri üzerinden tanımlanmalı ve yalnızca sunucu tarafında kullanılmalıdır.

## 5. İçerik Yönetimi ve Veri Yedekleme

Web sitesinin yönetim ekranı üzerinden eklenen, düzenlenen veya güncellenen içerikler merkezi PostgreSQL veritabanına kaydedilir.

Bu yapı sayesinde içerik değişikliklerinin uygulanması için her seferinde yeni bir site derlemesi veya dağıtımı yapılması gerekmez. İçerikler, ilgili API uç noktaları üzerinden veritabanından alınarak ziyaretçilere sunulur.

### Veritabanı yedekleme

İçeriklerin güvenliğini ve sürekliliğini sağlamak amacıyla PostgreSQL veritabanının düzenli olarak yedeklenmesi gerekir.

- Netlify Database tarafından desteklenen dışa aktarma ve yedekleme yöntemleri kullanılmalıdır.
- Yedekleme işlemleri düzenli aralıklarla gerçekleştirilmelidir.
- Veritabanı yedekleri, ana veritabanından bağımsız ve güvenli bir ortamda saklanmalıdır.
- Yedeklerin gerektiğinde geri yüklenebildiği periyodik olarak test edilmelidir.

**Önemli:** GitHub deposu uygulamanın kaynak kodunu, Netlify Database ise yönetim ekranından oluşturulan dinamik içerikleri barındırır. Bu iki bileşenin birbirinden bağımsız yedeklenmesi, projenin veri güvenliği açısından önemlidir.
