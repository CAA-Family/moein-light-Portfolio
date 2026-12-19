import type { Translations } from '../types';

export const PRIMARY_LOCALES: Record<'ar' | 'de' | 'fr' | 'es', Translations> = {
  ar: {
    nav: {
      home: 'الرئيسية',
      projects: 'المشاريع',
      skills: 'المهارات',
      timeline: 'المسيرة',
      contact: 'التواصل',
    },
    rail: {
      themeTitle: 'المظهر',
      themes: {
        sunset: 'غروب',
        emerald: 'زمردي',
        light: 'فاتح',
      },
      languageTitle: 'اللغة',
      turkicGroupTitle: 'اللغات التركية',
      turkicGroupSubtitle: 'Türk Dilləri · 7 لغات',
      back: 'رجوع',
    },
    dock: {
      projectsLabel: 'المشاريع',
      projectsSub: '5 أنظمة مميزة',
      terminalLabel: 'الطرفية',
      terminalSub: 'صدفة تفاعلية عائمة',
      skillsLabel: 'المهارات والتقنيات',
      skillsSub: 'ذكاء اصطناعي · سحابي · واجهات',
      timelineLabel: 'المسيرة الزمنية',
      timelineSub: 'محطات 2023–2026',
      contactLabel: 'السيرة والتواصل',
      contactSub: 'نسخ البريد · تحميل السيرة',
      themeLabel: 'الأجواء والمظهر',
      themeSubPrefix: 'الحالي',
      restoreHint: 'انقر للاستعادة',
      openHint: 'دراسة الحالة مفتوحة',
    },
    hero: {
      availability: 'متاح للمشاريع',
      kicker: 'معين لايت // نظام البورتفوليو',
      headlineTop: 'هندسة الأنظمة الذكية',
      swapDefault: 'مطور أتمتة الذكاء الاصطناعي',
      swapActive: 'بناء أنظمة ذكاء اصطناعي سريعة ونظيفة',
      hintDefault: '✦ مرر المؤشر أو انقر على العبارة',
      hintActive: '✦ وضع الأنظمة نشط',
      subheadline:
        'أصمم وأبني خطوط أنابيب متعددة النماذج اللغوية، ووكلاء سحابيين مستقلين، وتجارب صوتية متعددة الوسائط داخل واجهات زجاجية حديثة.',
      ctaStart: 'ابدأ مشروعاً',
      ctaProjects: 'استعرض المشاريع',
      floatBtn: 'عائم',
    },
    terminal: {
      banner: 'LightOS v2.6 // الصدفة التفاعلية',
      whoamiOutput:
        'معين لايت — مطور أتمتة الذكاء الاصطناعي\nالحالة: ● متاح للمشاريع · أنظمة متعددة النماذج ووكلاء ذكيون',
      welcomeHint: 'اكتب "help" أو "projects" أو انقر على أحد الأوامر السريعة أعلاه.',
      runLabel: 'تشغيل:',
      placeholder: 'اكتب "help" أو أمراً...',
      cleared: 'تم مسح الطرفية. اكتب "help" لعرض الأوامر.',
      helpOutput: [
        'الأوامر المتاحة:',
        '  help        عرض قائمة الأوامر',
        '  about       نبذة عني وما أبنيه',
        '  projects    المشاريع المميزة (أو: open <project>)',
        '  skills      التقنيات الأساسية في الذكاء الاصطناعي والسحابة والواجهات',
        '  contact     روابط التواصل والبريد (أو: open contact)',
        '  theme       تغيير المظهر: theme sunset | emerald | light',
        '  clear       مسح مخرجات الطرفية',
      ].join('\n'),
      aboutFocus:
        'التركيز: أنظمة ذكاء اصطناعي سريعة ونظيفة، أتمتة متعددة النماذج، وكلاء بلا خادم، وتطبيقات صوت وذاكرة.',
      projectsHeader: 'الأنظمة المميزة:',
      projectsTip:
        'نصيحة: اكتب "open mr-manager" أو "open light-assistent" أو "open lumivox" أو "open caa-downloader" أو "open lightos-portfolio".',
      contactTip: 'نصيحة: اكتب "open contact" لفتح نافذة التواصل السريع والسيرة الذاتية.',
      themeCurrent: 'المظهر الحالي',
      themeSwitched: 'تم تبديل المظهر إلى',
      themeUnknown: 'مظهر غير معروف. جرب: sunset أو emerald أو light.',
      openUsage:
        'الاستخدام: open <mr-manager | light-assistent | lumivox | caa-downloader | lightos-portfolio | contact>',
      openContactOk: 'تم فتح نافذة التواصل السريع والسيرة الذاتية.',
      openProjectOk: 'تم فتح دراسة الحالة للمشروع:',
      openNotFound: 'لم يتم العثور على مشروع أو تطبيق مطابق.',
      unknownCmd: 'أمر غير معروف. اكتب "help" لعرض الأوامر المتاحة.',
    },
    projects: {
      kicker: '01 // أنظمة مختارة',
      title: 'المشاريع المميزة',
      subtitle:
        'خطوط أتمتة ذكية للإنتاج، وكلاء متعددون للنماذج اللغوية بلا خادم، وتجارب صوتية متقدمة، إضافةً إلى هذا الموقع الزجاجي التفاعلي.',
      demoBtn: 'معاينة',
      githubBtn: 'جيت هب',
      detailsBtn: 'التفاصيل',
      sourceBtn: 'المصدر',
      caseStudySuffix: 'دراسة حالة',
      sourceTabLabel: 'المصدر والبنية',
      liveDemoBtn: 'معاينة حية',
      codeBtn: 'الكود',
      closedSourceBadge: 'مغلق المصدر · ملكية خاصة',
      closedSourceTitle: 'شيفرة إنتاجية خاصة',
      closedSourceBody:
        'هذا النظام مملوك ومستودعه الكامل خاص لحماية سير عمل العملاء والملكية الفكرية. يوضح العرض أدناه بنية الوحدات على مستوى عالٍ ومُنقّى.',
      structureLabel: 'البنية العامة للوحدات',
      structureCaption: 'نظرة معمارية مُنقّاة — دون كشف أي أسرار أو منطق داخلي',
      inquiryTitle: 'هل ترغب في جولة حية أو نظام مخصص؟',
      inquiryBody:
        'تواصل معي مباشرة عبر تيليغرام لعرض حي أو شرح معماري أو طلب تعاون.',
      telegramCtaBtn: 'تواصل عبر تيليغرام',
      problemLabel: 'المشكلة',
      solutionLabel: 'الحل',
      architectureLabel: 'معمارية النظام',
      outcomesLabel: 'أبرز النتائج',
      stackLabel: 'التقنيات المستخدمة',
      items: {
        'mr-manager': {
          tagline: 'خط أتمتة ونشر المحتوى بالذكاء الاصطناعي',
          summary:
            'جمع تلقائي للمصادر، إعادة صياغة بنماذج لغوية متوافقة مع الهوية، قائمة موافقة للإدارة، تقويم نشر ذكي وتحليلات.',
          category: 'أتمتة ذكية',
          status: 'في الإنتاج',
          problem:
            'تقضي فرق المحتوى أكثر من 15 ساعة أسبوعياً في متابعة المصادر وإزالة التكرار وإعادة الصياغة وجدولة المنشورات يدوياً دون تحليلات موحدة.',
          solution:
            'بناء خط نشر ذكي متكامل يراقب المصادر، ويزيل التكرار دلالياً، ويعيد الصياغة بدقة، ويعرض المسودات للموافقة الفورية مع جدولة وتحليلات.',
          architectureSummary:
            'معمارية غير متزامنة قائمة على الأحداث باستخدام قوائم Redis وقواعد PostgreSQL لضمان عدم تكرار أي منشور.',
          architectureSteps: [
            {
              step: '01',
              title: 'استيعاب المصادر التكيفي',
              detail: 'كاشطات مجدولة تجمع المقالات وتوحد البيانات وتستخدم التضمينات لاستبعاد التكرار.',
            },
            {
              step: '02',
              title: 'إعادة الصياغة بهوية العلامة',
              detail: 'سلاسل موجهات متعددة المراحل تستخلص النقاط الجوهرية وتنسق المسودات.',
            },
            {
              step: '03',
              title: 'قائمة موافقة الإدارة',
              detail: 'مراجعة فورية وتعديل وإعادة توليد النبرة أو اعتماد بنقرة واحدة عبر تيليجرام.',
            },
            {
              step: '04',
              title: 'تقويم المحتوى والتحليلات',
              detail: 'جدولة ذكية لأفضل الأوقات مع تتبع الوصول ومعدل التفاعل.',
            },
          ],
          highlights: [
            'خفض وقت إعداد المحتوى اليدوي بنسبة 92%',
            'تحويل المصدر إلى مسودة جاهزة في أقل من 45 ثانية',
            'اعتماد بشري سريع مع إعادة صياغة فورية للنبرة',
          ],
        },
        'light-assistent': {
          tagline: 'وكيل مجتمعي سحابي متعدد النماذج اللغوية',
          summary:
            'موجّه تبديل تلقائي بين مزودي الذكاء الاصطناعي مع ذاكرة محادثة، إشراف آلي، ترجمة فورية وتلخيص للمحادثات على Python السحابي.',
          category: 'وكيل سحابي',
          status: 'مباشر',
          problem:
            'تحتاج المجتمعات النشطة لإشراف وترجمة وتلخيص على مدار الساعة، بينما تتوقف البوتات التقليدية عند حدود الطلبات وتكلف خوادم خاملة.',
          solution:
            'تطوير وكيل Python بلا خادم مزود بتحويل تلقائي بين عدة مزودي ذكاء اصطناعي، وذاكرة Redis، وحماية آلية ضد الرسائل المزعجة.',
          architectureSummary:
            'معالجات Webhook سحابية بلا تكلفة خمول مع قاطع دائرة ذكي للتبديل التلقائي بين المزودين.',
          architectureSteps: [
            {
              step: '01',
              title: 'بوابة Webhook الطرفية',
              detail: 'تتحقق من التوقيع وتضبط معدل الطلبات بزمن استجابة فائق السرعة.',
            },
            {
              step: '02',
              title: 'ذاكرة محادثة ديناميكية',
              detail: 'استرجاع سياق الغرفة من Redis السحابي مع إدارة ذكية لعدد الرموز.',
            },
            {
              step: '03',
              title: 'موجّه التبديل متعدد النماذج',
              detail: 'تبديل سلس بين Gemini وOpenAI وGroq عند أي عطل أو تأخير.',
            },
            {
              step: '04',
              title: 'الإشراف والترجمة والتلخيص',
              detail: 'فحص أمان فوري، ترجمة متعددة اللغات، وملخصات منظمة للنقاشات.',
            },
          ],
          highlights: [
            'اعتمادية استجابة 99.95% عبر تبديل تلقائي بين 3 مزودين',
            'تكلفة خمول صفرية عبر التنفيذ السحابي النقي',
            'ترجمة متعددة اللغات وتلخيص فوري للنقاشات',
          ],
        },
        lumivox: {
          tagline: 'وكيل ذكاء اصطناعي متعدد الوسائط بالذاكرة والصوت',
          summary:
            'تنظيم ثنائي المراحل للنماذج اللغوية مع ذاكرة متجهية طويلة المدى، ردود صوتية عصبية TTS، فهم بصري وباقات اشتراك.',
          category: 'ذكاء متعدد الوسائط',
          status: 'رئيسي',
          problem:
            'معظم واجهات المحادثة تنسى السياق السابق وتعجز عن الموازنة بين سرعة الرد وعمق التحليل ودمج الصوت والصورة.',
          solution:
            'تصميم معمارية من مرحلتين: المرحلة الأولى تفهم الصور وتسترجع الذاكرة المتجهية، والثانية تصيغ إجابات عميقة تبث كصوت عصبي طبيعي.',
          architectureSummary:
            'فصل خدمات الإدراك والذاكرة والاستدلال وتوليد الصوت لتحقيق استجابة محادثة طبيعية وعدّاد استخدام دقيق.',
          architectureSteps: [
            {
              step: '01',
              title: 'طبقة الإدراك متعدد الوسائط',
              detail: 'توحيد الرسائل الصوتية والصور والنصوص في حزمة معالجة واحدة.',
            },
            {
              step: '02',
              title: 'المرحلة 1: النية والذاكرة المتجهية',
              detail: 'نموذج سريع يستخرج الكيانات ويستدعي الذكريات الدلالية طويلة المدى.',
            },
            {
              step: '03',
              title: 'المرحلة 2: الاستدلال العميق',
              detail: 'النموذج الرئيسي يصيغ رداً دقيقاً مع تحديث الذاكرة بشكل غير متزامن.',
            },
            {
              step: '04',
              title: 'الصوت العصبي وباقات الاشتراك',
              detail: 'بث ردود صوتية معبرة وإدارة حصص الاستخدام والاشتراكات.',
            },
          ],
          highlights: [
            'معمارية المرحلتين تقلل التأخير وترفع دقة استرجاع الذاكرة',
            'ذاكرة متجهية طويلة المدى مع تقطير تلقائي للخبرات',
            'دعم أصيل للصوت والرؤية البصرية وباقات الاشتراك',
          ],
        },
        'caa-downloader': {
          tagline: 'مدير تنزيل متعدد الاتصالات ومحرك وسائط عابر للمنصات',
          summary:
            'مدير تنزيل مكتبي سريع مبني بـ Python وPySide6 لأنظمة Windows وLinux وmacOS—يضم تسريع HTTP/2 متعدد الاتصالات، محرك مظاهر 5×17 (85 تركيبة حية مع RTL)، دعم +1200 موقع وسائط، فحص التجزئة وفك الضغط، وإضافة متصفح متكاملة.',
          category: 'سطح المكتب والشبكات',
          status: 'v2.3 · إصدار',
          problem:
            'برامج التنزيل التقليدية مقيدة بنظام Windows وواجهات قديمة، وتتعثر مع HTTP/2 ومنصات البث الحديثة، وتحفظ بيانات الوكيل والجلسات كنص صريح دون لوحة تحكم حية بالمتصفح.',
          solution:
            'تطوير محرك تنزيل عابر للمنصات بـ Python وQt6 مع تعدد اتصالات HTTP/2، وتحميل كسول لـ 5 واجهات × 17 مظهراً (~22ms بدء بارد و67% عناصر أقل)، ودعم +1200 موقع مع قص الفيديو وSponsorBlock، وتشفير الأسرار عبر النظام.',
          architectureSummary:
            'معمارية عمال HTTP/2 ووسائط غير متزامنة مدعومة بقاعدة SQLite WAL معزولة الخيوط، وتشفير DPAPI، وتحميل كسول لشجرة Qt6، واتصال RPC محلي موثق مع المتصفح.',
          architectureSteps: [
            {
              step: '01',
              title: 'محرك HTTP/2 متعدد الأجزاء',
              detail: 'تنزيل متكيف متعدد الاتصالات مع محدد اتصالات لكل مضيف، وإعادة محاولة ذكية، وحجز ذري لملفات .part، ووضع Snail Mode.',
            },
            {
              step: '02',
              title: 'محرك واجهات كسول 5×17',
              detail: 'يبني شجرة الواجهة النشطة فقط ليقلص العناصر بنسبة 67% وزمن الاستيراد إلى ~22ms عبر 85 تركيبة مع دعم RTL.',
            },
            {
              step: '03',
              title: 'الوسائط والتجزئة والأرشيف',
              detail: 'يدعم +1200 موقع مع قص المقاطع وSponsorBlock، والتحقق التلقائي SHA-256/512، وفك الضغط الآمن من Zip-Slip.',
            },
            {
              step: '04',
              title: 'إضافة المتصفح وتكامل النظام',
              detail: 'إضافة لـ Chromium وFirefox مع التقاط جماعي ولوحة RPC منبثقة حية، وشريط تقدم Windows 11 وإشعارات تفاعلية.',
            },
          ],
          highlights: [
            '5 واجهات هيكلية × 17 مظهراً (85 تركيبة حية) مع تقليل العناصر 67% وبدء ~22ms',
            'إصدارات أصلية لـ Windows وLinux وmacOS مع خزنة أسرار DPAPI وSQLite WAL',
            'محرك HTTP/2 مجزأ، +1200 موقع وسائط، تحقق وفك ضغط تلقائي وإضافة متصفح حية',
          ],
        },
        'lightos-portfolio': {
          tagline: 'نظام ويب زجاجي تفاعلي ومضيء',
          summary:
            'موقع أعمال شخصي مصمم كنظام تشغيل خفيف على الويب—يضم مؤشراً مرناً بفيزياء السرعة والتباين، تدرجات ضوئية متحركة، 3 مظاهر حية، طرفية تفاعلية، نوافذ قابلة للسحب، ومحرك ترجمة لـ 12 لغة مع دعم كامل لـ RTL.',
          category: 'نظام ويب · واجهات',
          status: 'أنت هنا',
          problem:
            'معظم مواقع المطورين إما قوالب داكنة جامدة أو مشاهد ثقيلة تضر بسهولة القراءة والأداء وتفتقر للطابع التفاعلي المتقن.',
          solution:
            'هندسة نظام شبه تشغيلي خفيف بـ React يجمع الزجاج المصنفر المتعدد الطبقات، وتدرجات البارالاكس، ومؤشر التمدد المرن، والنوافذ العائمة، ومحرك ترجمة كامل لـ 12 لغة.',
          architectureSummary:
            'حركات مسرّعة بالكامل عبر GPU مع حلقة RAF خالية من إعادة التصيير لضمان 60–120 إطاراً في الثانية.',
          architectureSteps: [
            {
              step: '01',
              title: 'فيزياء المؤشر المرن',
              detail: 'حلقة RAF تحسب متجه السرعة لتدوير وتمديد كبسولة mix-blend-difference بسلاسة.',
            },
            {
              step: '02',
              title: 'محرك الزجاج و3 مظاهر حية',
              detail: 'متغيرات CSS تبدّل بسلاسة بين الغروب والزمردي والفاتح المصنفر دون إعادة تخطيط.',
            },
            {
              step: '03',
              title: 'مدير نوافذ قابل للسحب',
              detail: 'نظام طبقات z-index يدير الطرفية ونافذة التواصل ودراسات الحالة مع التصغير للرصيف.',
            },
            {
              step: '04',
              title: 'محرك 12 لغة ودعم RTL كامل',
              detail: 'قواميس موثقة بالأنواع مع قائمة اللغات التركية وعكس تلقائي للتخطيط والخطوط العربية.',
            },
          ],
          highlights: [
            'أداء ثابت 60–120fps عبر تحويلات GPU المباشرة',
            'دعم 12 لغة عالمية وتركية مع عكس RTL أصيل',
            'زجاج مصنفر متكامل عبر 3 أجواء لونية مضيئة',
          ],
        },
      },
    },
    skills: {
      kicker: '02 // القدرات',
      title: 'المهارات والأدوات',
      subtitle:
        'مجموعة مختارة من التقنيات لتنسيق الذكاء الاصطناعي بزمن استجابة منخفض وواجهات زجاجية حديثة.',
      categories: {
        ai: 'الذكاء الاصطناعي والأتمتة',
        backend: 'الخلفية والحوسبة السحابية',
        frontend: 'الواجهات الأمامية',
        infra: 'الأدوات والبنية التحتية',
      },
    },
    timeline: {
      kicker: '03 // المسار',
      title: 'المحطات الرئيسية',
      subtitle:
        'التطور من هندسة الواجهات الأمامية إلى بناء أنظمة الأتمتة والوكلاء متعددي الوسائط.',
      items: [
        {
          year: '2026',
          role: 'مهندس أنظمة وذكاء اصطناعي مستقل',
          org: 'Lumivox و CAA Downloader وأنظمة مخصصة',
          summary:
            'بناء وكلاء ذكيين بالصوت والذاكرة، وتطبيقات سطح مكتب وشبكات HTTP/2 عابرة للمنصات، وتجارب ويب تفاعلية عالية الإتقان.',
          tag: 'حالياً',
        },
        {
          year: '2025',
          role: 'مهندس أتمتة وحوسبة سحابية',
          org: 'Mr.Manager و Light-Assistent',
          summary:
            'إطلاق خطوط نشر محتوى آلية ووكلاء مجتمعيين متعددي النماذج يعملون بلا خادم وبتكلفة خمول صفرية.',
          tag: 'أنظمة',
        },
        {
          year: '2024',
          role: 'مطور أتمتة متكامل',
          org: 'سير عمل العملاء والبوتات',
          summary:
            'تخصص عميق في تنسيق النماذج اللغوية، خطوط جمع البيانات، وتطبيقات Python وFastAPI.',
          tag: 'أتمتة',
        },
        {
          year: '2023',
          role: 'مطور واجهات ومنتجات ويب',
          org: 'تطبيقات الويب وهندسة UI',
          summary:
            'التركيز على واجهات React النظيفة، أنظمة التصميم، والحركة السلسة عالية الجودة.',
          tag: 'تأسيس',
        },
      ],
    },
    contact: {
      kicker: '04 // تواصل',
      statusOpen: 'متاح لتعاونات مختارة',
      title: 'لنبني معاً نظاماً سريعاً وذكياً.',
      subtitle:
        'لديك فكرة أتمتة أو وكيل ذكي أو منتج تفاعلي؟ تواصل مباشرة عبر تيليجرام أو X أو البريد الإلكتروني.',
      copyEmail: 'نسخ البريد',
      copied: 'تم النسخ!',
      emailMe: 'مراسلة',
      quickFormBtn: 'نموذج سريع / السيرة',
      windowTitle: 'التواصل السريع والسيرة الذاتية',
      oneClickEmail: 'نسخ البريد بنقرة',
      copyBtn: 'نسخ',
      cvLabel: 'السيرة الذاتية',
      resumeTitle: 'السيرة · 2026',
      downloadBtn: 'تحميل',
      savedBtn: 'تم الحفظ',
      nameLabel: 'الاسم',
      namePlaceholder: 'أحمد العلي',
      emailLabel: 'البريد الإلكتروني',
      emailPlaceholder: 'name@studio.ai',
      messageLabel: 'تفاصيل المشروع / الرسالة',
      messagePlaceholder: 'أخبرني عن نظام الذكاء الاصطناعي أو المنتج الذي تريد بناءه...',
      sendBtn: 'إرسال الرسالة',
      sentTitle: 'تم استلام رسالتك — شكراً لك!',
      sentBody: 'تم تسجيل رسالتك بنجاح. أرد عادة خلال 24 ساعة عبر البريد أو تيليجرام.',
      sendAnother: 'إرسال رسالة أخرى',
      dragHint: 'سحب',
    },
  },

  de: {
    nav: {
      home: 'Start',
      projects: 'Projekte',
      skills: 'Skills',
      timeline: 'Verlauf',
      contact: 'Kontakt',
    },
    rail: {
      themeTitle: 'Design',
      themes: {
        sunset: 'Sunset',
        emerald: 'Smaragd',
        light: 'Hell',
      },
      languageTitle: 'Sprache',
      turkicGroupTitle: 'Turksprachen',
      turkicGroupSubtitle: 'Türk Dilləri · 7 Sprachen',
      back: 'Zurück',
    },
    dock: {
      projectsLabel: 'Finder · Projekte',
      projectsSub: '5 ausgewählte Systeme',
      terminalLabel: 'Terminal',
      terminalSub: 'interaktive Shell',
      skillsLabel: 'Skills & Stack',
      skillsSub: 'KI · Serverless · UI',
      timelineLabel: 'Meilensteine',
      timelineSub: 'Verlauf 2023–2026',
      contactLabel: 'Kontakt & Lebenslauf',
      contactSub: 'E-Mail kopieren · CV laden',
      themeLabel: 'Atmosphäre · Theme',
      themeSubPrefix: 'aktiv',
      restoreHint: 'Wiederherstellen',
      openHint: 'Fallstudie geöffnet',
    },
    hero: {
      availability: 'Verfügbar für Projekte',
      kicker: 'Moein Light // Portfolio OS',
      headlineTop: 'Intelligenz als Architektur',
      swapDefault: 'KI-Automatisierungsentwickler',
      swapActive: 'Schnelle & saubere KI-Systeme bauen',
      hintDefault: '✦ zum Enthüllen hovern oder tippen',
      hintActive: '✦ Systemmodus aktiv',
      subheadline:
        'Ich entwickle robuste Multi-LLM-Pipelines, serverlose autonome Agenten und multimodale Spracherlebnisse—eingebettet in lichtdurchflutete Glasoberflächen.',
      ctaStart: 'Projekt starten',
      ctaProjects: 'Projekte ansehen',
      floatBtn: 'Lösen',
    },
    terminal: {
      banner: 'LightOS v2.6 // Interaktive Portfolio-Shell',
      whoamiOutput:
        'Moein Light — KI-Automatisierungsentwickler\nStatus: ● Verfügbar für Projekte · Multi-LLM-Systeme & Agenten',
      welcomeHint: 'Tippe "help", "projects" oder klicke oben auf einen Befehl.',
      runLabel: 'Start:',
      placeholder: '"help" oder Befehl eingeben...',
      cleared: 'Terminal geleert. Tippe "help" für alle Befehle.',
      helpOutput: [
        'Verfügbare Befehle:',
        '  help        Diese Befehlsübersicht anzeigen',
        '  about       Über mich & meinen Fokus',
        '  projects    Ausgewählte KI-Systeme (oder: open <project>)',
        '  skills      Tech-Stack in KI, Serverless & UI',
        '  contact     Direktlinks & E-Mail (oder: open contact)',
        '  theme       Theme wechseln: theme sunset | emerald | light',
        '  clear       Ausgabe leeren',
      ].join('\n'),
      aboutFocus:
        'Fokus    : Schnelle, saubere KI-Systeme, Multi-LLM-Pipelines, Serverless-Agenten,\n           multimodale Sprach-/Memory-Produkte und Frosted-Glass-UIs.',
      projectsHeader: 'Ausgewählte Systeme:',
      projectsTip:
        'Tipp: Nutze "open mr-manager", "open light-assistent", "open lumivox", "open caa-downloader" oder "open lightos-portfolio".',
      contactTip: 'Tipp: Nutze "open contact" für Schnellkontakt & Lebenslauf.',
      themeCurrent: 'Aktuelles Theme',
      themeSwitched: 'Theme gewechselt zu',
      themeUnknown: 'Unbekanntes Theme. Wähle: sunset, emerald oder light.',
      openUsage:
        'Nutzung: open <mr-manager | light-assistent | lumivox | caa-downloader | lightos-portfolio | contact>',
      openContactOk: 'Schnellkontakt- & Lebenslauf-Fenster geöffnet.',
      openProjectOk: 'Fallstudie geöffnet für',
      openNotFound: 'Kein passendes Projekt oder App gefunden.',
      unknownCmd: 'Unbekannter Befehl. Tippe "help" für verfügbare Befehle.',
    },
    projects: {
      kicker: '01 // Ausgewählte Systeme',
      title: 'Ausgewählte Projekte',
      subtitle:
        'Produktive KI-Automatisierungen, serverlose Multi-LLM-Agenten, multimodale Plattformen und dieses Web-OS. Klicke auf Details für die Architektur.',
      demoBtn: 'Demo',
      githubBtn: 'GitHub',
      detailsBtn: 'Details',
      sourceBtn: 'Quelle',
      caseStudySuffix: 'Fallstudie',
      sourceTabLabel: 'Quelle & Struktur',
      liveDemoBtn: 'Live-Demo',
      codeBtn: 'Code',
      closedSourceBadge: 'CLOSED SOURCE · PROPRIETÄR',
      closedSourceTitle: 'Private Produktions-Codebasis',
      closedSourceBody:
        'Dieses System ist proprietär und das vollständige Repository bleibt privat, um Kunden-Workflows und geistiges Eigentum zu schützen. Unten findest du eine bereinigte Modulübersicht.',
      structureLabel: 'HIGH-LEVEL MODULSTRUKTUR',
      structureCaption: 'Bereinigte Architekturübersicht — keine Geheimnisse oder Geschäftslogik',
      inquiryTitle: 'Interesse an einer Live-Demo oder Maßanfertigung?',
      inquiryBody:
        'Schreib mir direkt auf Telegram für eine Live-Demo, Architektur-Walkthrough oder Projektanfrage.',
      telegramCtaBtn: 'Auf Telegram schreiben',
      problemLabel: 'DAS PROBLEM',
      solutionLabel: 'DIE LÖSUNG',
      architectureLabel: 'SYSTEMARCHITEKTUR',
      outcomesLabel: 'ERGEBNISSE',
      stackLabel: 'TECH-STACK',
      items: {
        'mr-manager': {
          tagline: 'KI-Content-Automatisierung & Publishing-Pipeline',
          summary:
            'Automatisches Quellen-Scraping, markengerechtes LLM-Rewriting, Admin-Freigabeschlange, Content-Kalender und Analytik.',
          category: 'KI-Pipeline',
          status: 'Produktiv',
          problem:
            'Redaktionsteams verbringen über 15 Stunden pro Woche mit Quellensuche, Duplikatprüfung, Tonalitätsanpassung und manueller Planung.',
          solution:
            'Vollautomatische KI-Publishing-Pipeline mit semantischer Deduplizierung, strukturiertem LLM-Rewriting, Ein-Klick-Freigabe und automatischer Ausspielung.',
          architectureSummary:
            'Ereignisgesteuerte asynchrone Worker-Pipeline mit Redis-Queues und PostgreSQL-Zustandsmaschinen.',
          architectureSteps: [
            { step: '01', title: 'Adaptive Quellenaufnahme', detail: 'Scraper sammeln Feeds, normalisieren Metadaten und filtern Duplikate via Embeddings.' },
            { step: '02', title: 'Marken-LLM-Rewriter', detail: 'Mehrstufige Prompt-Ketten erstellen kanalgerechte Entwürfe mit Qualitätswert.' },
            { step: '03', title: 'Admin-Freigabeschlange', detail: 'Redakteure prüfen, generieren Tonalität neu oder geben per Klick frei.' },
            { step: '04', title: 'Kalender & Analytik', detail: 'Optimale Zeitfenster-Planung mit Tracking von Reichweite und Klickraten.' },
          ],
          highlights: [
            '92% weniger manueller Kuratierungsaufwand',
            'Entwürfe in unter 45 Sekunden dank semantischer Deduplizierung',
            'Human-in-the-Loop-Freigabe mit sofortiger Ton-Regenerierung',
          ],
        },
        'light-assistent': {
          tagline: 'Serverloser Multi-LLM-Community-Agent',
          summary:
            'Multi-Provider-KI-Fallback-Router mit Chat-Gedächtnis, automatischer Moderation, Sofortübersetzung und Thread-Zusammenfassung in Python.',
          category: 'Serverless Agent',
          status: 'Live',
          problem:
            'Aktive Communities benötigen 24/7-Moderation und Zusammenfassungen, doch Einzelanbieter-Bots scheitern an Rate-Limits und verursachen Leerlaufkosten.',
          solution:
            'Schlanker Serverless-Python-Agent mit automatischem Multi-LLM-Failover, Redis-Kontextspeicher und richtlinienbasierter Moderation.',
          architectureSummary:
            'Serverlose Webhook-Handler ohne Leerlaufkosten mit deterministischem Provider-Circuit-Breaker.',
          architectureSteps: [
            { step: '01', title: 'Edge-Webhook-Eingang', detail: 'Signaturprüfung, Rate-Limiting und minimale Kaltstart-Latenz.' },
            { step: '02', title: 'Gleitendes Chat-Gedächtnis', detail: 'Kontextabruf aus Serverless-Redis mit automatischem Token-Budget.' },
            { step: '03', title: 'Multi-LLM-Fallback-Router', detail: 'Nahtloses Failover über Gemini, OpenAI und Groq.' },
            { step: '04', title: 'Moderation & Übersetzung', detail: 'Echtzeit-Sicherheitsprüfung, Übersetzung und Thread-Digests.' },
          ],
          highlights: [
            '99,95% Antwortzuverlässigkeit durch 3-Provider-Fallback',
            '0 € Leerlaufkosten durch reine Serverless-Ausführung',
            'Mehrsprachige Sofortübersetzung und Thread-Zusammenfassungen',
          ],
        },
        lumivox: {
          tagline: 'Multimodaler KI-Agent mit Gedächtnis & Sprache',
          summary:
            'Zweistufige LLM-Orchestrierung mit Vektor-Langzeitgedächtnis, neuronaler TTS-Sprachausgabe, Bilderkennung und Abo-Stufen.',
          category: 'Multimodale KI',
          status: 'Flaggschiff',
          problem:
            'Herkömmliche Chat-Wrapper vergessen vergangene Gespräche und trennen Sprache, Text und Bildverständnis.',
          solution:
            'Zweistufige Pipeline: Stufe 1 verarbeitet Bilder und ruft Vektor-Erinnerungen ab; Stufe 2 generiert fundierte Antworten direkt als neuronale Stimme.',
          architectureSummary:
            'Entkoppelte Wahrnehmungs-, Speicher-, Reasoning- und Audio-Synthese-Dienste mit nutzungsbasierter Abrechnung.',
          architectureSteps: [
            { step: '01', title: 'Multimodale Wahrnehmung', detail: 'Vereint Sprache (STT), Bilder (Vision) und Text in einer einheitlichen Anfrage.' },
            { step: '02', title: 'Stufe 1: Intent & Vektorspeicher', detail: 'Schnelles Routing-Modell ruft episodischen Nutzerkontext ab.' },
            { step: '03', title: 'Stufe 2: Tiefes Reasoning', detail: 'Hauptmodell formuliert präzise Antworten und destilliert neue Erinnerungen.' },
            { step: '04', title: 'Neuronales TTS & Tarife', detail: 'Streamt natürliche Sprachantworten und verwaltet Kontingente.' },
          ],
          highlights: [
            'Geringere Latenz bei höherer Erinnerungsgenauigkeit',
            'Persistentes Vektor-Langzeitgedächtnis',
            'Sprache, Bildverständnis und abgestufte Abo-Modelle',
          ],
        },
        'caa-downloader': {
          tagline: 'Plattformübergreifender Multi-Connection-Download- & Media-Manager',
          summary:
            'Schneller Python- & PySide6-Download-Manager für Windows, Linux und macOS—mit segmentierter HTTP/2-Beschleunigung, 5×17 Live-Skin-Engine (85 Kombis + RTL), +1.200 Medienseiten, Auto-Checksum/Archiv und Browser-Erweiterung.',
          category: 'Desktop & Netzwerk',
          status: 'v2.3 · Release',
          problem:
            'Klassische Download-Manager sind oft auf veraltete Windows-UIs beschränkt, scheitern an HTTP/2 und modernen Medienplattformen, speichern Zugangsdaten im Klartext und bieten keine Live-Browsersteuerung.',
          solution:
            'Plattformübergreifende Python- & Qt6-Engine mit adaptivem HTTP/2-Multiplexing, Lazy-Skin-Mounting (5×17 Kombis, ~22ms Kaltstart, 67% weniger Widgets), +1.200 Medienseiten inkl. Clip-Trimming & SponsorBlock, DPAPI-Verschlüsselung und RPC-Browser-Add-on.',
          architectureSummary:
            'Modulare asynchrone HTTP/2- und Medien-Worker mit Thread-isoliertem SQLite-WAL, OS-Secret-Verschlüsselung, Lazy-Qt6-Skins und authentifiziertem Native-Messaging-RPC.',
          architectureSteps: [
            { step: '01', title: 'Segmentierte HTTP/2-Engine', detail: 'Adaptive Multi-Connection-Downloads mit Host-Semaphoren, Backoff + Jitter, atomarer .part-Reservierung und Snail Mode.' },
            { step: '02', title: 'Lazy 5×17 Skin-Engine', detail: 'Lädt nur den aktiven Qt6-Widget-Baum (67% weniger Widgets, ~22ms Import) über 85 Live-Kombinationen inkl. RTL.' },
            { step: '03', title: 'Medien, Hash & Archive', detail: '+1.200 Seiten mit Clip-Schnitt & SponsorBlock, automatischer SHA-256/512-Prüfung und Zip-Slip-sicherem Entpacken.' },
            { step: '04', title: 'Browser-Add-on & OS-Shell', detail: 'Chromium/Firefox-Erweiterung mit Batch-Capture & Live-Popup-Dashboard sowie Windows-11-Taskleistenfortschritt.' },
          ],
          highlights: [
            '5 strukturelle Skins × 17 Themes (85 Kombis) bei 67% weniger Widgets & ~22ms Kaltstart',
            'Native Releases für Windows, Linux & macOS mit DPAPI-Tresor & SQLite WAL',
            'Segmentierte HTTP/2-Engine, +1.200 Medienseiten, Auto-Hash/Entpacken & Browser-Add-on',
          ],
        },
        'lightos-portfolio': {
          tagline: 'Interaktives atmosphärisches Glas-OS',
          summary:
            'Ein modernes Portfolio als leichtgewichtiges Web-OS—mit elastischem Difference-Cursor, Parallax-Mesh-Verläufen, 3 Live-Themes, Terminal, verschiebbaren Fenstern und 12-Sprachen-i18n inkl. RTL.',
          category: 'Web-OS · UI Craft',
          status: 'Aktiv',
          problem:
            'Viele Portfolios sind entweder statische dunkle Vorlagen oder schwere 3D-Seiten mit schlechter Lesbarkeit und Rucklern.',
          solution:
            'Leichtgewichtige React-Semi-OS-Architektur mit echtem Frosted Glass, GPU-beschleunigter Cursor-Physik, Fenstermanager und 12-Sprachen-Engine.',
          architectureSummary:
            'Reine GPU-Composited-Animationen mit zero-re-render RAF-Schleifen für konstante 60–120fps.',
          architectureSteps: [
            { step: '01', title: 'Elastische Difference-Physik', detail: 'RAF-Schleife berechnet Geschwindigkeitsvektor für dynamische Kapsel-Verformung.' },
            { step: '02', title: '3-Theme-Glas-Engine', detail: 'Nahtlose CSS-Variablen-Übergänge zwischen Sunset, Smaragd und Hell.' },
            { step: '03', title: 'OS-Fenstermanager', detail: 'Z-Index-Verwaltung für Terminal, Schnellkontakt und Fallstudien mit Dock-Integration.' },
            { step: '04', title: '12-Sprachen-i18n & RTL', detail: 'Typisierte Übersetzungen, verschachteltes Turksprachen-Menü und automatisches RTL.' },
          ],
          highlights: [
            'Konstante 60–120fps durch direkte RAF-Transformationen',
            '12 Sprachen inkl. Turksprachen-Untermenü & nativer RTL-Spiegelung',
            'Echtes Frosted Glass in drei leuchtenden Atmosphären',
          ],
        },
      },
    },
    skills: {
      kicker: '02 // Kompetenzen',
      title: 'Tech-Stack & Tools',
      subtitle:
        'Sorgfältig gewählte Technologien für schnelle KI-Orchestrierung, robuste APIs und moderne Glas-Interfaces.',
      categories: {
        ai: 'KI & Automatisierung',
        backend: 'Backend & Serverless',
        frontend: 'Frontend & UI',
        infra: 'Tools & Infrastruktur',
      },
    },
    timeline: {
      kicker: '03 // Werdegang',
      title: 'Meilensteine',
      subtitle: 'Entwicklung vom Frontend-Handwerk hin zu autonomen KI-Systemen.',
      items: [
        {
          year: '2026',
          role: 'Unabhängiger KI- & Systemarchitekt',
          org: 'Lumivox, CAA Downloader & Maßgeschneiderte Systeme',
          summary: 'Entwicklung multimodaler Sprach-/Memory-Agenten, plattformübergreifender HTTP/2-Desktop-Tools sowie interaktiver Web-OS-Interfaces.',
          tag: 'AKTUELL',
        },
        {
          year: '2025',
          role: 'KI-Automatisierungs- & Serverless-Engineer',
          org: 'Mr.Manager & Light-Assistent',
          summary: 'Produktive Content-Pipelines und serverlose Multi-LLM-Community-Agenten ohne Leerlaufkosten.',
          tag: 'SYSTEME',
        },
        {
          year: '2024',
          role: 'Full-Stack-Automatisierungsentwickler',
          org: 'Kunden-Workflows & Bots',
          summary: 'Spezialisierung auf LLM-Orchestrierung, Scraping-Pipelines und Python/FastAPI-Services.',
          tag: 'AUTOMATION',
        },
        {
          year: '2023',
          role: 'Frontend- & Produktentwickler',
          org: 'Web-Apps & UI-Engineering',
          summary: 'Fokus auf React-Interfaces, Designsysteme und flüssige Mikro-Interaktionen.',
          tag: 'GRUNDLAGEN',
        },
      ],
    },
    contact: {
      kicker: '04 // KONTAKT',
      statusOpen: 'Offen für ausgewählte Projekte',
      title: 'Lass uns etwas Schnelles & Intelligentes bauen.',
      subtitle:
        'Du planst einen KI-Workflow, Multi-LLM-Agenten oder ein interaktives Produkt? Schreib mir über Telegram, X oder E-Mail.',
      copyEmail: 'E-Mail kopieren',
      copied: 'Kopiert!',
      emailMe: 'E-Mail',
      quickFormBtn: 'Schnellformular / CV',
      windowTitle: 'Schnellkontakt & Lebenslauf',
      oneClickEmail: 'Ein-Klick-E-Mail',
      copyBtn: 'Kopieren',
      cvLabel: 'Lebenslauf',
      resumeTitle: 'Lebenslauf · 2026',
      downloadBtn: 'Laden',
      savedBtn: 'Gespeichert',
      nameLabel: 'Dein Name',
      namePlaceholder: 'Max Weber',
      emailLabel: 'E-Mail-Adresse',
      emailPlaceholder: 'max@studio.ai',
      messageLabel: 'Projektbeschreibung / Nachricht',
      messagePlaceholder: 'Erzähl mir von deinem KI-Workflow, Agenten oder Produkt...',
      sendBtn: 'Nachricht senden',
      sentTitle: 'Nachricht erhalten — vielen Dank!',
      sentBody: 'Deine Anfrage wurde erfasst. Ich antworte normalerweise innerhalb von 24 Stunden.',
      sendAnother: 'Weitere Nachricht senden',
      dragHint: 'ziehen',
    },
  },

  fr: {
    nav: {
      home: 'Accueil',
      projects: 'Projets',
      skills: 'Compétences',
      timeline: 'Parcours',
      contact: 'Contact',
    },
    rail: {
      themeTitle: 'Thème',
      themes: {
        sunset: 'Sunset',
        emerald: 'Émeraude',
        light: 'Clair',
      },
      languageTitle: 'Langue',
      turkicGroupTitle: 'Langues turciques',
      turkicGroupSubtitle: 'Türk Dilləri · 7 langues',
      back: 'Retour',
    },
    dock: {
      projectsLabel: 'Finder · Projets',
      projectsSub: '5 systèmes phares',
      terminalLabel: 'Terminal',
      terminalSub: 'shell interactif flottant',
      skillsLabel: 'Compétences',
      skillsSub: 'IA · Serverless · UI',
      timelineLabel: 'Parcours',
      timelineSub: 'étapes 2023–2026',
      contactLabel: 'CV & Contact',
      contactSub: 'copier e-mail · CV',
      themeLabel: 'Atmosphère · Thème',
      themeSubPrefix: 'actif',
      restoreHint: 'Cliquer pour restaurer',
      openHint: 'Étude de cas ouverte',
    },
    hero: {
      availability: 'Disponible pour projets',
      kicker: 'Moein Light // Portfolio OS',
      headlineTop: 'Architecturer l’Intelligence',
      swapDefault: 'Développeur d’Automatisation IA',
      swapActive: 'Créer des Systèmes IA Rapides & Propres',
      hintDefault: '✦ survoler ou toucher pour révéler',
      hintActive: '✦ mode systèmes actif',
      subheadline:
        'Je conçois des pipelines multi-LLM résilients, des agents serverless autonomes et des expériences vocales multimodales dans des interfaces en verre dépoli.',
      ctaStart: 'Démarrer un projet',
      ctaProjects: 'Voir les projets',
      floatBtn: 'Détacher',
    },
    terminal: {
      banner: 'LightOS v2.6 // Shell Interactif du Portfolio',
      whoamiOutput:
        'Moein Light — Développeur d’Automatisation IA\nStatut : ● Disponible · Systèmes Multi-LLM & Agents',
      welcomeHint: 'Tapez "help", "projects" ou cliquez sur un raccourci ci-dessus.',
      runLabel: 'Lancer :',
      placeholder: 'Tapez "help" ou une commande...',
      cleared: 'Terminal effacé. Tapez "help" pour voir les commandes.',
      helpOutput: [
        'Commandes disponibles :',
        '  help        Afficher cette aide',
        '  about       Qui je suis & ce que je construis',
        '  projects    Systèmes IA phares (ou : open <project>)',
        '  skills      Stack IA, Serverless & UI',
        '  contact     Liens directs & e-mail (ou : open contact)',
        '  theme       Changer de thème : theme sunset | emerald | light',
        '  clear       Effacer le terminal',
      ].join('\n'),
      aboutFocus:
        'Focus    : Systèmes IA rapides et propres, pipelines multi-LLM, agents serverless,\n           produits voix/mémoire multimodaux et interfaces verre dépoli.',
      projectsHeader: 'Systèmes phares :',
      projectsTip:
        'Astuce : Exécutez "open mr-manager", "open light-assistent", "open lumivox", "open caa-downloader" ou "open lightos-portfolio".',
      contactTip: 'Astuce : Exécutez "open contact" pour le contact rapide et le CV.',
      themeCurrent: 'Thème actuel',
      themeSwitched: 'Thème basculé vers',
      themeUnknown: 'Thème inconnu. Essayez : sunset, emerald ou light.',
      openUsage:
        'Usage : open <mr-manager | light-assistent | lumivox | caa-downloader | lightos-portfolio | contact>',
      openContactOk: 'Fenêtre Contact Rapide & CV ouverte.',
      openProjectOk: 'Étude de cas ouverte pour',
      openNotFound: 'Aucun projet ou application correspondant.',
      unknownCmd: 'Commande introuvable. Tapez "help" pour la liste.',
    },
    projects: {
      kicker: '01 // Systèmes Sélectionnés',
      title: 'Projets Phares',
      subtitle:
        'Pipelines IA en production, agents serverless multi-LLM, plateformes multimodales et ce Web OS atmosphérique.',
      demoBtn: 'Démo',
      githubBtn: 'GitHub',
      detailsBtn: 'Détails',
      sourceBtn: 'Source',
      caseStudySuffix: 'Étude de cas',
      sourceTabLabel: 'Source & Structure',
      liveDemoBtn: 'Démo live',
      codeBtn: 'Code',
      closedSourceBadge: 'CODE FERMÉ · PROPRIÉTAIRE',
      closedSourceTitle: 'Base de code de production privée',
      closedSourceBody:
        'Ce système est propriétaire et son dépôt complet reste privé pour protéger les workflows clients et la propriété intellectuelle. Voici un aperçu épuré de sa structure.',
      structureLabel: 'STRUCTURE DES MODULES',
      structureCaption: 'Aperçu d’architecture épuré — aucun secret ni logique métier exposé',
      inquiryTitle: 'Envie d’une démo en direct ou d’un projet sur mesure ?',
      inquiryBody:
        'Contactez-moi directement sur Telegram pour une démonstration, une présentation technique ou un projet.',
      telegramCtaBtn: 'Contacter sur Telegram',
      problemLabel: 'LE PROBLÈME',
      solutionLabel: 'LA SOLUTION',
      architectureLabel: 'ARCHITECTURE SYSTÈME',
      outcomesLabel: 'RÉSULTATS CLÉS',
      stackLabel: 'STACK TECHNIQUE',
      items: {
        'mr-manager': {
          tagline: 'Pipeline d’Automatisation & Publication IA',
          summary:
            'Scraping automatisé, réécriture LLM fidèle à la marque, file de validation admin, calendrier éditorial et analytique.',
          category: 'Pipeline IA',
          status: 'Production',
          problem:
            'Les équipes contenu passent 15h+ par semaine à veiller, filtrer les doublons, réécrire et planifier manuellement sans suivi unifié.',
          solution:
            'Pipeline IA complet avec déduplication sémantique, réécriture guidée, validation en un clic et publication programmée.',
          architectureSummary:
            'Workers asynchrones pilotés par événements avec files Redis et états PostgreSQL garantissant zéro doublon.',
          architectureSteps: [
            { step: '01', title: 'Ingestion adaptative', detail: 'Scrapers planifiés normalisant les articles et filtrant les doublons par embeddings.' },
            { step: '02', title: 'Réécriture LLM de marque', detail: 'Chaînes de prompts multi-passes générant des brouillons prêts à publier.' },
            { step: '03', title: 'File de validation admin', detail: 'Révision, ajustement de ton et approbation en un clic depuis Telegram.' },
            { step: '04', title: 'Calendrier & analytique', detail: 'Diffusion aux créneaux optimaux et suivi de portée et d’engagement.' },
          ],
          highlights: [
            '92% de temps manuel économisé',
            'Brouillon généré en moins de 45s',
            'Validation humaine rapide avec régénération de ton',
          ],
        },
        'light-assistent': {
          tagline: 'Agent Communautaire Serverless Multi-LLM',
          summary:
            'Routeur de bascule multi-fournisseurs avec mémoire glissante, modération auto, traduction instantanée et résumés en Python Serverless.',
          category: 'Agent Serverless',
          status: 'En ligne',
          problem:
            'Les communautés actives exigent une modération et des résumés 24/7 sans pannes API ni serveurs coûteux.',
          solution:
            'Agent Python serverless avec bascule automatique entre fournisseurs LLM, mémoire Redis et modération intelligente.',
          architectureSummary:
            'Webhooks serverless sans coût à vide couplés à un disjoncteur multi-fournisseurs.',
          architectureSteps: [
            { step: '01', title: 'Entrée Webhook Edge', detail: 'Vérification des signatures et gestion des pics à faible latence.' },
            { step: '02', title: 'Mémoire glissante', detail: 'Récupération du contexte dans Redis serverless avec budget de tokens.' },
            { step: '03', title: 'Routeur Multi-LLM', detail: 'Bascule automatique entre Gemini, OpenAI et Groq.' },
            { step: '04', title: 'Modération & Traduction', detail: 'Filtrage sécurité, traduction multilingue et résumés de fils.' },
          ],
          highlights: [
            '99,95% de fiabilité via bascule 3 fournisseurs',
            'Coût à vide nul en exécution serverless',
            'Traduction en temps réel et résumés structurés',
          ],
        },
        lumivox: {
          tagline: 'Agent IA Multimodal avec Mémoire & Voix',
          summary:
            'Orchestration LLM en deux étapes, mémoire vectorielle longue durée, voix neuronale TTS, vision et abonnements.',
          category: 'IA Multimodale',
          status: 'Phare',
          problem:
            'Les interfaces de chat classiques oublient le contexte et séparent voix, texte et analyse d’image.',
          solution:
            'Architecture en deux étapes : compréhension multimodale et rappel mémoire d’abord, puis raisonnement diffusé en voix TTS naturelle.',
          architectureSummary:
            'Services découplés de perception, mémoire, raisonnement et synthèse vocale avec comptage par palier.',
          architectureSteps: [
            { step: '01', title: 'Perception multimodale', detail: 'Unifie voix (STT), images (Vision) et texte.' },
            { step: '02', title: 'Étape 1 : Mémoire vectorielle', detail: 'Routage rapide et rappel épisodique personnalisé.' },
            { step: '03', title: 'Étape 2 : Raisonnement profond', detail: 'Réponses nuancées avec distillation asynchrone des souvenirs.' },
            { step: '04', title: 'TTS neuronal & paliers', detail: 'Streaming vocal expressif et gestion des quotas.' },
          ],
          highlights: [
            'Latence réduite et précision mémoire accrue',
            'Mémoire vectorielle persistante',
            'Voix native, vision et facturation par paliers',
          ],
        },
        'caa-downloader': {
          tagline: 'Gestionnaire de Téléchargement Multi-Connexions & Moteur Média Multiplateforme',
          summary:
            'Gestionnaire desktop rapide en Python & PySide6 pour Windows, Linux et macOS—accélération HTTP/2 segmentée, moteur de thèmes 5×17 (85 combinaisons live + RTL), +1 200 sites médias, vérification hash/archives et extension navigateur.',
          category: 'Desktop & Réseau',
          status: 'v2.3 · Release',
          problem:
            'Les gestionnaires historiques sont limités à Windows avec des interfaces figées, gèrent mal HTTP/2 et les flux médias modernes, stockent les secrets en clair et manquent de pilotage live depuis le navigateur.',
          solution:
            'Moteur multiplateforme Python & Qt6 combinant téléchargements HTTP/2 multi-segments, montage paresseux de 5×17 skins (~22ms au démarrage, 67% de widgets en moins), extraction sur +1 200 sites avec découpe & SponsorBlock, chiffrement DPAPI et extension RPC.',
          architectureSummary:
            'Workers asynchrones HTTP/2 et médias adossés à SQLite WAL isolé par thread, coffre de secrets OS, arbres Qt6 paresseux et RPC local Native Messaging.',
          architectureSteps: [
            { step: '01', title: 'Moteur HTTP/2 Segmenté', detail: 'Téléchargements adaptatifs multi-connexions, sémaphores par hôte, backoff + jitter, fichiers .part atomiques et Snail Mode.' },
            { step: '02', title: 'Moteur 5×17 Skins Paresseux', detail: 'Monte uniquement le skin Qt6 actif (-67% de widgets, import à ~22ms) sur 85 combinaisons live avec RTL.' },
            { step: '03', title: 'Médias, Hash & Archives', detail: '+1 200 sites avec découpe vidéo & SponsorBlock, vérification SHA-256/512 auto et extraction protégée contre Zip-Slip.' },
            { step: '04', title: 'Extension & Intégration OS', detail: 'Extension Chromium/Firefox avec capture par lot et mini-dashboard RPC, plus progression barre des tâches Windows 11.' },
          ],
          highlights: [
            '5 skins structurels × 17 thèmes (85 combos) avec -67% de widgets et import ~22ms',
            'Versions natives Windows, Linux & macOS avec coffre DPAPI et SQLite WAL',
            'Moteur HTTP/2 segmenté, +1 200 sites médias, hash/extraction auto et extension live',
          ],
        },
        'lightos-portfolio': {
          tagline: 'OS Web Atmosphérique en Verre Dépoli',
          summary:
            'Portfolio personnel conçu comme un mini Web OS—curseur élastique en mode différence, dégradés parallaxe, 3 thèmes, terminal interactif, fenêtres déplaçables et i18n 12 langues avec RTL.',
          category: 'Web OS · UI Craft',
          status: 'Ici même',
          problem:
            'Les portfolios classiques manquent de relief interactif ou sacrifient la fluidité pour des effets lourds.',
          solution:
            'Architecture React semi-OS légère alliant verre dépoli, physique curseur 60fps, gestionnaire de fenêtres et moteur multilingue 12 langues.',
          architectureSummary:
            'Animations accélérées GPU et boucles RAF sans re-rendu React pour une fluidité 60–120fps.',
          architectureSteps: [
            { step: '01', title: 'Physique Curseur Élastique', detail: 'Déformation vélocitaire mix-blend-difference calculée en RAF.' },
            { step: '02', title: 'Moteur Verre 3 Thèmes', detail: 'Transitions CSS fluides entre Sunset, Émeraude et Clair Dépoli.' },
            { step: '03', title: 'Gestionnaire de Fenêtres', detail: 'Terminal, Contact et Études de cas déplaçables reliés au Dock.' },
            { step: '04', title: 'i18n 12 Langues & RTL', detail: 'Menu imbriqué des langues turciques et miroir RTL automatique.' },
          ],
          highlights: [
            'Fluidité 60–120fps sans surcharge GPU',
            '12 langues avec famille turcique et RTL natif',
            'Verre dépoli lumineux sur 3 atmosphères',
          ],
        },
      },
    },
    skills: {
      kicker: '02 // Savoir-faire',
      title: 'Stack & Outils',
      subtitle:
        'Des briques choisies avec soin pour l’orchestration IA rapide, les API serverless et les interfaces fluides.',
      categories: {
        ai: 'IA & Automatisation',
        backend: 'Backend & Serverless',
        frontend: 'Frontend & UI',
        infra: 'Outils & Infra',
      },
    },
    timeline: {
      kicker: '03 // Trajectoire',
      title: 'Étapes Clés',
      subtitle: 'De l’ingénierie frontend vers les systèmes IA autonomes et multimodaux.',
      items: [
        {
          year: '2026',
          role: 'Architecte IA & Systèmes Indépendant',
          org: 'Lumivox, CAA Downloader & Systèmes sur mesure',
          summary: 'Création d’agents voix/mémoire multimodaux, d’applications desktop réseau HTTP/2 multiplateformes et d’interfaces web OS soignées.',
          tag: 'ACTUEL',
        },
        {
          year: '2025',
          role: 'Ingénieur Automatisation IA & Serverless',
          org: 'Mr.Manager & Light-Assistent',
          summary: 'Déploiement de pipelines éditoriaux IA et d’agents communautaires multi-LLM sans coût à vide.',
          tag: 'SYSTÈMES',
        },
        {
          year: '2024',
          role: 'Développeur Automatisation Full-Stack',
          org: 'Workflows Clients & Bots',
          summary: 'Orchestration LLM, scraping adaptatif et microservices Python/FastAPI.',
          tag: 'AUTOMATION',
        },
        {
          year: '2023',
          role: 'Développeur Frontend & Produit',
          org: 'Applications Web & UI',
          summary: 'Interfaces React modernes, systèmes de design et micro-interactions fluides.',
          tag: 'BASES',
        },
      ],
    },
    contact: {
      kicker: '04 // CONTACT',
      statusOpen: 'Ouvert aux collaborations choisies',
      title: 'Construisons quelque chose de rapide & intelligent.',
      subtitle:
        'Un workflow IA, un agent multi-LLM ou un produit interactif en tête ? Écrivez-moi via Telegram, X ou e-mail.',
      copyEmail: 'Copier l’e-mail',
      copied: 'Copié !',
      emailMe: 'E-mail',
      quickFormBtn: 'Formulaire / CV',
      windowTitle: 'Contact Rapide & CV',
      oneClickEmail: 'E-mail en un clic',
      copyBtn: 'Copier',
      cvLabel: 'Curriculum Vitae',
      resumeTitle: 'CV · 2026',
      downloadBtn: 'Télécharger',
      savedBtn: 'Enregistré',
      nameLabel: 'Votre nom',
      namePlaceholder: 'Camille Laurent',
      emailLabel: 'Adresse e-mail',
      emailPlaceholder: 'camille@studio.ai',
      messageLabel: 'Brief projet / Message',
      messagePlaceholder: 'Parlez-moi du workflow IA, de l’agent ou du produit à créer...',
      sendBtn: 'Envoyer',
      sentTitle: 'Message reçu — merci !',
      sentBody: 'Votre message est enregistré. Je réponds généralement sous 24h par e-mail ou Telegram.',
      sendAnother: 'Envoyer un autre message',
      dragHint: 'glisser',
    },
  },

  es: {
    nav: {
      home: 'Inicio',
      projects: 'Proyectos',
      skills: 'Habilidades',
      timeline: 'Trayectoria',
      contact: 'Contacto',
    },
    rail: {
      themeTitle: 'Tema',
      themes: {
        sunset: 'Sunset',
        emerald: 'Esmeralda',
        light: 'Claro',
      },
      languageTitle: 'Idioma',
      turkicGroupTitle: 'Lenguas túrquicas',
      turkicGroupSubtitle: 'Türk Dilləri · 7 idiomas',
      back: 'Volver',
    },
    dock: {
      projectsLabel: 'Finder · Proyectos',
      projectsSub: '5 sistemas destacados',
      terminalLabel: 'Terminal',
      terminalSub: 'consola interactiva flotante',
      skillsLabel: 'Habilidades',
      skillsSub: 'IA · Serverless · UI',
      timelineLabel: 'Trayectoria',
      timelineSub: 'hitos 2023–2026',
      contactLabel: 'CV y Contacto',
      contactSub: 'copiar correo · descargar CV',
      themeLabel: 'Atmósfera · Tema',
      themeSubPrefix: 'activo',
      restoreHint: 'Clic para restaurar',
      openHint: 'Caso de estudio abierto',
    },
    hero: {
      availability: 'Disponible para proyectos',
      kicker: 'Moein Light // Portfolio OS',
      headlineTop: 'Diseñando Inteligencia',
      swapDefault: 'Desarrollador de Automatización IA',
      swapActive: 'Creando Sistemas IA Rápidos y Limpios',
      hintDefault: '✦ pasa el cursor o toca para revelar',
      hintActive: '✦ modo sistemas activo',
      subheadline:
        'Diseño pipelines multi-LLM resilientes, agentes serverless autónomos y experiencias multimodales de voz en interfaces de cristal esmerilado.',
      ctaStart: 'Iniciar Proyecto',
      ctaProjects: 'Ver Proyectos',
      floatBtn: 'Flotar',
    },
    terminal: {
      banner: 'LightOS v2.6 // Consola Interactiva',
      whoamiOutput:
        'Moein Light — Desarrollador de Automatización IA\nEstado: ● Disponible · Sistemas Multi-LLM y Agentes',
      welcomeHint: 'Escribe "help", "projects" o pulsa un acceso rápido arriba.',
      runLabel: 'Ejecutar:',
      placeholder: 'Escribe "help" o un comando...',
      cleared: 'Terminal limpiada. Escribe "help" para ver los comandos.',
      helpOutput: [
        'Comandos disponibles:',
        '  help        Mostrar esta guía',
        '  about       Quién soy y qué construyo',
        '  projects    Sistemas destacados (o: open <project>)',
        '  skills      Stack de IA, Serverless y UI',
        '  contact     Enlaces directos y correo (o: open contact)',
        '  theme       Cambiar tema: theme sunset | emerald | light',
        '  clear       Limpiar terminal',
      ].join('\n'),
      aboutFocus:
        'Enfoque  : Sistemas IA rápidos y limpios, pipelines multi-LLM, agentes serverless,\n           productos de voz/memoria y diseño glassmorphic.',
      projectsHeader: 'Sistemas destacados:',
      projectsTip:
        'Consejo: Ejecuta "open mr-manager", "open light-assistent", "open lumivox", "open caa-downloader" o "open lightos-portfolio".',
      contactTip: 'Consejo: Ejecuta "open contact" para abrir Contacto Rápido y CV.',
      themeCurrent: 'Tema actual',
      themeSwitched: 'Tema cambiado a',
      themeUnknown: 'Tema desconocido. Prueba: sunset, emerald o light.',
      openUsage:
        'Uso: open <mr-manager | light-assistent | lumivox | caa-downloader | lightos-portfolio | contact>',
      openContactOk: 'Ventana de Contacto Rápido y CV abierta.',
      openProjectOk: 'Caso de estudio abierto para',
      openNotFound: 'No se encontró ningún proyecto o app coincidente.',
      unknownCmd: 'Comando no encontrado. Escribe "help" para ver la lista.',
    },
    projects: {
      kicker: '01 // Sistemas Seleccionados',
      title: 'Proyectos Destacados',
      subtitle:
        'Pipelines IA en producción, agentes serverless multi-LLM, sistemas multimodales y este Web OS interactivo.',
      demoBtn: 'Demo',
      githubBtn: 'GitHub',
      detailsBtn: 'Detalles',
      sourceBtn: 'Fuente',
      caseStudySuffix: 'Caso de Estudio',
      sourceTabLabel: 'Fuente y Estructura',
      liveDemoBtn: 'Demo en vivo',
      codeBtn: 'Código',
      closedSourceBadge: 'CÓDIGO CERRADO · PROPIETARIO',
      closedSourceTitle: 'Código de producción privado',
      closedSourceBody:
        'Este sistema es propietario y su repositorio completo se mantiene privado para proteger los flujos de clientes y la propiedad intelectual. Abajo se muestra un resumen depurado de sus módulos.',
      structureLabel: 'ESTRUCTURA GENERAL DE MÓDULOS',
      structureCaption: 'Vista arquitectónica depurada — sin secretos ni lógica interna',
      inquiryTitle: '¿Quieres una demo en vivo o una solución a medida?',
      inquiryBody:
        'Escríbeme directamente por Telegram para una demostración, recorrido técnico o consulta de proyecto.',
      telegramCtaBtn: 'Escribir por Telegram',
      problemLabel: 'EL PROBLEMA',
      solutionLabel: 'LA SOLUCIÓN',
      architectureLabel: 'ARQUITECTURA DEL SISTEMA',
      outcomesLabel: 'RESULTADOS CLAVE',
      stackLabel: 'TECNOLOGÍAS',
      items: {
        'mr-manager': {
          tagline: 'Pipeline de Automatización y Publicación IA',
          summary:
            'Scraping automático de fuentes, reescritura LLM con tono de marca, cola de aprobación, calendario editorial y analítica.',
          category: 'Pipeline IA',
          status: 'Producción',
          problem:
            'Los equipos de contenido pierden más de 15 horas semanales filtrando noticias, adaptando copy y programando publicaciones manualmente.',
          solution:
            'Pipeline autónomo con deduplicación semántica, reescritura estructurada, cola de aprobación en un toque y analítica integrada.',
          architectureSummary:
            'Workers asíncronos con colas Redis y estados PostgreSQL para publicación idempotente sin duplicados.',
          architectureSteps: [
            { step: '01', title: 'Ingesta adaptativa', detail: 'Scrapers programados normalizan fuentes y eliminan duplicados con embeddings.' },
            { step: '02', title: 'Reescritor LLM de marca', detail: 'Cadenas de prompts generan borradores listos con puntaje de calidad.' },
            { step: '03', title: 'Cola de aprobación', detail: 'Revisión rápida, ajuste de tono y aprobación con un toque.' },
            { step: '04', title: 'Calendario y analítica', detail: 'Publicación en horarios óptimos y medición de alcance y CTR.' },
          ],
          highlights: [
            '92% menos tiempo manual de curación',
            'Borradores en menos de 45 segundos',
            'Aprobación humana rápida con regeneración de tono',
          ],
        },
        'light-assistent': {
          tagline: 'Agente Comunitario Serverless Multi-LLM',
          summary:
            'Enrutador con respaldo multi-proveedor, memoria conversacional, moderación automática, traducción y resúmenes en Python Serverless.',
          category: 'Agente Serverless',
          status: 'En vivo',
          problem:
            'Las comunidades activas necesitan moderación y resúmenes 24/7 sin caídas por límites de API ni costos de servidores inactivos.',
          solution:
            'Agente ligero en Python Serverless con conmutación automática entre proveedores LLM, memoria Redis y moderación inteligente.',
          architectureSummary:
            'Webhooks serverless sin costo inactivo con disyuntor determinista entre proveedores.',
          architectureSteps: [
            { step: '01', title: 'Entrada Webhook Edge', detail: 'Valida firmas, controla ráfagas y responde con arranque ultrarrápido.' },
            { step: '02', title: 'Memoria deslizante', detail: 'Contexto reciente en Redis serverless con presupuesto automático de tokens.' },
            { step: '03', title: 'Router Multi-LLM', detail: 'Failover transparente entre Gemini, OpenAI y Groq.' },
            { step: '04', title: 'Moderación y traducción', detail: 'Filtros de seguridad, traducción instantánea y resúmenes de hilos.' },
          ],
          highlights: [
            '99.95% de disponibilidad con respaldo de 3 proveedores',
            'Costo inactivo cero con ejecución serverless pura',
            'Traducción en tiempo real y resúmenes estructurados',
          ],
        },
        lumivox: {
          tagline: 'Agente IA Multimodal con Memoria y Voz',
          summary:
            'Orquestación LLM en dos etapas con memoria vectorial persistente, respuestas de voz neuronal TTS, visión y planes de suscripción.',
          category: 'IA Multimodal',
          status: 'Insignia',
          problem:
            'Los chats convencionales olvidan conversaciones previas y separan voz, texto y comprensión visual.',
          solution:
            'Pipeline en dos etapas: la Etapa 1 entiende imágenes y recupera memoria vectorial; la Etapa 2 genera respuestas transmitidas en voz TTS natural.',
          architectureSummary:
            'Servicios desacoplados de percepción, memoria, razonamiento y síntesis de voz con control de cuotas.',
          architectureSteps: [
            { step: '01', title: 'Percepción multimodal', detail: 'Unifica notas de voz (STT), imágenes (Visión) y texto.' },
            { step: '02', title: 'Etapa 1: Intención y memoria', detail: 'Enrutador rápido consulta memoria vectorial episódica.' },
            { step: '03', title: 'Etapa 2: Razonamiento profundo', detail: 'El modelo principal responde con contexto y actualiza recuerdos.' },
            { step: '04', title: 'TTS neuronal y planes', detail: 'Streaming de voz expresiva y control de suscripciones.' },
          ],
          highlights: [
            'Menor latencia con mayor precisión de memoria',
            'Memoria vectorial a largo plazo con destilación automática',
            'Voz nativa, visión y facturación por niveles',
          ],
        },
        'caa-downloader': {
          tagline: 'Gestor de Descargas Multiconexión y Motor Multimedia Multiplataforma',
          summary:
            'Rápido gestor de escritorio en Python y PySide6 para Windows, Linux y macOS—con aceleración HTTP/2 segmentada, motor de pieles 5×17 (85 combinaciones en vivo + RTL), +1.200 sitios multimedia, verificación hash/archivos y extensión de navegador.',
          category: 'Escritorio y Red',
          status: 'v2.3 · Lanzamiento',
          problem:
            'Los gestores clásicos están atados a interfaces antiguas de Windows, fallan ante HTTP/2 y plataformas de streaming modernas, guardan credenciales en texto plano y carecen de panel en vivo en el navegador.',
          solution:
            'Motor multiplataforma en Python y Qt6 con descargas HTTP/2 adaptativas, montaje perezoso de 5×17 pieles (~22ms de arranque frío, 67% menos widgets), soporte para +1.200 sitios con recorte y SponsorBlock, cifrado DPAPI y extensión RPC.',
          architectureSummary:
            'Workers asíncronos HTTP/2 y multimedia respaldados por SQLite WAL aislado por hilos, cifrado de secretos del SO, árboles Qt6 perezosos y RPC local Native Messaging.',
          architectureSteps: [
            { step: '01', title: 'Motor HTTP/2 Segmentado', detail: 'Descargas multiconexión adaptativas con semáforos por host, backoff + jitter, reserva atómica .part y Snail Mode.' },
            { step: '02', title: 'Motor 5×17 Skins Perezoso', detail: 'Monta solo el árbol Qt6 activo (-67% de widgets e importación en ~22ms) con 85 combinaciones en vivo y RTL.' },
            { step: '03', title: 'Multimedia, Hash y Archivos', detail: '+1.200 sitios con recorte de clips y SponsorBlock, verificación SHA-256/512 automática y extracción segura ante Zip-Slip.' },
            { step: '04', title: 'Extensión e Integración SO', detail: 'Extensión Chromium/Firefox con captura por lotes y mini-panel RPC en vivo, más progreso en barra de tareas de Windows 11.' },
          ],
          highlights: [
            '5 pieles estructurales × 17 temas (85 combos) con 67% menos widgets y arranque ~22ms',
            'Versiones nativas para Windows, Linux y macOS con bóveda DPAPI y SQLite WAL',
            'Motor HTTP/2 segmentado, +1.200 sitios multimedia, hash/extracción auto y extensión en vivo',
          ],
        },
        'lightos-portfolio': {
          tagline: 'OS Web Atmosférico de Cristal',
          summary:
            'Portafolio personal construido como un ligero Web OS—cursor elástico en modo diferencia, mallas parallax, 3 temas vivos, terminal interactiva, ventanas arrastrables e i18n en 12 idiomas con RTL.',
          category: 'Web OS · UI Craft',
          status: 'Estás aquí',
          problem:
            'Muchos portafolios son plantillas estáticas oscuras o escenas pesadas que sacrifican fluidez y legibilidad.',
          solution:
            'Arquitectura React semi-OS ligera con cristal esmerilado, física elástica de cursor a 60fps, ventanas arrastrables y motor i18n de 12 idiomas.',
          architectureSummary:
            'Animaciones compuestas por GPU y bucles RAF sin re-renderizados para fluidez constante de 60–120fps.',
          architectureSteps: [
            { step: '01', title: 'Física de Cursor Elástico', detail: 'Bucle RAF calcula velocidad y ángulo deformando la cápsula mix-blend-difference.' },
            { step: '02', title: 'Motor de Cristal y 3 Temas', detail: 'Variables CSS alternan Sunset, Esmeralda y Claro Esmerilado con suavidad.' },
            { step: '03', title: 'Gestor de Ventanas OS', detail: 'Terminal, Contacto y Casos de estudio arrastrables conectados al Dock.' },
            { step: '04', title: 'i18n en 12 Idiomas y RTL', detail: 'Menú anidado de lenguas túrquicas y espejo RTL automático.' },
          ],
          highlights: [
            'Animaciones fluidas a 60–120fps aceleradas por GPU',
            '12 idiomas con submenú túrquico y soporte RTL nativo',
            'Cristal esmerilado luminoso en 3 atmósferas',
          ],
        },
      },
    },
    skills: {
      kicker: '02 // Capacidades',
      title: 'Stack y Herramientas',
      subtitle:
        'Tecnologías seleccionadas para orquestación IA veloz, APIs serverless resilientes e interfaces modernas.',
      categories: {
        ai: 'IA y Automatización',
        backend: 'Backend y Serverless',
        frontend: 'Frontend y UI',
        infra: 'Herramientas e Infra',
      },
    },
    timeline: {
      kicker: '03 // Trayectoria',
      title: 'Hitos',
      subtitle: 'Evolución desde diseño frontend hacia sistemas de automatización IA multimodales.',
      items: [
        {
          year: '2026',
          role: 'Arquitecto Independiente de IA y Sistemas',
          org: 'Lumivox, CAA Downloader y Sistemas a medida',
          summary: 'Construcción de agentes multimodales con voz y memoria, aplicaciones multiplataforma de red HTTP/2 e interfaces Web OS.',
          tag: 'ACTUAL',
        },
        {
          year: '2025',
          role: 'Ingeniero de Automatización IA y Serverless',
          org: 'Mr.Manager y Light-Assistent',
          summary: 'Pipelines de contenido IA en producción y agentes comunitarios multi-LLM sin costo inactivo.',
          tag: 'SISTEMAS',
        },
        {
          year: '2024',
          role: 'Desarrollador Full-Stack de Automatización',
          org: 'Workflows y Bots',
          summary: 'Orquestación LLM, scraping adaptativo y microservicios Python/FastAPI.',
          tag: 'AUTOMATION',
        },
        {
          year: '2023',
          role: 'Desarrollador Frontend y Producto',
          org: 'Apps Web e Ingeniería UI',
          summary: 'Interfaces React limpias, sistemas de diseño y animaciones fluidas.',
          tag: 'BASES',
        },
      ],
    },
    contact: {
      kicker: '04 // CONTACTO',
      statusOpen: 'Abierto a colaboraciones selectas',
      title: 'Construyamos algo rápido e inteligente.',
      subtitle:
        '¿Tienes un flujo IA, agente multi-LLM o producto interactivo en mente? Contáctame por Telegram, X o correo.',
      copyEmail: 'Copiar correo',
      copied: '¡Copiado!',
      emailMe: 'Correo',
      quickFormBtn: 'Formulario / CV',
      windowTitle: 'Contacto Rápido y CV',
      oneClickEmail: 'Correo en un clic',
      copyBtn: 'Copiar',
      cvLabel: 'Currículum Vitae',
      resumeTitle: 'CV · 2026',
      downloadBtn: 'Descargar',
      savedBtn: 'Guardado',
      nameLabel: 'Tu nombre',
      namePlaceholder: 'Mateo Silva',
      emailLabel: 'Correo electrónico',
      emailPlaceholder: 'mateo@studio.ai',
      messageLabel: 'Resumen del proyecto / Mensaje',
      messagePlaceholder: 'Cuéntame sobre el flujo IA, agente o producto que quieres crear...',
      sendBtn: 'Enviar mensaje',
      sentTitle: 'Mensaje recibido — ¡gracias!',
      sentBody: 'Tu mensaje ha sido registrado. Suelo responder en menos de 24 horas por correo o Telegram.',
      sendAnother: 'Enviar otra nota',
      dragHint: 'mover',
    },
  },
};
