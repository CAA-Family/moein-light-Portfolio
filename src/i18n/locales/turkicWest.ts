import type { Translations } from '../types';

export const TURKIC_WEST_LOCALES: Record<'tr' | 'az' | 'az-IR' | 'tk', Translations> = {
  tr: {
    nav: {
      home: 'Ana Sayfa',
      projects: 'Projeler',
      skills: 'Yetenekler',
      timeline: 'Zaman Çizelgesi',
      contact: 'İletişim',
    },
    rail: {
      themeTitle: 'Tema',
      themes: {
        sunset: 'Günbatımı',
        emerald: 'Zümrüt',
        light: 'Açık',
      },
      languageTitle: 'Dil',
      turkicGroupTitle: 'Türk Dilleri',
      turkicGroupSubtitle: 'Türk Dilləri · 7 lehçe',
      back: 'Geri',
    },
    dock: {
      projectsLabel: 'Finder · Projeler',
      projectsSub: '5 öne çıkan sistem',
      terminalLabel: 'Terminal',
      terminalSub: 'etkileşimli kabuk',
      skillsLabel: 'Yetenekler',
      skillsSub: 'YZ · Serverless · UI',
      timelineLabel: 'Zaman Çizelgesi',
      timelineSub: 'dönüm noktaları 2023–2026',
      contactLabel: 'Özgeçmiş & İletişim',
      contactSub: 'e-posta kopyala · CV indir',
      themeLabel: 'Atmosfer · Tema',
      themeSubPrefix: 'aktif',
      restoreHint: 'Geri yükle',
      openHint: 'Vaka analizi açık',
    },
    hero: {
      availability: 'Projeler için müsait',
      kicker: 'Moein Light // Portföy OS',
      headlineTop: 'Zekâyı Mimarileştirmek',
      swapDefault: 'Yapay Zekâ Otomasyon Geliştiricisi',
      swapActive: 'Hızlı ve Temiz YZ Sistemleri İnşa Etmek',
      hintDefault: '✦ görmek için üzerine gel veya dokun',
      hintActive: '✦ sistem modu aktif',
      subheadline:
        'Dayanıklı çoklu-LLM hatları, sunucusuz otonom ajanlar ve çok modlu ses deneyimleri geliştiriyorum—aydınlık buzlu cam arayüzlerle.',
      ctaStart: 'Proje Başlat',
      ctaProjects: 'Projeleri Gör',
      floatBtn: 'Ayır',
    },
    terminal: {
      banner: 'LightOS v2.6 // Etkileşimli Portföy Kabuğu',
      whoamiOutput:
        'Moein Light — Yapay Zekâ Otomasyon Geliştiricisi\nDurum: ● Projeler için müsait · Çoklu-LLM Sistemleri ve Ajanlar',
      welcomeHint: '"help", "projects" yazın veya yukarıdaki hızlı komutlara tıklayın.',
      runLabel: 'Çalıştır:',
      placeholder: '"help" veya bir komut yazın...',
      cleared: 'Terminal temizlendi. Komutlar için "help" yazın.',
      helpOutput: [
        'Kullanılabilir komutlar:',
        '  help        Bu komut rehberini göster',
        '  about       Hakkımda ve neler inşa ediyorum',
        '  projects    Öne çıkan sistemler (veya: open <project>)',
        '  skills      YZ, Serverless ve UI teknoloji yığını',
        '  contact     Doğrudan bağlantılar ve e-posta (veya: open contact)',
        '  theme       Tema değiştir: theme sunset | emerald | light',
        '  clear       Terminali temizle',
      ].join('\n'),
      aboutFocus:
        'Odak     : Hızlı ve temiz YZ sistemleri, çoklu-LLM akışları, serverless ajanlar,\n           çok modlu ses/hafıza ürünleri ve buzlu cam arayüzler.',
      projectsHeader: 'Öne Çıkan Sistemler:',
      projectsTip:
        'İpucu: "open mr-manager", "open light-assistent", "open lumivox", "open caa-downloader" veya "open lightos-portfolio" yazın.',
      contactTip: 'İpucu: Hızlı İletişim ve Özgeçmiş için "open contact" yazın.',
      themeCurrent: 'Mevcut tema',
      themeSwitched: 'Tema değiştirildi:',
      themeUnknown: 'Bilinmeyen tema. Deneyin: sunset, emerald veya light.',
      openUsage:
        'Kullanım: open <mr-manager | light-assistent | lumivox | caa-downloader | lightos-portfolio | contact>',
      openContactOk: 'Hızlı İletişim ve Özgeçmiş penceresi açıldı.',
      openProjectOk: 'Vaka analizi penceresi açıldı:',
      openNotFound: 'Eşleşen proje veya uygulama bulunamadı.',
      unknownCmd: 'Komut bulunamadı. Komut listesi için "help" yazın.',
    },
    projects: {
      kicker: '01 // Seçilmiş Sistemler',
      title: 'Öne Çıkan Projeler',
      subtitle:
        'Üretim düzeyinde YZ otomasyon hatları, sunucusuz çoklu-LLM ajanları, çok modlu ses sistemleri ve bu web OS portföyü.',
      demoBtn: 'Demo',
      githubBtn: 'GitHub',
      detailsBtn: 'Detaylar',
      sourceBtn: 'Kaynak',
      caseStudySuffix: 'Vaka Analizi',
      sourceTabLabel: 'Kaynak ve Yapı',
      liveDemoBtn: 'Canlı Demo',
      codeBtn: 'Kod',
      closedSourceBadge: 'KAPALI KAYNAK · ÖZEL',
      closedSourceTitle: 'Özel Üretim Kod Tabanı',
      closedSourceBody:
        'Bu sistem tescillidir; müşteri iş akışlarını ve fikri mülkiyeti korumak için tam kaynak kodu gizli tutulur. Aşağıda sadeleştirilmiş üst düzey modül yapısı yer alır.',
      structureLabel: 'ÜST DÜZEY MODÜL YAPISI',
      structureCaption: 'Sadeleştirilmiş mimari görünüm — gizli veri veya iş mantığı içermez',
      inquiryTitle: 'Canlı demo veya özel bir sistem mi istiyorsunuz?',
      inquiryBody:
        'Canlı demo, mimari inceleme veya iş birliği için doğrudan Telegram üzerinden ulaşın.',
      telegramCtaBtn: 'Telegram ile Yaz',
      problemLabel: 'PROBLEM',
      solutionLabel: 'ÇÖZÜM',
      architectureLabel: 'SİSTEM MİMARİSİ',
      outcomesLabel: 'TEMEL SONUÇLAR',
      stackLabel: 'TEKNOLOJİ YIĞINI',
      items: {
        'mr-manager': {
          tagline: 'YZ İçerik Otomasyonu ve Yayınlama Hattı',
          summary:
            'Otomatik kaynak tarama, marka diline uygun LLM yeniden yazımı, yönetici onay kuyruğu, akıllı içerik takvimi ve analitik.',
          category: 'YZ Hattı',
          status: 'Üretimde',
          problem:
            'İçerik ekipleri haftada 15+ saati kaynak takibi, tekrar haberleri ayıklama, ton uyarlama ve manuel planlamaya harcıyor.',
          solution:
            'Anlamsal tekrar eleme, yapılandırılmış LLM yeniden yazımı, tek dokunuşla onay kuyruğu ve otomatik zamanlamaya sahip uçtan uca yayın hattı.',
          architectureSummary:
            'Redis kuyrukları ve PostgreSQL durum makineleriyle desteklenen olay güdümlü asenkron işçi mimarisi.',
          architectureSteps: [
            { step: '01', title: 'Uyarlanabilir Kaynak Toplama', detail: 'Zamanlanmış tarayıcılar makaleleri toplar ve gömme tabanlı tekrar filtresi uygular.' },
            { step: '02', title: 'Marka Uyumlu LLM Yazıcı', detail: 'Çok aşamalı istem zincirleri kanala özel taslaklar üretir.' },
            { step: '03', title: 'Yönetici Onay Kuyruğu', detail: 'Telegram veya web üzerinden düzenleme, ton yenileme ve tek tıkla onay.' },
            { step: '04', title: 'İçerik Takvimi ve Analitik', detail: 'En iyi zaman diliminde otomatik yayın ve etkileşim takibi.' },
          ],
          highlights: [
            'Manuel içerik kürasyonunda %92 zaman tasarrufu',
            '45 saniyenin altında kaynaktan taslağa dönüşüm',
            'Anında ton yenilemeli insan onay akışı',
          ],
        },
        'light-assistent': {
          tagline: 'Sunucusuz Çoklu-LLM Topluluk Ajanı',
          summary:
            'Çoklu sağlayıcı yedekleme yönlendiricisi, sohbet hafızası, otomatik moderasyon, anında çeviri ve özetleme (Serverless Python).',
          category: 'Serverless Ajan',
          status: 'Canlı',
          problem:
            'Aktif topluluklar kesintisiz moderasyon ve özet ister; tek sağlayıcılı botlar hız limitlerinde durur ve boşta sunucu maliyeti yaratır.',
          solution:
            'Otomatik çoklu-LLM geçişi, Redis sohbet belleği ve politika tabanlı moderasyona sahip hafif Serverless Python ajanı.',
          architectureSummary:
            'Boşta maliyeti sıfır olan sunucusuz webhook işleyicileri ve sağlayıcı devre kesici.',
          architectureSteps: [
            { step: '01', title: 'Edge Webhook Girişi', detail: 'İmza doğrulama, hız sınırlama ve çok düşük soğuk başlatma.' },
            { step: '02', title: 'Kayan Pencere Belleği', detail: 'Token bütçeli serverless Redis bağlam yönetimi.' },
            { step: '03', title: 'Çoklu-LLM Yönlendirici', detail: 'Gemini, OpenAI ve Groq arasında otomatik arıza geçişi.' },
            { step: '04', title: 'Moderasyon ve Çeviri', detail: 'Güvenlik denetimi, anında çeviri ve tartışma özetleri.' },
          ],
          highlights: [
            '3 sağlayıcı yedekleme ile %99,95 yanıt güvenilirliği',
            'Saf Serverless Python ile sıfır boşta maliyet',
            'Gerçek zamanlı çok dilli çeviri ve özetler',
          ],
        },
        lumivox: {
          tagline: 'Hafıza ve Sesli Çok Modlu YZ Ajanı',
          summary:
            'İki aşamalı LLM orkestrasyonu, kalıcı vektör uzun süreli hafıza, nöral TTS sesli yanıtlar, görüntü anlama ve abonelik katmanları.',
          category: 'Çok Modlu YZ',
          status: 'Amiral Gemisi',
          problem:
            'Standart sohbet arayüzleri geçmişi unutur; ses, görüntü ve derin akıl yürütmeyi tek akışta birleştiremez.',
          solution:
            'İki aşamalı mimari: 1. aşama görüntü ve vektör hafızayı çözer; 2. aşama yanıtı doğal nöral sese aktarır.',
          architectureSummary:
            'Doğal konuşma gecikmesi ve katmanlı kota ölçümü için ayrıştırılmış algı, hafıza ve ses servisleri.',
          architectureSteps: [
            { step: '01', title: 'Çok Modlu Algı Katmanı', detail: 'Ses (STT), görüntü (Vision) ve metni tek yapıda birleştirir.' },
            { step: '02', title: 'Aşama 1: Niyet ve Vektör Hafıza', detail: 'Hızlı yönlendirici kullanıcı geçmişini vektör bellekten çeker.' },
            { step: '03', title: 'Aşama 2: Derin Akıl Yürütme', detail: 'Ana model bağlama sadık yanıtlar üretir ve yeni anıları işler.' },
            { step: '04', title: 'Nöral TTS ve Abonelik', detail: 'Doğal sesli yanıt akışı ve abonelik kota yönetimi.' },
          ],
          highlights: [
            'Düşük gecikme ile daha yüksek hafıza doğruluğu',
            'Kalıcı vektör uzun süreli bellek',
            'Doğal ses, görüntü anlama ve abonelik katmanları',
          ],
        },
        'caa-downloader': {
          tagline: 'Çapraz Platform Çok Bağlantılı İndirme ve Medya Motoru',
          summary:
            'Windows, Linux ve macOS için Python & PySide6 tabanlı hızlı masaüstü indirme yöneticisi—parçalı HTTP/2 hızlandırma, 5×17 canlı Skin Motoru (85 kombinasyon + RTL), +1.200 medya sitesi, otomatik hash/arşiv araçları ve Tarayıcı Eklentisi.',
          category: 'Masaüstü ve Ağ',
          status: 'v2.3 · Yayında',
          problem:
            'Klasik indirme yöneticileri yalnızca eski Windows arayüzlerine sıkışmış durumda; modern HTTP/2 ve yayın platformlarında takılıyor, parolaları düz metin saklıyor ve canlı tarayıcı kontrolü sunmuyor.',
          solution:
            'Uyarlanabilir çok bağlantılı HTTP/2 aktarımları, tembel yüklenen 5×17 canlı arayüz (~22ms başlangıç, %67 daha az widget), +1.200 siteden klip kesme & SponsorBlock destekli medya çekimi, DPAPI kasa ve canlı RPC Tarayıcı Eklentisi.',
          architectureSummary:
            'İş parçacığı izoleli SQLite WAL, işletim sistemi şifrelemesi, tembel yüklenen Qt6 kabuk ağaçları ve kimlik doğrulamalı yerel Native Messaging RPC üzerine kurulu modüler asenkron HTTP/2 mimarisi.',
          architectureSteps: [
            { step: '01', title: 'Parçalı HTTP/2 Motoru', detail: 'Alan adı bazlı semaforlar, üstel geri çekilme, atomik .part rezervasyonu ve Snail Mode ile çoklu bağlantı.' },
            { step: '02', title: 'Tembel 5×17 Skin Motoru', detail: 'Yalnızca aktif Qt6 ağacını kurarak widget sayısını %67, soğuk açılışı ~22ms seviyesine indirir (85 kombinasyon + RTL).' },
            { step: '03', title: 'Medya, Hash ve Arşiv', detail: '+1.200 sitede klip kesme & SponsorBlock, otomatik SHA-256/512 doğrulama ve Zip-Slip korumalı arşiv açma.' },
            { step: '04', title: 'Tarayıcı Eklentisi ve OS', detail: 'Toplu yakalama ve canlı RPC mini panelli Chromium/Firefox eklentisi, Windows 11 görev çubuğu ilerlemesi ve bildirimler.' },
          ],
          highlights: [
            '5 yapısal görünüm × 17 tema (85 canlı kombinasyon), %67 daha az widget ve ~22ms açılış',
            'Windows, Linux ve macOS için yerel sürümler, DPAPI şifreli kasa ve SQLite WAL',
            'Parçalı HTTP/2 motoru, +1.200 medya sitesi, otomatik hash/arşiv ve canlı Tarayıcı Eklentisi',
          ],
        },
        'lightos-portfolio': {
          tagline: 'Etkileşimli Atmosferik Cam OS',
          summary:
            'Hafif bir web işletim sistemi olarak tasarlanan portföy—hız tabanlı elastik fark imleci, paralaks ışık küreleri, 3 canlı tema, etkileşimli terminal, sürüklenebilir pencereler ve 12 dilli RTL destekli i18n motoru.',
          category: 'Web OS · UI Tasarım',
          status: 'Buradasınız',
          problem:
            'Çoğu geliştirici portföyü ya durağan koyu şablonlardan ya da performansı düşüren ağır efektlerden oluşuyor.',
          solution:
            'Buzlu cam yüzeyler, GPU hızlandırmalı 60fps imleç fiziği, pencere yöneticisi ve 12 dilli i18n motorunu birleştiren hafif React OS mimarisi.',
          architectureSummary:
            'Sabit 60–120fps akıcılık için saf GPU katman animasyonları ve sıfır yeniden render RAF döngüleri.',
          architectureSteps: [
            { step: '01', title: 'Elastik Fark İmleç Fiziği', detail: 'RAF döngüsü hız vektörünü hesaplayarak kapsülü hareket yönünde esnetir.' },
            { step: '02', title: '3 Temalı Cam Motoru', detail: 'CSS değişkenleriyle Günbatımı, Zümrüt ve Açık Buzlu temalar arası akıcı geçiş.' },
            { step: '03', title: 'Sürüklenebilir Pencere Yöneticisi', detail: 'Terminal, Hızlı İletişim ve Vaka Analizi pencereleri için z-index ve Dock entegrasyonu.' },
            { step: '04', title: '12 Dilli i18n ve RTL', detail: 'İç içe Türk Dilleri menüsü ve otomatik RTL düzen aynalama.' },
          ],
          highlights: [
            'Doğrudan DOM RAF dönüşümleriyle sabit 60–120fps',
            'Türk Dilleri alt menüsü dahil 12 dil ve tam RTL desteği',
            '3 parlak atmosferde gerçek buzlu cam tasarımı',
          ],
        },
      },
    },
    skills: {
      kicker: '02 // Yetkinlikler',
      title: 'Teknoloji Yığını ve Araçlar',
      subtitle:
        'Düşük gecikmeli YZ orkestrasyonu, dayanıklı serverless API’ler ve modern cam arayüzler için seçilmiş teknolojiler.',
      categories: {
        ai: 'Yapay Zekâ ve Otomasyon',
        backend: 'Backend ve Serverless',
        frontend: 'Frontend ve Arayüz',
        infra: 'Araçlar ve Altyapı',
      },
    },
    timeline: {
      kicker: '03 // Yolculuk',
      title: 'Dönüm Noktaları',
      subtitle: 'Ürün arayüzü mühendisliğinden otonom çok modlu yapay zekâ sistemlerine uzanan gelişim.',
      items: [
        {
          year: '2026',
          role: 'Bağımsız YZ ve Sistem Mimarı',
          org: 'Lumivox, CAA Downloader & Özel Sistemler',
          summary: 'Ses ve hafıza destekli çok modlu ajanlar, çapraz platform HTTP/2 masaüstü yazılımları ve etkileşimli web OS deneyimleri.',
          tag: 'GÜNCEL',
        },
        {
          year: '2025',
          role: 'YZ Otomasyon ve Serverless Mühendisi',
          org: 'Mr.Manager & Light-Assistent',
          summary: 'Üretim düzeyinde içerik otomasyon hatları ve sıfır boşta maliyetli çoklu-LLM topluluk ajanları.',
          tag: 'SİSTEMLER',
        },
        {
          year: '2024',
          role: 'Full-Stack Otomasyon Geliştiricisi',
          org: 'Müşteri İş Akışları ve Botlar',
          summary: 'LLM orkestrasyonu, akıllı veri toplama hatları ve Python/FastAPI mikroservisleri.',
          tag: 'OTOMASYON',
        },
        {
          year: '2023',
          role: 'Frontend ve Ürün Geliştirici',
          org: 'Web Uygulamaları ve UI Mühendisliği',
          summary: 'Temiz React arayüzleri, tasarım sistemleri ve akıcı hareket deneyimleri.',
          tag: 'TEMELLER',
        },
      ],
    },
    contact: {
      kicker: '04 // İLETİŞİM',
      statusOpen: 'Seçkin iş birliklerine açık',
      title: 'Hızlı ve akıllı bir sistem inşa edelim.',
      subtitle:
        'Aklınızda bir YZ iş akışı, çoklu-LLM ajanı veya etkileşimli ürün mü var? Telegram, X veya e-posta ile ulaşın.',
      copyEmail: 'E-postayı Kopyala',
      copied: 'Kopyalandı!',
      emailMe: 'E-posta',
      quickFormBtn: 'Hızlı Form / CV',
      windowTitle: 'Hızlı İletişim ve Özgeçmiş',
      oneClickEmail: 'Tek Tıkla E-posta',
      copyBtn: 'Kopyala',
      cvLabel: 'Özgeçmiş',
      resumeTitle: 'Özgeçmiş · 2026',
      downloadBtn: 'İndir',
      savedBtn: 'Kaydedildi',
      nameLabel: 'Adınız',
      namePlaceholder: 'Deniz Kaya',
      emailLabel: 'E-posta Adresi',
      emailPlaceholder: 'deniz@studio.ai',
      messageLabel: 'Proje Özeti / Mesaj',
      messagePlaceholder: 'Geliştirmek istediğiniz YZ akışı, ajan veya üründen bahsedin...',
      sendBtn: 'Mesaj Gönder',
      sentTitle: 'Mesajınız alındı — teşekkürler!',
      sentBody: 'Mesajınız sıraya alındı. Genellikle 24 saat içinde e-posta veya Telegram üzerinden dönüş yapıyorum.',
      sendAnother: 'Yeni mesaj gönder',
      dragHint: 'sürükle',
    },
  },

  az: {
    nav: {
      home: 'Ana Səhifə',
      projects: 'Layihələr',
      skills: 'Bacarıqlar',
      timeline: 'Zaman Xətti',
      contact: 'Əlaqə',
    },
    rail: {
      themeTitle: 'Tema',
      themes: {
        sunset: 'Qürub',
        emerald: 'Zümrüd',
        light: 'Açıq',
      },
      languageTitle: 'Dil',
      turkicGroupTitle: 'Türk Dilləri',
      turkicGroupSubtitle: 'Türk Dilləri · 7 dialekt',
      back: 'Geri',
    },
    dock: {
      projectsLabel: 'Finder · Layihələr',
      projectsSub: '5 seçilmiş sistem',
      terminalLabel: 'Terminal',
      terminalSub: 'interaktiv konsol',
      skillsLabel: 'Bacarıqlar',
      skillsSub: 'Sİ · Serverless · UI',
      timelineLabel: 'Zaman Xətti',
      timelineSub: 'mərhələlər 2023–2026',
      contactLabel: 'CV və Əlaqə',
      contactSub: 'e-poçt kopyala · CV yüklə',
      themeLabel: 'Atmosfer · Tema',
      themeSubPrefix: 'aktiv',
      restoreHint: 'Bərpa et',
      openHint: 'Təhlil pəncərəsi açıqdır',
    },
    hero: {
      availability: 'Layihələr üçün əlçatanam',
      kicker: 'Moein Light // Portfel OS',
      headlineTop: 'Zəkanın Memarlığı',
      swapDefault: 'Süni İntellekt Avtomatlaşdırma Mühəndisi',
      swapActive: 'Sürətli və Təmiz Sİ Sistemləri Qururam',
      hintDefault: '✦ görmək üçün üzərinə gəl və ya toxun',
      hintActive: '✦ sistem rejimi aktivdir',
      subheadline:
        'Davamlı çox-LLM axınları, serversiz avtonom agentlər və multimodal səs təcrübələri yaradıram—parlaq buzlu şüşə interfeyslərlə.',
      ctaStart: 'Layihə Başlat',
      ctaProjects: 'Layihələrə Bax',
      floatBtn: 'Ayır',
    },
    terminal: {
      banner: 'LightOS v2.6 // İnteraktiv Portfel Konsolu',
      whoamiOutput:
        'Moein Light — Süni İntellekt Avtomatlaşdırma Mühəndisi\nStatus: ● Layihələr üçün əlçatan · Çox-LLM Sistemləri və Agentlər',
      welcomeHint: '"help", "projects" yazın və ya yuxarıdakı sürətli əmrlərə klikləyin.',
      runLabel: 'İcra:',
      placeholder: '"help" və ya əmr yazın...',
      cleared: 'Terminal təmizləndi. Əmrlər üçün "help" yazın.',
      helpOutput: [
        'Mövcud əmrlər:',
        '  help        Bu əmr siyahısını göstər',
        '  about       Haqqımda və nələr yaradıram',
        '  projects    Seçilmiş Sİ sistemləri (və ya: open <project>)',
        '  skills      Sİ, Serverless və UI texnologiyaları',
        '  contact     Birbaşa keçidlər və e-poçt (və ya: open contact)',
        '  theme       Temanı dəyiş: theme sunset | emerald | light',
        '  clear       Terminalı təmizlə',
      ].join('\n'),
      aboutFocus:
        'Fokus    : Sürətli və təmiz Sİ sistemləri, çox-LLM axınları, serversiz agentlər,\n           multimodal səs/yaddaş məhsulları və buzlu şüşə interfeyslər.',
      projectsHeader: 'Seçilmiş Sistemlər:',
      projectsTip:
        'Məsləhət: "open mr-manager", "open light-assistent", "open lumivox", "open caa-downloader" və ya "open lightos-portfolio" yazın.',
      contactTip: 'Məsləhət: Sürətli Əlaqə və CV üçün "open contact" yazın.',
      themeCurrent: 'Cari tema',
      themeSwitched: 'Tema dəyişdirildi:',
      themeUnknown: 'Naməlum tema. Sınayın: sunset, emerald və ya light.',
      openUsage:
        'İstifadə: open <mr-manager | light-assistent | lumivox | caa-downloader | lightos-portfolio | contact>',
      openContactOk: 'Sürətli Əlaqə və CV pəncərəsi açıldı.',
      openProjectOk: 'Layihə təhlili açıldı:',
      openNotFound: 'Uyğun layihə və ya tətbiq tapılmadı.',
      unknownCmd: 'Əmr tapılmadı. Siyahı üçün "help" yazın.',
    },
    projects: {
      kicker: '01 // Seçilmiş Sistemlər',
      title: 'Seçilmiş Layihələr',
      subtitle:
        'İstehsalat Sİ avtomatlaşdırma axınları, serversiz çox-LLM agentləri, multimodal səs platformaları və bu Veb OS portfeli.',
      demoBtn: 'Demo',
      githubBtn: 'GitHub',
      detailsBtn: 'Ətraflı',
      sourceBtn: 'Mənbə',
      caseStudySuffix: 'Təhlil',
      sourceTabLabel: 'Mənbə və Struktur',
      liveDemoBtn: 'Canlı Demo',
      codeBtn: 'Kod',
      closedSourceBadge: 'QAPALI MƏNBƏ · XÜSUSİ',
      closedSourceTitle: 'Gizli İstehsalat Kod Bazası',
      closedSourceBody:
        'Bu sistem qapalı mənbəlidir və müştəri axınlarını qorumaq üçün tam repozitoriya gizli saxlanılır. Aşağıda təmizlənmiş yüksək səviyyəli modul strukturu göstərilir.',
      structureLabel: 'YÜKSƏK SƏVİYYƏLİ MODUL STRUKTURU',
      structureCaption: 'Təmizlənmiş memarlıq icmalı — məxfi məlumatlar gizlidir',
      inquiryTitle: 'Canlı demo və ya fərdi sistem istəyirsiniz?',
      inquiryBody:
        'Canlı nümayiş, texniki baxış və ya əməkdaşlıq üçün birbaşa Telegram vasitəsilə yazın.',
      telegramCtaBtn: 'Telegram ilə Əlaqə',
      problemLabel: 'PROBLEM',
      solutionLabel: 'HƏLL',
      architectureLabel: 'SİSTEM MEMARLIĞI',
      outcomesLabel: 'ƏSAS NƏTİCƏLƏR',
      stackLabel: 'TEXNOLOGİYALAR',
      items: {
        'mr-manager': {
          tagline: 'Sİ Məzmun Avtomatlaşdırma və Nəşr Axını',
          summary:
            'Avtomatik mənbə toplanması, brend üslubunda LLM yenidən yazımı, admin təsdiq növbəsi, məzmun təqvimi və analitika.',
          category: 'Sİ Axını',
          status: 'İstehsalda',
          problem:
            'Məzmun komandaları həftədə 15+ saatı xəbər izləməyə, təkrarları silməyə və əl ilə paylaşım planlamağa sərf edir.',
          solution:
            'Semantik təkrar filtri, strukturlaşdırılmış LLM redaktəsi və bir toxunuşla təsdiq növbəsinə malik tam avtomatlaşdırılmış nəşr sistemi.',
          architectureSummary:
            'Redis növbələri və PostgreSQL vəziyyət maşınları ilə təkrarsız asinxron emal arxitekturası.',
          architectureSteps: [
            { step: '01', title: 'Adaptiv Mənbə Toplama', detail: 'Planlı skreyperlər məqalələri toplayır və embeddinglərlə təkrarları çıxarır.' },
            { step: '02', title: 'Brend Üslublu LLM', detail: 'Çoxmərhələli prompt zəncirləri kanala uyğun qaralamalar yaradır.' },
            { step: '03', title: 'Admin Təsdiq Növbəsi', detail: 'Telegram və ya veb üzərindən redaktə və bir toxunuşla təsdiq.' },
            { step: '04', title: 'Təqvim və Analitika', detail: 'Optimal saatlarda avtomatik paylaşım və baxış/CTR analitikası.' },
          ],
          highlights: [
            'Əl ilə məzmun hazırlama vaxtında 92% azalma',
            '45 saniyədən az müddətdə hazır qaralama',
            'Anında üslub yeniləməli təsdiq axını',
          ],
        },
        'light-assistent': {
          tagline: 'Serversiz Çox-LLM İcma Agenti',
          summary:
            'Çox-təchizatçı ehtiyat yönləndiricisi, söhbət yaddaşı, avtomatik moderasiya, ani tərcümə və xülasə (Serverless Python).',
          category: 'Serverless Agent',
          status: 'Aktiv',
          problem:
            'Aktiv icmalar 24/7 moderasiya və tərcümə tələb edir, lakin tək-API botlar limitlərdə dayanır və boş server xərci yaradır.',
          solution:
            'Avtomatik çox-LLM ehtiyat keçidi, Redis yaddaşı və ağıllı moderasiya ilə yüngül Serverless Python agenti.',
          architectureSummary:
            'Sıfır boş dayanma xərcli webhook işləyiciləri və avtomatik təchizatçı keçidi.',
          architectureSteps: [
            { step: '01', title: 'Edge Webhook Girişi', detail: 'İmza yoxlanışı, sürət limiti və minimal gecikmə.' },
            { step: '02', title: 'Söhbət Yaddaşı', detail: 'Serverless Redis-də token büdcəli son söhbət konteksti.' },
            { step: '03', title: 'Çox-LLM Yönləndirici', detail: 'Gemini, OpenAI və Groq arasında avtomatik ehtiyat keçid.' },
            { step: '04', title: 'Moderasiya və Tərcümə', detail: 'Təhlükəsizlik filtri, ani tərcümə və mövzu xülasələri.' },
          ],
          highlights: [
            '3 təchizatçı ehtiyat keçidi ilə 99.95% etibarlılıq',
            'Saf Serverless Python ilə sıfır boş xərc',
            'Real vaxtda çoxdilli tərcümə və xülasə',
          ],
        },
        lumivox: {
          tagline: 'Yaddaş və Səsli Multimodal Sİ Agenti',
          summary:
            'İkimərhələli LLM orkestrasiyası, uzunmüddətli vektor yaddaşı, neyral TTS səsli cavablar, görmə və abunə paketləri.',
          category: 'Multimodal Sİ',
          status: 'Fləqman',
          problem:
            'Adi çat interfeysləri əvvəlki söhbətləri unudur və səs, görüntü və dərin təhlili birləşdirə bilmir.',
          solution:
            'İkimərhələli arxitektura: 1-ci mərhələ görüntü və vektor yaddaşı toplayır, 2-ci mərhələ cavabı təbii TTS səsinə çevirir.',
          architectureSummary:
            'Təbii danışıq sürəti və kvota nəzarəti üçün ayrılmış qavrama, yaddaş və səs xidmətləri.',
          architectureSteps: [
            { step: '01', title: 'Multimodal Qavrama', detail: 'Səs (STT), şəkil (Vision) və mətni vahid sorğuda birləşdirir.' },
            { step: '02', title: 'Mərhələ 1: Vektor Yaddaş', detail: 'Sürətli yönləndirici istifadəçi tarixçəsini vektor bazadan gətirir.' },
            { step: '03', title: 'Mərhələ 2: Dərin Məntiq', detail: 'Əsas model dəqiq cavab hazırlayır və yeni xatirələri yeniləyir.' },
            { step: '04', title: 'Neyral TTS və Paketlər', detail: 'Təbii səs yayımı və abunə kvota idarəetməsi.' },
          ],
          highlights: [
            'Aşağı gecikmə və yüksək yaddaş dəqiqliyi',
            'Davamlı vektor uzunmüddətli yaddaş',
            'Doğma səs, görüntü anlama və abunə sistemi',
          ],
        },
        'caa-downloader': {
          tagline: 'Çarpaz-Platformalı Çoxbağlantılı Yükləmə və Media Mühərriki',
          summary:
            'Windows, Linux və macOS üçün Python & PySide6 əsaslı sürətli masaüstü yükləmə meneceri—seqmentli HTTP/2 sürətləndirmə, 5×17 canlı Skin Mühərriki (85 kombinasiya + RTL), +1.200 media saytı, avtomatik hash/arxiv və Brauzer Qoşması.',
          category: 'Masaüstü və Şəbəkə',
          status: 'v2.3 · Buraxılış',
          problem:
            'Köhnə yükləmə menecerləri yalnız köhnəlmiş Windows interfeyslərinə bağlıdır, müasir HTTP/2 və media platformalarında ilişir, parolları açıq mətnlə saxlayır və canlı brauzer idarəetməsinə malik deyil.',
          solution:
            'Adaptiv çoxbağlantılı HTTP/2 yükləmələri, tənbəl yüklənən 5×17 canlı görünüş (~22ms başlanğıc, 67% daha az vidcet), +1.200 saytdan klip kəsmə & SponsorBlock ilə media endirmə, DPAPI seyfi və canlı RPC Brauzer Qoşması.',
          architectureSummary:
            'Axın-izolyasiyalı SQLite WAL, ƏS sirr şifrələməsi, tənbəl Qt6 ağacları və təsdiqlənmiş yerli Native Messaging RPC üzərində qurulmuş modul asinxron HTTP/2 arxitekturası.',
          architectureSteps: [
            { step: '01', title: 'Seqmentli HTTP/2 Mühərriki', detail: ' Domen semaforları, eksponensial gözləmə, atomik .part rezervasiyası və Snail Mode ilə çoxbağlantılı ötürmə.' },
            { step: '02', title: 'Tənbəl 5×17 Skin Mühərriki', detail: 'Yalnız aktiv Qt6 ağacını quraraq vidcetləri 67%, soyuq açılışı ~22ms səviyyəsinə endirir (85 kombinasiya + RTL).' },
            { step: '03', title: 'Media, Hash və Arxiv', detail: '+1.200 saytda klip kəsmə & SponsorBlock, avtomatik SHA-256/512 yoxlaması və Zip-Slip qorumalı arxiv açma.' },
            { step: '04', title: 'Brauzer Qoşması və ƏS', detail: 'Toplu tutma və canlı RPC mini-panelli Chromium/Firefox qoşması, Windows 11 tapşırıq paneli irəliləyişi və bildirişlər.' },
          ],
          highlights: [
            '5 struktural görünüş × 17 tema (85 canlı kombinasiya), 67% daha az vidcet və ~22ms açılış',
            'Windows, Linux və macOS üçün doğma buraxılışlar, DPAPI seyfi və SQLite WAL',
            'Seqmentli HTTP/2 mühərriki, +1.200 media saytı, avtomatik hash/arxiv və canlı Brauzer Qoşması',
          ],
        },
        'lightos-portfolio': {
          tagline: 'İnteraktiv Atmosferik Şüşə OS',
          summary:
            'Yüngül veb OS kimi qurulmuş portfel—sürətə əsaslanan elastik fərq kursoru, paralaks işıq kürələri, 3 canlı tema, interaktiv terminal, sürüklənən pəncərələr və tam RTL dəstəkli 12 dilli i18n mühərriki.',
          category: 'Veb OS · UI Sənəti',
          status: 'Buradasınız',
          problem:
            'Əksər portfellər ya darıxdırıcı qaranlıq şablonlar, ya da performansı aşağı salan ağır effektlərdən ibarətdir.',
          solution:
            'Buzlu şüşə səthlər, 60fps GPU kursor fizikası, pəncərə idarəedicisi və 12 dilli i18n mühərrikini birləşdirən yüngül React OS.',
          architectureSummary:
            'Sabit 60–120fps üçün təmiz GPU animasiyaları və yenidən render etməyən RAF dövrələri.',
          architectureSteps: [
            { step: '01', title: 'Elastik Fərq Fizikası', detail: 'RAF dövrəsi sürət vektoruna görə kapsulu hərəkət istiqamətində dartır.' },
            { step: '02', title: '3 Temalı Şüşə Mühərriki', detail: 'CSS dəyişənləri ilə Qürub, Zümrüd və Açıq temalar arası hamar keçid.' },
            { step: '03', title: 'OS Pəncərə İdarəedicisi', detail: 'Terminal, Əlaqə və Layihə pəncərələri üçün sürükləmə və Dock inteqrasiyası.' },
            { step: '04', title: '12 Dilli i18n və RTL', detail: 'Türk Dilləri alt menyusu və avtomatik RTL əks etdirmə.' },
          ],
          highlights: [
            'Sabit 60–120fps GPU animasiya performansı',
            'Türk Dilləri menyusu daxil 12 dil və tam RTL dəstəyi',
            '3 parlaq atmosferdə əsl buzlu şüşə dizaynı',
          ],
        },
      },
    },
    skills: {
      kicker: '02 // İmkanlar',
      title: 'Texnologiya və Alətlər',
      subtitle:
        'Sürətli Sİ orkestrasiyası, etibarlı serverless API-lər və müasir şüşə interfeyslər üçün seçilmiş alətlər.',
      categories: {
        ai: 'Süni İntellekt və Avtomatlaşdırma',
        backend: 'Backend və Serverless',
        frontend: 'Frontend və UI',
        infra: 'Alətlər və İnfrastruktur',
      },
    },
    timeline: {
      kicker: '03 // Yol Xəritəsi',
      title: 'Mərhələlər',
      subtitle: 'Frontend məhsul mühəndisliyindən avtonom multimodal Sİ sistemlərinə inkişaf.',
      items: [
        {
          year: '2026',
          role: 'Müstəqil Sİ və Sistem Memarı',
          org: 'Lumivox, CAA Downloader & Xüsusi Sistemlər',
          summary: 'Səsli və yaddaşlı multimodal agentlər, çarpaz-platformalı HTTP/2 masaüstü alətləri və interaktiv Veb OS layihələri.',
          tag: 'CARİ',
        },
        {
          year: '2025',
          role: 'Sİ Avtomatlaşdırma və Serverless Mühəndisi',
          org: 'Mr.Manager & Light-Assistent',
          summary: 'İstehsalat məzmun axınları və sıfır boş xərcli çox-LLM icma agentlərinin buraxılışı.',
          tag: 'SİSTEMLƏR',
        },
        {
          year: '2024',
          role: 'Full-Stack Avtomatlaşdırma Tərtibatçısı',
          org: 'Müştəri Axınları və Botlar',
          summary: 'LLM orkestrasiyası, məlumat toplama boru xətləri və Python/FastAPI mikroservisləri.',
          tag: 'AVTOMATLAŞDIRMA',
        },
        {
          year: '2023',
          role: 'Frontend və Məhsul Tərtibatçısı',
          org: 'Veb Tətbiqlər və UI',
          summary: 'Təmiz React interfeysləri, dizayn sistemləri və axıcı hərəkət təcrübəsi.',
          tag: 'ƏSASLAR',
        },
      ],
    },
    contact: {
      kicker: '04 // ƏLAQƏ',
      statusOpen: 'Seçilmiş əməkdaşlıqlara açıq',
      title: 'Sürətli və ağıllı bir sistem quraq.',
      subtitle:
        'Ağlınızda Sİ axını, çox-LLM agenti və ya interaktiv məhsul var? Telegram, X və ya e-poçtla əlaqə saxlayın.',
      copyEmail: 'E-poçtu Kopyala',
      copied: 'Kopyalandı!',
      emailMe: 'E-poçt',
      quickFormBtn: 'Sürətli Forma / CV',
      windowTitle: 'Sürətli Əlaqə və CV',
      oneClickEmail: 'Bir Kliklə E-poçt',
      copyBtn: 'Kopyala',
      cvLabel: 'Tərcümeyi-hal',
      resumeTitle: 'CV · 2026',
      downloadBtn: 'Yüklə',
      savedBtn: 'Saxlandı',
      nameLabel: 'Adınız',
      namePlaceholder: 'Elvin Məmmədov',
      emailLabel: 'E-poçt Ünvanı',
      emailPlaceholder: 'elvin@studio.ai',
      messageLabel: 'Layihə haqqında / Mesaj',
      messagePlaceholder: 'Qurmaq istədiyiniz Sİ axını, agent və ya məhsul haqqında yazın...',
      sendBtn: 'Mesaj Göndər',
      sentTitle: 'Mesajınız qəbul olundu — təşəkkürlər!',
      sentBody: 'Mesajınız qeydə alındı. Adətən 24 saat ərzində e-poçt və ya Telegram ilə cavab verirəm.',
      sendAnother: 'Başqa mesaj göndər',
      dragHint: 'çək',
    },
  },

  'az-IR': {
    nav: {
      home: 'آنا صحیفه',
      projects: 'پروژه‌لر',
      skills: 'باجاریقلار',
      timeline: 'زامان خطی',
      contact: 'علاقه',
    },
    rail: {
      themeTitle: 'تم',
      themes: {
        sunset: 'گون‌باتیمی',
        emerald: 'زومرود',
        light: 'آچیق',
      },
      languageTitle: 'دیل',
      turkicGroupTitle: 'تورک دیللری',
      turkicGroupSubtitle: 'Türk Dilləri · ۷ لهجه',
      back: 'گری',
    },
    dock: {
      projectsLabel: 'پروژه‌لر',
      projectsSub: '۵ سئچیلمیش سیستم',
      terminalLabel: 'ترمینال',
      terminalSub: 'تفاعلی شل پنجره‌سی',
      skillsLabel: 'باجاریقلار',
      skillsSub: 'یاپای ذکا · سرورسیز · UI',
      timelineLabel: 'زامان خطی',
      timelineSub: 'مرحله‌لر ۲۰۲۳–۲۰۲۶',
      contactLabel: 'رزومه و علاقه',
      contactSub: 'ایمیل کپی · رزومه یوکله',
      themeLabel: 'آتموسفر · تم',
      themeSubPrefix: 'فعال',
      restoreHint: 'قایتارماق اوچون توخون',
      openHint: 'توضیح پنجره‌سی آچیقدیر',
    },
    hero: {
      availability: 'پروژه‌لر اوچون حاضیرام',
      kicker: 'معین لایت // پورتفولیو سیستمی',
      headlineTop: 'ذکانین معمارلیغی',
      swapDefault: 'یاپای ذکا اوتوماسیون گلیشدیریجیسی',
      swapActive: 'سورعتلی و تمیز یاپای ذکا سیستملری قورورام',
      hintDefault: '✦ گؤرمک اوچون اوزرینه گل و یا توخون',
      hintActive: '✦ سیستم مودو فعالدیر',
      subheadline:
        'داواملی چوخ-LLM آخینلاری، سرورسیز اوتونوم آژانتلار و سسلی چوخ‌مودلو تجربه‌لر قورورام—پارلاق بوزلو شوشه اینترفئیسلر ایچینده.',
      ctaStart: 'پروژه باشلات',
      ctaProjects: 'پروژه‌لره باخ',
      floatBtn: 'آییر',
    },
    terminal: {
      banner: 'LightOS v2.6 // تفاعلی پورتفولیو ترمینالی',
      whoamiOutput:
        'معین لایت — یاپای ذکا اوتوماسیون گلیشدیریجیسی\nوضعیت: ● پروژه‌لر اوچون حاضیر · چوخ-LLM سیستملری و آژانتلار',
      welcomeHint: '"help" و یا "projects" یازین، یا دا یوخاریداکی دویملره کلیک ائدین.',
      runLabel: 'اجرا:',
      placeholder: '"help" و یا بیر فرمان یازین...',
      cleared: 'ترمینال تمیزلندی. فرمانلار اوچون "help" یازین.',
      helpOutput: [
        'موجود فرمانلار:',
        '  help        بو فرمان سییاهیسینی گؤستر',
        '  about       حاقیمدا و نه قورورام',
        '  projects    سئچیلمیش سیستملر (و یا: open <project>)',
        '  skills      یاپای ذکا، سرورسیز و UI تکنولوژیلری',
        '  contact     بیرباشا باغلانتیلار و ایمیل (و یا: open contact)',
        '  theme       تم دگیشدیر: theme sunset | emerald | light',
        '  clear       ترمینالی تمیزله',
      ].join('\n'),
      aboutFocus:
        'فوکوس: سورعتلی و تمیز یاپای ذکا سیستملری، چوخ-LLM آخینلاری، سرورسیز آژانتلار و سس/حافظه محصوللاری.',
      projectsHeader: 'سئچیلمیش سیستملر:',
      projectsTip:
        'ایپوجو: "open mr-manager"، "open light-assistent"، "open lumivox"، "open caa-downloader" و یا "open lightos-portfolio" یازین.',
      contactTip: 'ایپوجو: تئز علاقه و رزومه اوچون "open contact" یازین.',
      themeCurrent: 'حاضیرکی تم',
      themeSwitched: 'تم دگیشدیریلدی:',
      themeUnknown: 'تانینمایان تم. سینیین: sunset، emerald و یا light.',
      openUsage:
        'ایشلتیم: open <mr-manager | light-assistent | lumivox | caa-downloader | lightos-portfolio | contact>',
      openContactOk: 'تئز علاقه و رزومه پنجره‌سی آچیلدی.',
      openProjectOk: 'پروژه تفصیلاتی آچیلدی:',
      openNotFound: 'اویغون پروژه و یا اویقولاما تاپیلمادی.',
      unknownCmd: 'فرمان تاپیلمادی. سییاهی اوچون "help" یازین.',
    },
    projects: {
      kicker: '01 // سئچیلمیش سیستملر',
      title: 'سئچیلمیش پروژه‌لر',
      subtitle:
        'عملی یاپای ذکا اوتوماسیون آخینلاری، سرورسیز چوخ-LLM آژانتلاری، سسلی سیستم‌لر و بو وب سیستمی. معمارلیق اوچون تفصیلاتا کلیک ائدین.',
      demoBtn: 'دمو',
      githubBtn: 'گیت‌هاب',
      detailsBtn: 'تفصیلات',
      sourceBtn: 'قایناق',
      caseStudySuffix: 'تحلیل',
      sourceTabLabel: 'قایناق و قورولوش',
      liveDemoBtn: 'جانلی دمو',
      codeBtn: 'کد',
      closedSourceBadge: 'باغلی قایناق · خصوصی',
      closedSourceTitle: 'خصوصی ایستحصال کد بازاسی',
      closedSourceBody:
        'بو سیستم خصوصی‌دیر و موشتری آخینلارینی قوروماق اوچون تام قایناق کدو گیزلی ساخلانیلیر. آشاغیدا تمیزلنمیش یوکسک سویه‌لی مودول قورولوشو گؤستریلیر.',
      structureLabel: 'یوکسک سویه‌لی مودول قورولوشو',
      structureCaption: 'تمیزلنمیش معمارلیق باخیشی — هئچ بیر گیزلی بیلگی یوخدور',
      inquiryTitle: 'جانلی دمو و یا خصوصی پروژه ایسته‌ییرسینیز؟',
      inquiryBody:
        'جانلی گؤستریش، تکنیکی دانیشیق و یا امکداشلیق اوچون بیرباشا تلگرام اوزریندن یازین.',
      telegramCtaBtn: 'تلگرام ایله یاز',
      problemLabel: 'پروبلم',
      solutionLabel: 'حل یولو',
      architectureLabel: 'سیستم معمارلیغی',
      outcomesLabel: 'اساس نتیجه‌لر',
      stackLabel: 'تکنولوژیلر',
      items: {
        'mr-manager': {
          tagline: 'یاپای ذکا مضمون اوتوماسیون و یایین خطی',
          summary:
            'اوتوماتیک قایناق توپلاما، برند اوسلوبوندا LLM یئنی‌دن یازیمی، ادمین تصدیق نوبتی، مضمون تقویمی و آنالیتیک.',
          category: 'ذکا خطی',
          status: 'عملی',
          problem:
            'مضمون قروپلاری هفته‌ده ۱۵ ساعاتدان چوخونو خبر ایزله‌مک، تکراری‌لری سیل‌مک و پایلاشیملاری ال ایله پلانلاماغا وئریر.',
          solution:
            'معنایی تکرار فیلتری، قورولوشلو LLM یازیمی و بیر توخونوشلا تصدیق نوبتی اولان تام اوتوماتیک یایین خطی.',
          architectureSummary:
            'Redis نوبتلری و PostgreSQL ایله تکرارسیز و آسنکرون ایشله‌ین معمارلیق.',
          architectureSteps: [
            { step: '01', title: 'اوتوماتیک قایناق توپلاما', detail: 'تنظیملی اسکریپرلر خبرلری توپلاییر و تکرارلاری حذف ائدیر.' },
            { step: '02', title: 'برند اوسلوبلو LLM', detail: 'چوخ‌مرحله‌لی پرامپت زنجیرلری کانالا اویغون متن حاضیرلاییر.' },
            { step: '03', title: 'ادمین تصدیق نوبتی', detail: 'تلگرام و یا وب اوستوندن رداکته و بیر کلیکله تصدیق.' },
            { step: '04', title: 'تقویم و آنالیتیک', detail: 'ان یاخشی ساعاتدا اوتوماتیک پایلاشیم و گؤروش آماری.' },
          ],
          highlights: [
            'ال ایله مضمون حاضیرلاما واختیندا ۹۲٪ آزالما',
            '۴۵ ثانیه‌دن آز مدتده قارالاما حاضیرلاما',
            'تئز تون دگیشدیرمکله انسان تصدیق آخینی',
          ],
        },
        'light-assistent': {
          tagline: 'سرورسیز چوخ-LLM توپلوم آژانتی',
          summary:
            'چوخ-تامینچی احتیاط یؤنلندیریجی، صحبت حافظه‌سی، اوتوماتیک مودراسیون، آنی ترجمه و خلاصه‌له‌مه (Serverless Python).',
          category: 'سرورسیز آژانت',
          status: 'جانلی',
          problem:
            'فعال توپلوملار ۲۴ ساعاتلیق مودراسیون و ترجمه ایسته‌ییر، آمما تک-API بوتلار لیمیتده دایانیر و بوش سرور خرجی یارادیر.',
          solution:
            'اوتوماتیک چوخ-LLM کئچیدی، Redis حافظه‌سی و عاغیللی مودراسیون ایله یونگول Serverless Python آژانتی.',
          architectureSummary:
            'بوش خرجسیز سرورسیز وب‌هوک ایشله‌ییجیلری و اوتوماتیک تامینچی کئچیدی.',
          architectureSteps: [
            { step: '01', title: 'Edge وب‌هوک گیریشی', detail: 'امضا یوخلاما، سورعت لیمیتی و چوخ آز گئجیکمه.' },
            { step: '02', title: 'صحبت حافظه‌سی', detail: 'سرورسیز Redis ایله سون صحبت باغلانتیسی و توکن نئظارتی.' },
            { step: '03', title: 'چوخ-LLM یؤنلندیریجی', detail: 'Gemini، OpenAI و Groq آراسیندا اوتوماتیک احتیاط کئچید.' },
            { step: '04', title: 'مودراسیون و ترجمه', detail: 'گوونلیک فیلتری، آنی ترجمه و بحث خلاصه‌سی.' },
          ],
          highlights: [
            '۳ تامینچی احتیاط کئچیدی ایله ۹۹.۹۵٪ اعتیبارلیلیق',
            'خالیص Serverless Python ایله صفر بوش خرج',
            'آنلیق چوخ‌دیللی ترجمه و بحث خلاصه‌سی',
          ],
        },
        lumivox: {
          tagline: 'حافظه و سسلی چوخ‌مودلو یاپای ذکا آژانتی',
          summary:
            'ایکی‌مرحله‌لی LLM تنظیمله‌مه‌سی، اوزون‌مدتلی وکتور حافظه‌سی، نئورال TTS سسلی جاوابلار، گؤرمه و آبونه پلانلاری.',
          category: 'چوخ‌مودلو ذکا',
          status: 'بایراق‌دار',
          problem:
            'عادی چت سیستملری اؤنجه صحبت‌لری اونودور و سس، شکیل و درین دوشونجه‌نی بیرلشدیره بیلمیر.',
          solution:
            'ایکی‌مرحله‌لی معمارلیق: ۱-جی مرحله شکیل و وکتور حافظه‌نی گتیریر، ۲-جی مرحله جاوابی طبیعی TTS سسینه چئویریر.',
          architectureSummary:
            'طبیعی دانیشیق سورعتی و سهمیه نئظارتی اوچون آیریلمیش قاوراما، حافظه و سس سرویس‌لری.',
          architectureSteps: [
            { step: '01', title: 'چوخ‌مودلو قاوراما', detail: 'سس (STT)، شکیل (Vision) و متنی بیر سورغودا بیرلشدیریر.' },
            { step: '02', title: 'مرحله ۱: وکتور حافظه', detail: 'سورعتلی مودل ایستیفاده‌چی کئچمیشینی وکتور بازادان چاگیریر.' },
            { step: '03', title: 'مرحله ۲: درین دوشونجه', detail: 'اساس مودل دقیق جاواب یازیر و یئنی خاطیره‌لری ساخلاییر.' },
            { step: '04', title: 'نئورال TTS و پلانلار', detail: 'طبیعی سس یاییمی و آبونه سهمیه ایداره ائتمه‌سی.' },
          ],
          highlights: [
            'آز گئجیکمه و یوکسک حافظه دقیقلیگی',
            'داواملی اوزون‌مدتلی وکتور حافظه',
            'طبیعی سس، گؤرمه آنلاما و آبونه سیستمی',
          ],
        },
        'caa-downloader': {
          tagline: 'چوخ‌پلاتفورملو چوخ‌باغلانتیلی دانلود و مدیا موتورو',
          summary:
            'Windows، Linux و macOS اوچون Python و PySide6 ایله قورولموش سورعتلی دانلود مدیری—پارچالی HTTP/2 سورعتلندیرمه، ۵×۱۷ جانلی اسکین موتورو (۸۵ ترکیب + RTL)، +۱۲۰۰ مدیا سایتی، اوتوماتیک هش/آرشیو و مرورگر افزونه‌سی.',
          category: 'دسکتاپ و شبکه',
          status: 'v2.3 · یاییندا',
          problem:
            'کؤهنه دانلود برنامه‌لری یالنیز قدیم Windows گؤرونوشونه باغلیدیر، مدرن HTTP/2 و استریم سایتلاریندا ایلیشیر، رمز و کوکی‌لری آچیق متن کیمی ساخلاییر و جانلی مرورگر پانلی وئرمیر.',
          solution:
            'چوخ‌باغلانتیلی HTTP/2 دانلودلاری، تنبل یوکلنن ۵×۱۷ جانلی اسکین (~22ms آچیلیش و ۶۷٪ آز ویجت)، +۱۲۰۰ سایتدان کلیپ کسمه و SponsorBlock ایله مدیا چکمک، DPAPI رمز خزینه‌سی و جانلی RPC مرورگر افزونه‌سی.',
          architectureSummary:
            'ایزوله SQLite WAL، سیستم رمزله‌مه‌سی، تنبل Qt6 اسکین آغاجلاری و تصدیقلی محلی Native Messaging RPC اوزرینده قورولموش آسنکرون HTTP/2 معمارلیغی.',
          architectureSteps: [
            { step: '01', title: 'پارچالی HTTP/2 موتورو', detail: 'دامنه سمافورلاری، عاغیللی تکرار جهد، آتومیک .part رزروی و Snail Mode ایله چوخ‌باغلانتیلی دانلود.' },
            { step: '02', title: 'تنبل ۵×۱۷ اسکین موتورو', detail: 'یالنیز فعال Qt6 آغاجینی قوراراق ویجت‌لری ۶۷٪ و آچیلیشی ~22ms سویه‌سینه سالیر (۸۵ ترکیب + RTL).' },
            { step: '03', title: 'مدیا، هش و آرشیو', detail: '+۱۲۰۰ سایتدا کلیپ کسمه و SponsorBlock، اوتوماتیک SHA-256/512 یوخلاماسی و Zip-Slip قورومالی آرشیو آچما.' },
            { step: '04', title: 'مرورگر افزونه‌سی و سیستم', detail: 'توپلو لینک توتما و جانلی RPC مینی‌پانللی Chromium/Firefox افزونه‌سی و Windows 11 تسک‌بار ایره‌لیله‌ییشی.' },
          ],
          highlights: [
            '۵ قورولوشلو اسکین × ۱۷ تم (۸۵ جانلی ترکیب)، ۶۷٪ آز ویجت و ~22ms سویوق آچیلیش',
            'Windows، Linux و macOS اوچون اصلی یایینلار، DPAPI خزینه‌سی و SQLite WAL',
            'پارچالی HTTP/2 موتورو، +۱۲۰۰ مدیا سایتی، اوتوماتیک هش/آرشیو و جانلی مرورگر افزونه‌سی',
          ],
        },
        'lightos-portfolio': {
          tagline: 'تفاعلی آتموسفریک شوشه وب سیستمی',
          summary:
            'یونگول وب ایشلتیم سیستمی کیمی قورولموش پورتفولیو—سورعتلی الاستیک فرق کورسورو، پارالاکس ایشیق کوره‌لری، ۳ جانلی تم، تفاعلی ترمینال، سوروشدورولن پنجره‌لر و تام RTL دستکلی ۱۲ دیللی سیستم.',
          category: 'وب سیستم · UI صنعت',
          status: 'بورداسینیز',
          problem:
            'چوخ پورتفولیولار یا ساده قارانلیق قالیبلار، یا دا سورعتی سالان آغیر افکت‌لردن عبارت‌دیر.',
          solution:
            'بوزلو شوشه سطح‌لری، ۶۰fps GPU کورسور فیزیکی، پنجره مدیری و ۱۲ دیللی ترجمه سیستمی بیرلشدیرن یونگول React سیستمی.',
          architectureSummary:
            'ثابیت ۶۰–۱۲۰fps اوچون تمیز GPU آنیماسیونلاری و RAF دؤوره‌لری.',
          architectureSteps: [
            { step: '01', title: 'الاستیک فرق کورسور فیزیکی', detail: 'RAF دؤوره‌سی سورعته گؤره کپسولو حرکت یؤنوندن اوزادیر.' },
            { step: '02', title: '۳ تملی شوشه موتور', detail: 'CSS دگیشن‌لری ایله گون‌باتیمی، زومرود و آچیق تم آراسیندا یوموشاق کئچید.' },
            { step: '03', title: 'پنجره مدیری', detail: 'ترمینال، علاقه و تحلیل پنجره‌لری اوچون سوروشدورمه و Dock باغلانتیسی.' },
            { step: '04', title: '۱۲ دیللی i18n و RTL', detail: 'تورک دیللری آلت منوسو و اوتوماتیک RTL دوزن عکس ائتدیرمه.' },
          ],
          highlights: [
            'ثابیت ۶۰–۱۲۰fps GPU پرفورمانسی',
            'تورک دیللری منوسو داخیل ۱۲ دیل و تام RTL دستگی',
            '۳ پارلاق آتموسفر ایچینده اصل بوزلو شوشه دیزاینی',
          ],
        },
      },
    },
    skills: {
      kicker: '02 // باجاریقلار',
      title: 'تکنولوژی و آلت‌لر',
      subtitle:
        'سورعتلی یاپای ذکا تنظیمله‌مه‌سی، اعتیبارلی سرورسیز API-لر و مدرن شوشه اینترفئیسلر اوچون سئچیلمیش آلت‌لر.',
      categories: {
        ai: 'یاپای ذکا و اوتوماسیون',
        backend: 'بک‌اند و سرورسیز',
        frontend: 'فرانت‌اند و UI',
        infra: 'آلت‌لر و آلت‌یاپی',
      },
    },
    timeline: {
      kicker: '03 // یول خطی',
      title: 'اساس مرحله‌لر',
      subtitle: 'فرانت‌اند مهندسلیگیندن اوتونوم چوخ‌مودلو یاپای ذکا سیستملرینه اینکیشاف.',
      items: [
        {
          year: '2026',
          role: 'موستقیل یاپای ذکا و سیستم معماری',
          org: 'Lumivox، CAA Downloader و اؤزل سیستملر',
          summary: 'سسلی و حافظه‌لی چوخ‌مودلو آژانتلار، چوخ‌پلاتفورملو HTTP/2 دسکتاپ آلت‌لری و آتموسفریک وب سیستم تجربه‌لری.',
          tag: 'ایندی',
        },
        {
          year: '2025',
          role: 'یاپای ذکا اوتوماسیون و سرورسیز مهندسی',
          org: 'Mr.Manager و Light-Assistent',
          summary: 'عملی مضمون آخینلاری و بوش خرجسیز چوخ-LLM توپلوم آژانتلارینین یایینی.',
          tag: 'سیستملر',
        },
        {
          year: '2024',
          role: 'فول‌استک اوتوماسیون گلیشدیریجیسی',
          org: 'مشتری آخینلاری و بوتلار',
          summary: 'LLM تنظیمله‌مه‌سی، معلومات توپلاما خطلری و Python/FastAPI میکروسرویس‌لری.',
          tag: 'اوتوماسیون',
        },
        {
          year: '2023',
          role: 'فرانت‌اند و محصول گلیشدیریجیسی',
          org: 'وب اویقولامالاری و UI',
          summary: 'تمیز React اینترفئیسلری، دیزاین سیستملری و آخیر آنیماسیونلار.',
          tag: 'اساسلار',
        },
      ],
    },
    contact: {
      kicker: '04 // علاقه',
      statusOpen: 'سئچیلمیش امکداشلیقلارا آچیق',
      title: 'سورعتلی و عاغیللی بیر سیستم قوراق.',
      subtitle:
        'فیکرینیزده یاپای ذکا آخینی، چوخ-LLM آژانتی و یا تفاعلی محصول وار؟ تلگرام، X و یا ایمیل ایله علاقه ساخلابین.',
      copyEmail: 'ایمیلی کپی ائت',
      copied: 'کپی اولوندو!',
      emailMe: 'ایمیل',
      quickFormBtn: 'تئز فورم / رزومه',
      windowTitle: 'تئز علاقه و رزومه',
      oneClickEmail: 'بیر کلیکله ایمیل',
      copyBtn: 'کپی',
      cvLabel: 'رزومه',
      resumeTitle: 'رزومه · ۲۰۲۶',
      downloadBtn: 'یوکله',
      savedBtn: 'ساخلاندی',
      nameLabel: 'آدینیز',
      namePlaceholder: 'آراز تبریزی',
      emailLabel: 'ایمیل آدرسی',
      emailPlaceholder: 'araz@studio.ai',
      messageLabel: 'پروژه حاقیندا / پیغام',
      messagePlaceholder: 'قورماق ایسته‌دیگینیز یاپای ذکا آخینی، آژانت و یا محصول حاقیندا یازین...',
      sendBtn: 'پیغام گؤندر',
      sentTitle: 'پیغامینیز آلیندی — تشکرلر!',
      sentBody: 'پیغامینیز قئید اولوندو. عادتاً ۲۴ ساعات ایچینده ایمیل و یا تلگرام ایله جاواب وئریرم.',
      sendAnother: 'باشقا پیغام گؤندر',
      dragHint: 'سوروشدور',
    },
  },

  tk: {
    nav: {
      home: 'Baş sahypa',
      projects: 'Taslamalar',
      skills: 'Başarnyklar',
      timeline: 'Wagt çyzygy',
      contact: 'Habarlaşmak',
    },
    rail: {
      themeTitle: 'Tema',
      themes: {
        sunset: 'Günüň batmagy',
        emerald: 'Zümerret',
        light: 'Açyk',
      },
      languageTitle: 'Dil',
      turkicGroupTitle: 'Türki Diller',
      turkicGroupSubtitle: 'Türk Dilləri · 7 dil',
      back: 'Yza',
    },
    dock: {
      projectsLabel: 'Finder · Taslamalar',
      projectsSub: '5 saýlanan ulgam',
      terminalLabel: 'Terminal',
      terminalSub: 'interaktiw gabyk',
      skillsLabel: 'Başarnyklar',
      skillsSub: 'EA · Serverless · UI',
      timelineLabel: 'Wagt çyzygy',
      timelineSub: 'tapgyrlar 2023–2026',
      contactLabel: 'Rezýume we Habarlaşmak',
      contactSub: 'e-poçta göçür · CV ýükle',
      themeLabel: 'Atmosfera · Tema',
      themeSubPrefix: 'işjeň',
      restoreHint: 'Dikeltmek üçin basyň',
      openHint: 'Seljerme açyk',
    },
    hero: {
      availability: 'Taslamalar üçin elýeterli',
      kicker: 'Moein Light // Portfel OS',
      headlineTop: 'Akyl Ulgamlaryny Gurmak',
      swapDefault: 'Emeli Aň Awtomatlaşdyryş Işläp Düzüjisi',
      swapActive: 'Çalt we Arassa EA Ulgamlaryny Döretmek',
      hintDefault: '✦ görmek üçin üstüne getiriň ýa-da basyň',
      hintActive: '✦ ulgam tertibi işjeň',
      subheadline:
        'Durnukly köp-LLM akymlaryny, serwersiz awtonom agentleri we köp modally ses tejribelerini ýagty aýna interfeýslerde döredýärin.',
      ctaStart: 'Taslama Başlat',
      ctaProjects: 'Taslamalary Gör',
      floatBtn: 'Aýyr',
    },
    terminal: {
      banner: 'LightOS v2.6 // Interaktiw Portfel Terminaly',
      whoamiOutput:
        'Moein Light — Emeli Aň Awtomatlaşdyryş Işläp Düzüjisi\nÝagdaý: ● Taslamalar üçin elýeterli · Köp-LLM Ulgamlary',
      welcomeHint: '"help", "projects" ýazyň ýa-da ýokardaky çalt buýruklara basyň.',
      runLabel: 'Işlet:',
      placeholder: '"help" ýa-da buýruk ýazyň...',
      cleared: 'Terminal arassalandy. Buýruklar üçin "help" ýazyň.',
      helpOutput: [
        'Elýeterli buýruklar:',
        '  help        Buýruk sanawyny görkez',
        '  about       Men hakda we näme döredýärin',
        '  projects    Saýlanan EA ulgamlary (ýa-da: open <project>)',
        '  skills      EA, Serverless we UI tehnologiýalary',
        '  contact     Göni baglanyşyklar we e-poçta (ýa-da: open contact)',
        '  theme       Temany üýtget: theme sunset | emerald | light',
        '  clear       Terminaly arassala',
      ].join('\n'),
      aboutFocus:
        'Üns      : Çalt we arassa EA ulgamlary, köp-LLM akymlary, serwersiz agentler we ses/ýat önümleri.',
      projectsHeader: 'Saýlanan Ulgamlar:',
      projectsTip:
        'Maslahat: "open mr-manager", "open light-assistent", "open lumivox", "open caa-downloader" ýa-da "open lightos-portfolio" ýazyň.',
      contactTip: 'Maslahat: Çalt Habarlaşmak üçin "open contact" ýazyň.',
      themeCurrent: 'Häzirki tema',
      themeSwitched: 'Tema üýtgedildi:',
      themeUnknown: 'Näbelli tema. Synanyşyň: sunset, emerald ýa-da light.',
      openUsage:
        'Ulanyş: open <mr-manager | light-assistent | lumivox | caa-downloader | lightos-portfolio | contact>',
      openContactOk: 'Çalt Habarlaşmak we Rezýume penjiresi açyldy.',
      openProjectOk: 'Taslama seljermesi açyldy:',
      openNotFound: 'Gabat gelýän taslama tapylmady.',
      unknownCmd: 'Buýruk tapylmady. Sanaw üçin "help" ýazyň.',
    },
    projects: {
      kicker: '01 // Saýlanan Ulgamlar',
      title: 'Saýlanan Taslamalar',
      subtitle:
        'Önümçilik EA awtomatlaşdyryş akymlary, serwersiz köp-LLM agentleri, ses ulgamlary we bu Web OS portfeli.',
      demoBtn: 'Demo',
      githubBtn: 'GitHub',
      detailsBtn: 'Jikme-jik',
      sourceBtn: 'Çeşme',
      caseStudySuffix: 'Seljerme',
      sourceTabLabel: 'Çeşme we Gurluş',
      liveDemoBtn: 'Janly Demo',
      codeBtn: 'Kod',
      closedSourceBadge: 'ÝAPYK ÇEŞME · HUSUSY',
      closedSourceTitle: 'Hususy Önümçilik Kod Bazasy',
      closedSourceBody:
        'Bu ulgam ýapyk çeşmelidir we müşderi iş akymlaryny goramak üçin doly kod gizlin saklanýar. Aşakda arassalanan ýokary derejeli modul gurluşy görkezilýär.',
      structureLabel: 'ÝOKARY DEREJELI MODUL GURLUŞY',
      structureCaption: 'Arassalanan arhitektura syny — gizlin maglumatlar ýok',
      inquiryTitle: 'Janly demo ýa-da ýörite taslama isleýärsiňizmi?',
      inquiryBody:
        'Janly görkeziliş, tehniki düşündiriş ýa-da hyzmatdaşlyk üçin göni Telegram arkaly ýazyň.',
      telegramCtaBtn: 'Telegramda Ýaz',
      problemLabel: 'MESELE',
      solutionLabel: 'ÇÖZGÜT',
      architectureLabel: 'ULGAM BINAGÄRLIGI',
      outcomesLabel: 'ESASY NETIJELER',
      stackLabel: 'TEHNOLOGIÝALAR',
      items: {
        'mr-manager': {
          tagline: 'EA Mazmun Awtomatlaşdyryş we Neşir Akymy',
          summary:
            'Awtomatik çeşme ýygnama, brend stiline laýyk LLM gaýtadan ýazma, admin tassyklama nobaty, senenama we analitika.',
          category: 'EA Akymy',
          status: 'Önümçilikde',
          problem:
            'Mazmun toparlary her hepde 15+ sagady çeşmeleri yzarlamaga, gaýtalanmalary aýyrmaga we el bilen meýilleşdirmäge sarp edýär.',
          solution:
            'Semantik gaýtalanma filtri, gurluşly LLM ýazgysy we bir basyşda tassyklama nobaty bolan doly awtomatiki ulgam.',
          architectureSummary: 'Redis nobatlary we PostgreSQL bilen gaýtalanmasyz asinhron işleýiş.',
          architectureSteps: [
            { step: '01', title: 'Çeşme Ýygnama', detail: 'Meýilnamaly skraýperler makalalary ýygnaýar we gaýtalanmalary süzýär.' },
            { step: '02', title: 'Brend LLM Ýazyjy', detail: 'Köp tapgyrly prompt zynjyrlary taýýar taslamalary döredýär.' },
            { step: '03', title: 'Admin Tassyklama', detail: 'Telegram ýa-da web arkaly çalt redaktirleme we bir basyşda tassyklama.' },
            { step: '04', title: 'Senenama we Analitika', detail: 'Iň amatly wagtda awtomatik paýlaşma we görkeziji hasabaty.' },
          ],
          highlights: [
            'El bilen mazmun taýýarlamakda 92% wagt tygşytlamak',
            '45 sekuntdan az wagtda taýýar garalama',
            'Çalt stil täzelemesi bilen tassyklama akymy',
          ],
        },
        'light-assistent': {
          tagline: 'Serwersiz Köp-LLM Jemgyýet Agenti',
          summary:
            'Köp üpjün ediji ätiýaç geçişi, söhbet ýady, awtomatik moderasiýa, derrew terjime we gysgaça mazmun (Serverless Python).',
          category: 'Serwersiz Agent',
          status: 'Işjeň',
          problem:
            'Işjeň jemgyýetler 24/7 moderasiýa we terjime talap edýär, ýöne ýeke API botlary çäklendirmelerde durýar.',
          solution:
            'Köp-LLM ätiýaç geçişli, Redis ýatly we akylly moderasiýaly ýeňil Serverless Python agenti.',
          architectureSummary: 'Boş çykdajysyz serwersiz webhook ulgamy we awtomatik üpjün ediji geçişi.',
          architectureSteps: [
            { step: '01', title: 'Edge Webhook Girişi', detail: 'Gol barlagy we örän pes gijikme bilen işläp taýýarlamak.' },
            { step: '02', title: 'Söhbet Ýady', detail: 'Serwersiz Redis arkaly soňky konteksti saklamak.' },
            { step: '03', title: 'Köp-LLM Ýönlendiriji', detail: 'Gemini, OpenAI we Groq arasynda awtomatik geçiş.' },
            { step: '04', title: 'Moderasiýa we Terjime', detail: 'Howpsuzlyk barlagy, terjime we çekişme gysgaltmasy.' },
          ],
          highlights: [
            '3 üpjün ediji bilen 99.95% ygtybarlylyk',
            'Arassa Serverless Python bilen nol boş çykdajy',
            'Hakyky wagtda köp dilli terjime we gysgaça mazmun',
          ],
        },
        lumivox: {
          tagline: 'Ýat we Sesli Köp Modally EA Agenti',
          summary:
            'Iki tapgyrly LLM sazlaşygy, hemişelik wektor ýady, neýral TTS sesli jogaplar, şekil düşünmek we abuna derejeleri.',
          category: 'Köp Modally EA',
          status: 'Esasy',
          problem:
            'Adaty çatlar öňki gürrüňleri ýatdan çykarýar we ses, şekil hem çuňňur pikirlenmäni birleşdirip bilmeýär.',
          solution:
            'Iki tapgyrly gurluş: 1-nji tapgyr şekili we wektor ýady alýar, 2-nji tapgyr jogaby tebigy TTS sesine öwürýär.',
          architectureSummary: 'Tebigy gepleşik tizligi üçin bölünen kabul ediş, ýat we ses hyzmatlary.',
          architectureSteps: [
            { step: '01', title: 'Köp Modally Kabul Ediş', detail: 'Ses (STT), şekil (Vision) we teksti birleşdirýär.' },
            { step: '02', title: 'Tapgyr 1: Wektor Ýat', detail: 'Çalt model ulanyjy taryhyny wektor bazasyndan alýar.' },
            { step: '03', title: 'Tapgyr 2: Çuňňur Pikirleniş', detail: 'Esasy model takyk jogap berýär we täze ýatlamalary ýazýar.' },
            { step: '04', title: 'Neýral TTS we Abuna', detail: 'Tebigy ses akymy we abuna çäklerini dolandyrmak.' },
          ],
          highlights: [
            'Pes gijikme we ýokary ýat takyklygy',
            'Hemişelik uzak möhletli wektor ýady',
            'Tebigy ses, şekil düşünmek we abuna ulgamy',
          ],
        },
        'caa-downloader': {
          tagline: 'Köp Platformaly Köp Baglanyşykly Ýükleme we Media Motory',
          summary:
            'Windows, Linux we macOS üçin Python & PySide6 esasly çalt iş stoly ýükleme dolandyryjysy—bölekli HTTP/2 tizlendirme, 5×17 janly Skin Motory (85 utgaşma + RTL), +1200 media saýty, awtomatik heş/arhiw we Brauzer Goşundysy.',
          category: 'Iş Stoly we Tor',
          status: 'v2.3 · Neşir',
          problem:
            'Köne ýükleme programmalary diňe köne Windows interfeýslerine bagly bolup, häzirki HTTP/2 we media platformalarynda bökdeýär, parollary açyk tekstde saklaýar we janly brauzer dolandyryşyny bermeýär.',
          solution:
            'Köp baglanyşykly HTTP/2 geçirijisi, ýalta ýüklenýän 5×17 janly skin (~22ms başlangyç, 67% az widjet), +1200 saýtdan klip kesme & SponsorBlock bilen media almak, DPAPI goragy we janly RPC Brauzer Goşundysy.',
          architectureSummary:
            'Aýratyn sapakly SQLite WAL, ulgam şifrlemesi, ýalta Qt6 daragtlary we ýerli Native Messaging RPC bilen işleýän modully asinhron HTTP/2 binagärligi.',
          architectureSteps: [
            { step: '01', title: 'Bölekli HTTP/2 Motory', detail: 'Domen semaforlary, gaýtadan synanyşyk, atomik .part ätiýaçlandyrmasy we Snail Mode bilen köp baglanyşykly ýükleme.' },
            { step: '02', title: 'Ýalta 5×17 Skin Motory', detail: 'Diňe işjeň Qt6 daragtyny gurup, widjetleri 67% we açylyşy ~22ms çenli azaldýar (85 utgaşma + RTL).' },
            { step: '03', title: 'Media, Heş we Arhiw', detail: '+1200 saýtda klip kesme & SponsorBlock, awtomatik SHA-256/512 barlagy we Zip-Slip goragly arhiw açma.' },
            { step: '04', title: 'Brauzer Goşundysy we OS', detail: 'Köpçülikleýin tutma we janly RPC panelli Chromium/Firefox goşundysy hem-de Windows 11 panel görkezijisi.' },
          ],
          highlights: [
            '5 gurluş skin × 17 tema (85 janly utgaşma), 67% az widjet we ~22ms çalt açylyş',
            'Windows, Linux we macOS üçin ýerli neşirler, DPAPI seýfi we SQLite WAL',
            'Bölekli HTTP/2 motory, +1200 media saýty, awtomatik heş/arhiw we janly Brauzer Goşundysy',
          ],
        },
        'lightos-portfolio': {
          tagline: 'Interaktiw Atmosferik Aýna OS',
          summary:
            'Ýeňil web OS hökmünde gurlan portfel—elastik tapawut kursory, paralaks ýagtylyk togalaklary, 3 janly tema, terminal, süýşürilýän penjireler we RTL goldawly 12 dilli ulgam.',
          category: 'Web OS · UI Sungaty',
          status: 'Siz şu ýerde',
          problem: 'Portfelleriň köpüsi ýa statiki gara şablonlar, ýa-da tizligi peseldýän agyr effektler.',
          solution:
            'Buzly aýna interfeýs, 60fps kursor fizikasy, penjire dolandyryjysy we 12 dilli i18n birleşdirilen ýeňil React OS.',
          architectureSummary: 'Durnukly 60–120fps üçin arassa GPU animasiýalary we RAF aýlawlary.',
          architectureSteps: [
            { step: '01', title: 'Elastik Kursor Fizikasy', detail: 'RAF aýlawy tizlige görä kapsulany hereket ugrunda uzaldýar.' },
            { step: '02', title: '3 Temaly Aýna Motory', detail: 'CSS üýtgeýjileri bilen 3 tema arasynda ýumşak geçiş.' },
            { step: '03', title: 'Penjire Dolandyryjysy', detail: 'Terminal, Habarlaşmak we Seljerme penjireleri Dock bilen bagly.' },
            { step: '04', title: '12 Dilli i18n we RTL', detail: 'Türki Diller menýusy we awtomatik RTL uýgunlaşmasy.' },
          ],
          highlights: [
            'Durnukly 60–120fps GPU animasiýalary',
            'Türki diller bilen bilelikde 12 dil we RTL goldawy',
            '3 ýagty atmosferada hakyky buzly aýna dizaýny',
          ],
        },
      },
    },
    skills: {
      kicker: '02 // Mümkinçilikler',
      title: 'Tehnologiýalar we Gurallar',
      subtitle: 'Çalt EA sazlaşygy, durnukly serwersiz API-ler we häzirki zaman aýna interfeýsler üçin saýlanan gurallar.',
      categories: {
        ai: 'Emeli Aň we Awtomatlaşdyryş',
        backend: 'Backend we Serverless',
        frontend: 'Frontend we UI',
        infra: 'Gurallar we Infrastruktura',
      },
    },
    timeline: {
      kicker: '03 // Ýol',
      title: 'Esasy Tapgyrlar',
      subtitle: 'Frontend inženerçiliginden awtonom köp modally EA ulgamlaryna ösüş.',
      items: [
        {
          year: '2026',
          role: 'Özbaşdak EA we Ulgam Binagäri',
          org: 'Lumivox, CAA Downloader we Ýörite Ulgamlar',
          summary: 'Ses we ýatly köp modally agentler, köp platformaly HTTP/2 iş stoly gurallary hem-de interaktiw Web OS tejribeleri.',
          tag: 'HÄZIR',
        },
        {
          year: '2025',
          role: 'EA Awtomatlaşdyryş we Serverless Inženeri',
          org: 'Mr.Manager we Light-Assistent',
          summary: 'Önümçilik mazmun akymlary we boş çykdajysyz köp-LLM jemgyýet agentleri.',
          tag: 'ULGAMLAR',
        },
        {
          year: '2024',
          role: 'Full-Stack Awtomatlaşdyryş Işläp Düzüjisi',
          org: 'Müşderi Akymlary we Botlar',
          summary: 'LLM sazlaşygy, maglumat ýygnama akymlary we Python/FastAPI mikrohyzmatlary.',
          tag: 'AWTOMATLAŞDYRYŞ',
        },
        {
          year: '2023',
          role: 'Frontend we Önüm Işläp Düzüjisi',
          org: 'Web Programmalary we UI',
          summary: 'Arassa React interfeýsleri, dizaýn ulgamlary we ýumşak animasiýalar.',
          tag: 'ESASLAR',
        },
      ],
    },
    contact: {
      kicker: '04 // HABARLAŞMAK',
      statusOpen: 'Saýlanan hyzmatdaşlyklara açyk',
      title: 'Çalt we akylly ulgam guralyň.',
      subtitle:
        'EA akymy, köp-LLM agenti ýa-da interaktiw önüm hakda pikiriňiz barmy? Telegram, X ýa-da e-poçta arkaly ýazyň.',
      copyEmail: 'E-poçtany Göçür',
      copied: 'Göçürildi!',
      emailMe: 'E-poçta',
      quickFormBtn: 'Çalt Forma / CV',
      windowTitle: 'Çalt Habarlaşmak we Rezýume',
      oneClickEmail: 'Bir Basyşda E-poçta',
      copyBtn: 'Göçür',
      cvLabel: 'Terjimehal',
      resumeTitle: 'Rezýume · 2026',
      downloadBtn: 'Ýükle',
      savedBtn: 'Saklandy',
      nameLabel: 'Adyňyz',
      namePlaceholder: 'Serdar Berdiýew',
      emailLabel: 'E-poçta Salgysy',
      emailPlaceholder: 'serdar@studio.ai',
      messageLabel: 'Taslama / Hat',
      messagePlaceholder: 'Döretmek isleýän EA akymyňyz ýa-da önümiňiz hakda ýazyň...',
      sendBtn: 'Hat Iber',
      sentTitle: 'Hatyňyz alyndy — sag boluň!',
      sentBody: 'Hatyňyz kabul edildi. Adatça 24 sagadyň dowamynda e-poçta ýa-da Telegram arkaly jogap berýärin.',
      sendAnother: 'Başga hat iber',
      dragHint: 'süýşür',
    },
  },
};
