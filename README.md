# StudyTask – React Ders Görev Takip Uygulaması

Bu proje, Web Geliştirme / JavaScript proje isterlerine uygun olarak hazırlanmış bir React CRUD uygulamasıdır. Kullanıcılar ders veya proje görevlerini ekleyebilir, listeleyebilir, güncelleyebilir, silebilir, arama yapabilir ve durum filtresi uygulayabilir.

## Kullanılan Teknolojiler

- React
- Vite
- Tailwind CSS
- JavaScript
- localStorage
- Netlify

## Proje Özellikleri

- Görev ekleme
- Görev listeleme
- Görev güncelleme
- Görev silme
- Durum filtresi
- Arama alanı
- localStorage ile kalıcı veri saklama
- Responsive modern arayüz


## Kurulum

VS Code terminalinde proje klasörünü açıp aşağıdaki komutları çalıştırın:

```bash
npm install
npm run dev
```

Tarayıcıda genellikle şu adres açılır:

```bash
http://localhost:5173
```

## Production Build

```bash
npm run build
npm run preview
```

## Netlify Yayına Alma

Netlify üzerinde proje GitHub repository üzerinden import edilirken şu ayarlar kullanılabilir:

```text
Build command: npm run build
Publish directory: dist
```

`netlify.toml` dosyası projeye eklendiği için Netlify bu ayarları otomatik olarak da okuyabilir.

## GitHub'a Yükleme

```bash
git init
git add .
git commit -m "Initial React CRUD project"
git branch -M main
git remote add origin https://github.com/kullanici-adin/study-task-react.git
git push -u origin main
```

## Proje Ekran Görüntüsü

Ekran görüntüsü `public/screenshots/project-screenshot.png` dosyasında yer almaktadır.