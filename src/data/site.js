export const base = import.meta.env.BASE_URL.replace(/\/$/, '');
export const href = (path = '') => `${base}/${path}`;
export const menu = [
  {label:'Proje',path:'proje/'},
  {label:'Haritalar',path:'haritalar/'},
  {label:'Yayınlar & Haberler',path:'yayinlar/'},
  {label:'Ekip',path:'ekip/'},
  {label:'İletişim',path:'iletisim/'}
];
export const menuEn = [
  {label:'Project',path:'project/'},
  {label:'Maps',path:'maps/'},
  {label:'Publications & News',path:'publications/'},
  {label:'Team',path:'team/'},
  {label:'Contact',path:'contact/'}
];
export const sections = {
  proje:{eyebrow:'PROJE',title:'Hafıza Temelli Sosyal Zarar Görebilirlik: Erzincan’da Toplumsal Hafızanın Afet Risk Yönetimine Entegrasyonu ve Mekânsal Modellemesi',intro:'',blocks:[
    {heading:'',text:"MNEMORİSK, Erzincan Binali Yıldırım Üniversitesi'nde yürütülen ve 1939 ile 1992 depremlerinin kentte bıraktığı toplumsal hafızayı konu alan bir araştırma projesidir. Depremi yaşayanlar, onu ailelerinden dinleyenler ve kente sonradan gelenler aynı mahallede farklı hafıza ilişkileri kurar. Proje, afet karşısındaki sosyal zarar görebilirliği fiziksel tehlike ve sosyoekonomik göstergelerin yanında deprem deneyimi, kuşaklar arası hafıza ve yere bağlılık üzerinden de ele alır. Erzincan kent merkezinde mühendislik verileri ile hafızaya dayalı risk algısı Coğrafi Bilgi Sistemleri (CBS) ortamında bir araya getirilecek; fiziksel tehlikenin yüksek, toplumsal risk algısının düşük olduğu alanlar mahalle düzeyinde belirlenecektir. Araştırmada bu alanlar \"risk körlüğü\" kavramıyla adlandırılmaktadır."},
    {heading:'',text:"Araştırma iki aşamalı bir karma desenle yürütülecektir. İlk aşamada kent merkezindeki 85 mahallede, mahalle nüfusuyla orantılı olarak dağıtılan 1.093 hanede yüz yüze anket uygulanacaktır. Anket; deprem deneyimini, kuşaklar arasında aktarılan anlatıları, yere bağlılığı, risk algısını ve afete hazırlığı kapsar. İkinci aşamada, anket sonuçlarına göre seçilecek mahallelerde depremi yaşamış kişilerle, deprem hafızasını aile anlatılarından edinenlerle ve yerel kurum temsilcileriyle derinlemesine görüşmeler yapılacaktır. Görüşmelerin amacı, anketin işaret ettiği farkların nedenlerini insanların kendi anlatımlarıyla açıklamaktır."},
    {heading:'',text:"Anket verilerinden \"Mnemonik Sermaye Endeksi\" adlı bir ölçüm aracı geliştirilecektir. Endeks dört alt boyuttan oluşur: deneyimsel hafıza, aktarılan hafıza, mekânsal hafıza ve hafıza temelli risk değerlendirmesi. Endeks puanları mahalle düzeyinde hesaplanacak; diri fay hatları ve zemin özellikleri gibi mühendislik verileri ve mahallelerin sosyoekonomik göstergeleriyle CBS ortamında çakıştırılacaktır. Elde edilecek haritalar, fiziksel riskin ve toplumsal kırılganlığın kentin hangi bölgelerinde yoğunlaştığını ve ikisinin nerede birbirinden ayrıldığını görünür kılacaktır."},
    {heading:'',text:"Projenin çıktıları arasında mahalle düzeyinde hafıza temelli sosyal zarar görebilirlik haritaları, yerel kurumlar için hazırlanacak bir karar destek raporu, bilimsel makaleler ve anonimleştirilmiş veri setleri yer alacaktır. Proje Kasım 2026'da başlamıştır ve 21 ay sürecektir."},
    {heading:'',text:"Hafıza Temelli Sosyal Zarar Görebilirlik: Erzincan'da Toplumsal Hafızanın Afet Risk Yönetimine Entegrasyonu ve Mekânsal Modellemesi. Erzincan Binali Yıldırım Üniversitesi'nde yürütülmekte, TÜBİTAK 1001 programı kapsamında 226K193 numaralı proje olarak desteklenmektedir.",citation:true}
  ]},
  haritalar:{eyebrow:'HARİTALAR',title:'Hafızanın mekânsal izlerini görmek.',intro:'Araştırma tamamlandıkça mahalle düzeyinde veri görselleştirmeleri ve yöntem açıklamaları bu sayfada yayımlanacak.',blocks:[
    {heading:'Hafıza temelli sosyal zarar görebilirlik',text:'Amaç, fiziksel tehlike göstergeleri ile toplumsal hafıza, risk algısı ve hazırlık düzeyleri arasındaki ilişkiyi mekânsal olarak incelemektir.'},
    {heading:'Henüz sonuç haritası yayımlanmadı',text:'Bu ön tasarımda araştırma sonucu, mahalle skoru veya risk sınıflaması gösterilmiyor. Veri toplama ve analiz süreci ilerledikçe doğrulanmış çıktılar eklenecek.'}
  ]},
  yayinlar:{eyebrow:'YAYINLAR & HABERLER',title:'Araştırmadan notlar ve yayınlar.',intro:'Makaleler, bildiriler, raporlar, saha notları ve proje duyuruları.',blocks:[
    {heading:'Yayın arşivi',text:'İlk araştırma çıktıları hazırlandığında bibliyografik bilgiler, açık erişim bağlantıları ve indirilebilir belgeler eklenecek.'},
    {heading:'Proje günlüğü',news:[{"date":"Kasım 2026","title":"Ekibe iki yüksek lisans bursiyeri katıldı","text":"Fırat Üniversitesi Coğrafya Anabilim Dalı yüksek lisans öğrencisi Yusuf Bulucu ve Erzincan Binali Yıldırım Üniversitesi Sosyoloji Anabilim Dalı yüksek lisans öğrencisi Sümeyye Turak, proje bursiyeri olarak çalışmaya başladı. Bursiyerler projenin saha, veri ve mekânsal analiz süreçlerinde görev alacak."},{"date":"1 Kasım 2026","title":"MNEMORİSK başladı","text":"TÜBİTAK 1001 programı kapsamında 226K193 numarasıyla desteklenen \"Hafıza Temelli Sosyal Zarar Görebilirlik: Erzincan'da Toplumsal Hafızanın Afet Risk Yönetimine Entegrasyonu ve Mekânsal Modellemesi\" başlıklı proje 1 Kasım 2026'da resmen başladı. Erzincan Binali Yıldırım Üniversitesi'nde yürütülen proje 21 ay sürecek. İlk aylarda anket formu ve örneklem planı hazırlanacak, kurumlardan ikincil veriler derlenecek."}]}
  ]},
  ekip:{eyebrow:'EKİP',title:'MNEMORİSK Araştırma Ekibi',intro:'',member:{
    name:'Doç. Dr. Akın Bakioğlu',
    role:'Proje Yürütücüsü',
    institution:'Erzincan Binali Yıldırım Üniversitesi · Fen-Edebiyat Fakültesi · Sosyoloji Bölümü',
    image:'/akin-bakioglu.png',
    bio:[
      'Akın Bakioğlu, Erzincan Binali Yıldırım Üniversitesi Fen-Edebiyat Fakültesi Sosyoloji Bölümünde öğretim üyesidir. Lisans ve yüksek lisans eğitimini Süleyman Demirel Üniversitesinde, doktora eğitimini ise 2019 yılında Ankara Üniversitesinde tamamlamıştır. Doktora tezinden hareketle hazırladığı Büyük Madenci Yürüyüşü: Zonguldak\'ın Büyük Grevi (1990-1991) adlı kitabı, 2022 yılında İletişim Yayınları tarafından yayımlanmıştır.',
      'Akademik çalışmaları başta emek ve sınıf sosyolojisi olmak üzere endüstri sosyolojisi, göç, kent sosyolojisi, dijital kapitalizm, platform emeği, toplumsal hafıza ve afet sosyolojisi alanlarında yoğunlaşmaktadır. Araştırmalarında emek süreçlerinin dönüşümü, sınıf ilişkileri, mekânsal eşitsizlikler ve toplumsal değişim arasındaki ilişkileri tarihsel ve eleştirel bir sosyolojik perspektifle ele almaktadır.',
      '2024-2025 yıllarında TÜBİTAK Yurt Dışı Doktora Sonrası Araştırma Burs Programı desteğiyle Almanya\'daki Eberhard Karls Tübingen Üniversitesi Sosyoloji Bölümü\'nde doktora sonrası araştırmalar yürütmüştür. Bu kapsamda Türkiye kökenli göçmen işçilerin çalışma deneyimleri, emek süreçleri, sınıfsal konumları ve örgütlenme pratikleri üzerine saha araştırmaları gerçekleştirmiştir. Ulusal ve uluslararası akademik çalışmalarını sürdürmekte olup Sosyoloji Derneği Yönetim Kurulu üyesidir.'
    ]
  },
  member2:{
    name:'Prof. Dr. Müzeyyen Aytül Kasapoğlu',
    role:'Proje Araştırmacısı',
    institution:'Başkent Üniversitesi · Fen-Edebiyat Fakültesi · Sosyoloji Bölümü',
    image:'/MUZEYYEN%20AYT%C3%9CL%20KASAPO%C4%9ELU.png',
    bio:[]
  },
  member3:{
    name:'Doç. Dr. Ahmet Emrah Siyavuş',
    role:'Proje Araştırmacısı',
    institution:'Marmara Üniversitesi · İnsan ve Toplum Bilimleri Fakültesi · Coğrafya Bölümü',
    image:'/AHMET%20EMRAH%20S%C4%B0YAVU%C5%9E.png',
    bio:[]
  },
  member4:{
    name:'Dr. Öğr. Üyesi İlhan Zeynep Karakılıç',
    role:'Proje Araştırmacısı',
    institution:'Bahçeşehir Üniversitesi · Sosyoloji Bölümü',
    image:'/\u0130LHAN%20ZEYNEP%20KARAKILI%C3%87.png',
    bio:['İlhan Zeynep Karakılıç Bahçeşehir Üniversitesi Sosyoloji Bölümü’nde doktor öğretim üyesi olarak çalışmaktadır. Çalışma konuları arasında kır sosyolojisi, göç sosyolojisi ve hafıza çalışmaları yer almaktadır.']
  },
  member5:{
    name:'Yusuf Bulucu',
    role:'Proje Bursiyeri',
    institution:'Fırat Üniversitesi · Coğrafya Bölümü · Coğrafya Yüksek Lisans Öğrencisi',
    image:'/YUSUF%20BULUCU.png',
    bio:['Yusuf Bulucu, Fırat Üniversitesi Coğrafya Bölümü’nde yüksek lisans öğrencisidir. Başta afet riski olmak üzere fiziki ve beşerî coğrafyanın farklı konularında CBS, uzaktan algılama, mekânsal istatistik ve makine öğrenmesi yöntemleriyle çalışmalar yürütmektedir.']
  },
  member6:{
    name:'Sümeyye Turak',
    role:'Proje Bursiyeri',
    institution:'Erzincan Binali Yıldırım Üniversitesi · Sosyoloji Bölümü · Sosyoloji Yüksek Lisans Öğrencisi',
    image:'/S%C3%9CMEYYE%20TURAK.png',
    bio:['Sümeyye Turak, Erzincan Binali Yıldırım Üniversitesi Sosyoloji Bölümü yüksek lisans öğrencisidir. Çalışmalarını toplumsal hafıza ve afet sosyolojisi alanlarında sürdürmektedir.']
  },blocks:[]},
  iletisim:{eyebrow:'İLETİŞİM',title:'MNEMORİSK ile iletişim.',intro:'Araştırmaya ilişkin sorularınız, akademik iş birliği önerileriniz ve kurumsal talepleriniz için aşağıdaki formu kullanabilir ya da bize doğrudan e-posta gönderebilirsiniz.',blocks:[
    {heading:'İletişim bilgileri hazırlanıyor',text:'Resmî proje e-posta adresi ve uygun iletişim kanalları netleştiğinde bu alan güncellenecek.'},
    {heading:'Kurumsal bağlam',text:'Proje Erzincan Binali Yıldırım Üniversitesi bünyesinde yürütülmektedir.'}
  ]}
};