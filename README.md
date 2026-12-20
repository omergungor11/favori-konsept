# ORSA

ORSA, kurgusal bir yüksek mücevher markası için hazırlanmış sinematik web deneyimi konseptidir (Next.js App Router, TypeScript). Düzen ve hareket, benzer bir sinematik mücevher sitesinin incelenmesinden esinlendi. Marka, isimler, görseller ve metinler kurgusaldır; veri toplanmaz.

## Çalıştırma

Node.js 20.9 veya üzeri gerekir. Ortam değişkeni ya da harici servis kurulumu gerekmez.

```bash
npm ci
npm run dev
```

Önizleme: [http://localhost:3127](http://localhost:3127).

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

Randevu formu bir demodur; rezervasyon göndermez, veri toplanmaz ve analitik ya da reklam takip betiği yoktur.

## Yapı

```text
src/app/                         Next.js sayfası ve layout
src/components/sections/         React olarak oluşturulmuş sayfa bölümleri
src/components/ExperienceDialogs.tsx
                                 Ürün, randevu, film ve kurulum pencereleri
src/components/ExperienceRuntime.tsx
                                 Sinematik motorun hydration sonrası yüklenmesi
public/assets/                   Yerel görseller ve yayımlanmış motor/stil dosyaları
public/fonts/                    Bodoni Moda ve Space Grotesk
public/audio/                    Müzik ve etkileşim sesleri
public/video/                    720p / 1080p film
```

Motor, düzenlenebilir kaynak değil yayımlanmış derleme dosyalarıdır. Bir bölümün kimliği veya sınıfı değiştirildiğinde motorun seçicileri de dikkate alınmalıdır.
