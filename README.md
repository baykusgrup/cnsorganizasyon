# CNS Organizasyon — Web Sitesi

`cnsorganizasyon` yedeğindeki marka görselleri (logo, kartvizit, tasarım mockup'ı) ve
iletişim bilgilerinden yola çıkılarak hazırlanmış, Vercel'de yayınlanabilen statik
tanıtım sitesi.

## İçerik

- **Duyurular** — hizmetlere genel bakış ve hızlı aksiyonlar
- **Öne çıkanlar** — Neler Yaptık / Etkinlik Takvimi / Kimiz ki Biz kartları
- **Ne Yaparız** — Düğün & Nişan, Kına Gecesi, Kurumsal Etkinlikler, Açılış & Lansman, Bar Show & Sahne, Özel Organizasyon
- **Etkinlikler (Ne Yaptık)** — örnek organizasyon türleri
- **Biz Kimiz** — firma tanıtımı
- **Kayıt Formu / İletişim** — form (e-posta istemcisi üzerinden `mailto:` ile gönderim) + iletişim bilgileri
- **Footer** — adres, telefon, e-posta, sosyal medya

## İletişim Bilgileri (yedekten)

- **Firma:** CNS Organizasyon
- **Yetkili:** Cansu Çiftçi
- **Telefon:** 0554 493 15 51 / 0242 244 42 57
- **E-posta:** cnnsss@windowslive.com
- **Adres:** Muratpaşa Mh. Şarampol Cd. Karadeniz İşhanı No: 108, Muratpaşa / Antalya
- **Facebook:** https://www.facebook.com/pages/CNS-Organizasyon/355621057939616

## Yapı

```
index.html      # tek sayfa site
styles.css      # tema (sarı #fef103 / koyu #343434)
script.js       # mobil menü, form doğrulama, mailto gönderimi
assets/         # yedekten kırpılmış logo ve favicon görselleri
vercel.json     # Vercel yapılandırması (statik yayın, cleanUrls)
```

## Yayınlama

Statik bir sitedir; derleme adımı gerekmez. Vercel'de proje kök dizini bu klasör
olacak şekilde yayınlanır (`vercel --prod`). GitHub deposuna bağlanarak her push'ta
otomatik dağıtım da yapılabilir.
