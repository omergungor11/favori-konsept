# favori-konsept · TIGRIS

[TIGRIS — Loro Labs](https://tigris.lorolabs.ai/) deneyiminin Next.js App Router ve TypeScript ile hazırlanmış konsept aktarımı.

![TIGRIS](docs/screenshots/desktop-hero.jpg)

## Çalıştırma

Node.js 20.9 veya üzeri gerekir. Ortam değişkeni ya da harici servis kurulumu gerekmez.

```bash
npm ci
npm run dev
```

Önizleme: [http://localhost:3127](http://localhost:3127). Port, diğer konsept projeleriyle çakışmaması için sabittir.

```bash
npm run typecheck
npm run build
npm start
```

## Deneyim

- Kaplan → yüzük parçacık dönüşümü ve açılış animasyonu.
- Kaydırmaya bağlı manifesto, yatay koleksiyon ve makro yüzük sahnesi.
- Fotoğraf geçişleri, The Prowl bileklik bölümü ve üç malzeme seçimi.
- Sürükleme ve yön tuşlarıyla kontrol edilen yakut ve elmas sahneleri.
- The Hunt editoryali, yerel 30 saniyelik film ve Heritage bölümü.
- Altı ürünün detay pencereleri ve demo özel randevu akışı.
- Kapanış kaplanı, etkileşimli footer, sesler ve kurulum ekranı.
- Mobil portre görselleri, safe-area stilleri ve azaltılmış hareket/WebGL fallback davranışı.

Randevu formu referanstaki gibi bir demodur; rezervasyon göndermez. Tamamlandığında iletişim alanları temizlenir. Çerez tercihi tarayıcıda saklanır; orijinal analitik ve reklam takip betiği bu projeye eklenmemiştir.

## Yapı

```text
src/app/                         Next.js sayfası, layout ve çalışma stilleri
src/components/sections/         React olarak oluşturulmuş sayfa bölümleri
src/components/ExperienceDialogs.tsx
                                 Ürün, randevu, film ve kurulum pencereleri
src/components/ExperienceRuntime.tsx
                                 Sinematik motorun hydration sonrası yüklenmesi
public/assets/                   Yerel görseller ve referansın yayımlanmış motor/stil dosyaları
public/fonts/                    Bodoni Moda ve Space Grotesk
public/audio/                    Müzik ve etkileşim sesleri
public/video/                    720p / 1080p film
docs/                            Doğrulama notları ve ekran görüntüleri
```

Görsel ve hareket sadakati için referansın yayımlanmış WebGL/GSAP/Lenis motoru, stil dosyaları ve medya varlıkları yerel olarak korunmuştur. Sayfa ve pencereler React sunucu bileşenleridir; motor bu bileşenlerin sabit DOM hedeflerini kullanır. Bir bölümün kimliği veya sınıfı değiştirildiğinde motorun seçicileri de dikkate alınmalıdır. Motor, orijinal projenin düzenlenebilir kaynak deposu değil, yayımlanmış derleme dosyalarıdır.

## Doğrulama

Production build ve TypeScript kontrolü geçti. Referans ile 1440×1000 masaüstü ve 390×844 mobil viewport ölçülerinde tüm bölüm yükseklikleri karşılaştırıldı. Ürün penceresi, demo randevu, film, malzeme seçimleri ve iki grafik sahnesinin sürükleme davranışı tarayıcıda doğrulandı.

Ayrıntılar: [Doğrulama notları](docs/verification.md).

## Kaynak

Orijinal tasarım, marka, metin, sinematik motor ve medya: [Loro Labs / TIGRIS](https://tigris.lorolabs.ai/). Kaynak atıfları deneyim içinde korunmuştur. Bu depo bağımsız bir konsept aktarımıdır; orijinal çalışma üzerindeki hakları devretmez.
