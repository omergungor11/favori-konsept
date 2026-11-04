# Doğrulama · 4 Kasım 2026

Kapsam: Ziyaretçi sayfayı açar, sinematik bölümleri kaydırır, malzeme ve bakış açısını değiştirir, bir ürünü inceler ve tarayıcıda kalan demo randevu akışını tamamlar. Medya yerel `public/` dosyalarından gelir; randevu için API veya veritabanı bulunmaz.

## Referans karşılaştırması

Aynı tarayıcı motorunda iki viewport kullanıldı. Tüm bölüm yükseklikleri referansla eşleşti. Değerler piksele yuvarlanmıştır; pin katmanları GSAP tarafından üretilir.

| Bölüm | 1440×1000 | 390×844 |
| --- | ---: | ---: |
| Hero | 3000 | 2110 |
| Manifesto | 1600 | 1350 |
| The Stripes | 2506 | 2158 |
| Ring Macro | 2000 | 1688 |
| Ring Photograph | 1800 | 1519 |
| Bracelet | 4100 | 2954 |
| Variants | 2800 | 2363 |
| Inside the Ruby | 3800 | 3207 |
| In the Atelier | 5250 | 4431 |
| Editorial | 2200 | 1857 |
| Heritage | 1600 | 1350 |
| Acquire | 1778 | 1317 |
| Closing Tiger | 3500 | 2954 |
| Toplam belge yüksekliği | 33933 | 27571 |

Referansın ana motoru, yükleyicisi, interlude modülü ve ana CSS dosyası yerel kopyalarla korunmuştur. Ana CSS 307 üst seviye kural içerir. Font, ses, video ve mobil portre dosyaları yereldir.

## Tarayıcı kontrolleri

| Akış | Sonuç / kanıt |
| --- | --- |
| Sayfa | HTTP 200, Next.js sunucu çıktısı ve WebGL açılışı |
| Menü ve koleksiyon | Collection / Acquire bağlantıları ve yatay scroll sahnesi |
| Masaüstü ürün | Stripe adı, fiyatı, özellikleri ve özel randevu geçişi |
| Mobil ürün | The Prowl ürün penceresi, tek sütun düzeni ve Escape sonrası kapanma |
| Randevu | Demo Guest / demo@example.com ile 11 Kasım 2026 öğleden sonra akışı; onaydan sonra name, email ve date alanları boş |
| Malzemeler | Burgundy Enamel ve Full Pavé seçimlerinde aria-pressed ve aktif görünüm değişimi |
| Film | Yerel 1080p MP4, 30.016 saniye, oynatma zamanı ilerliyor, readyState 4 |
| Yakut sürükleme | data-pointer `0.000,-0.000` → `0.670,0.072`, drag sonunda data-dragging=false |
| Yakut klavye | Yön tuşu ile bakış açısı güncelleniyor |
| Atölye sürükleme | data-pointer `0.000,0.000` → `0.550,0.025`, data-render-state=rendering |
| Konsol | Son grafik testinde warn/error kaydı yok |

## Görseller

- [Masaüstü açılış](screenshots/desktop-hero.jpg)
- [Mobil koleksiyon](screenshots/mobile-collection.jpg)
- [Mobil ürün penceresi](screenshots/mobile-product.jpg)
- [Yakut sahnesi](screenshots/desktop-ruby.jpg)
- [Atölye sahnesi](screenshots/desktop-atelier.jpg)

Kontroller tarayıcı viewport emülasyonu ile yapıldı. Fiziksel iOS/Android cihaz testi yapılmadı. Parçacıkların anlık görünümü, adaptif kalite ve ses otomatik oynatımı tarayıcı/GPU koşullarına bağlıdır.
