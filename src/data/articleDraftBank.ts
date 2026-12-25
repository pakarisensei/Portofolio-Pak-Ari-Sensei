import { buildSvgThumb } from '../utils/cmsLogic';

export interface ArticleDraftTemplate {
  id: string;
  title: string;
  category:
    | 'Pendidikan PJOK'
    | 'Pickleball'
    | 'Materi Olahraga'
    | 'Kurikulum Merdeka'
    | 'EduTech & AI'
    | 'Desain Edukasi';
  summary: string;
  body: string;
  accentHex: string;
  secondaryHex: string;
  thumbShortTitle: string;
  thumbSubtitle: string;
  personalNotePrompt: string;
}

export const ARTICLE_DRAFT_BANK: ArticleDraftTemplate[] = [
  {
    id: 'draft-pjok-pemanasan-sd',
    title: 'Variasi Permainan Pemanasan PJOK Ramah Anak untuk Siswa SD Fase A (Kelas 1–2)',
    category: 'Pendidikan PJOK',
    summary:
      'Kumpulan aktivitas pemanasan dinamis berbentuk permainan tanpa alat mahal agar siswa kelas rendah antusias, aman, dan siap bergerak sejak menit pertama.',
    accentHex: '#38bdf8',
    secondaryHex: '#10b981',
    thumbShortTitle: 'Pemanasan PJOK SD',
    thumbSubtitle: 'Permainan Dinamis Fase A Kelas 1–2',
    personalNotePrompt:
      'Ceritakan 1 permainan pemanasan yang paling disukai siswa Anda di lapangan dan durasi idealnya.',
    body: `Pemanasan di kelas rendah Sekolah Dasar (Fase A, Kelas 1–2) sering menjadi tantangan tersendiri. Jika guru hanya menggunakan barisan statis dengan hitungan satu sampai delapan, konsentrasi siswa cepat terpecah dan antusiasme bergerak menurun. Mengubah pemanasan menjadi permainan terstruktur membantu tubuh siap beraktivitas sekaligus melatih fokus dan kedisiplinan sejak awal pelajaran.

1. Mengapa Pemanasan Berbasis Permainan Lebih Efektif di Fase A?
Pada usia 6–8 tahun, anak belajar paling baik melalui gerak eksploratif dan cerita imajinatif. Aktivitas yang menyerupai permainan meningkatkan denyut jantung secara bertahap, melatih koordinasi mata-kaki, serta memperkuat kesiapan otot tanpa terasa seperti latihan kaku.

2. Empat Variasi Pemanasan Praktis (Durasi 5–8 Menit)
a) Lampu Lalu Lintas Gerak
Guru menyebutkan warna atau mengangkat kartu: "Hijau" berarti lari pelan, "Kuning" berarti jalan jinjit atau melompat kecil di tempat, dan "Merah" berarti berhenti seimbang dalam pose patung selama tiga detik.

b) Tiru Hewan di Hutan
Ajak siswa menirukan cara bergerak hewan secara bergantian: berjalan seperti kepiting, melompat seperti katak, merangkak pelan seperti beruang, dan merentangkan tangan seperti burung terbang. Setiap perpindahan melatih kelompok otot yang berbeda.

c) Sentuh Warna Aman
Sebutkan satu warna yang ada di sekitar lapangan atau penanda kerucut (cone). Siswa berlari santai menyentuh area tersebut tanpa saling mendorong. Permainan ini mudah disesuaikan dengan ukuran halaman sekolah.

d) Estafet Lingkaran Ceria
Bagi siswa menjadi beberapa kelompok kecil. Saat musik atau peluit berbunyi, siswa bergiliran berpindah melewati lintasan pendek dengan pola lari zig-zag ringan.

3. Checklist Keamanan Sebelum Memulai
• Pastikan permukaan lapangan bebas dari kerikil tajam, genangan air, atau benda penghalang.
• Tentukan batas area bermain yang jelas dengan garis kapur atau cone.
• Gunakan aturan sederhana: tidak mendorong teman dan berhenti seketika saat peluit ditiup dua kali.
• Akhiri pemanasan dengan peregangan dinamis ringan dan tarik napas bersama sebelum masuk ke materi inti.

[Catatan Praktik Guru: Tambahkan 1–2 kalimat pengalaman nyata Anda saat menerapkan pemanasan ini—misalnya reaksi siswa atau penyesuaian ukuran lapangan di sekolah Anda.]

FAQ (Pertanyaan Umum)
• Apakah permainan pemanasan ini membutuhkan alat olahraga khusus?
Tidak. Sebagian besar aktivitas cukup menggunakan suara peluit, garis lapangan, atau penanda sederhana seperti botol bekas berisi pasir.
• Berapa lama durasi pemanasan yang ideal untuk siswa SD?
Cukup 5 hingga 8 menit agar energi utama siswa tetap terjaga untuk aktivitas inti dan pendinginan.`,
  },
  {
    id: 'draft-pjok-asesmen-autentik',
    title: 'Menyusun Rubrik Asesmen Autentik PJOK yang Adil untuk Seluruh Kemampuan Siswa',
    category: 'Pendidikan PJOK',
    summary:
      'Cara merancang instrumen penilaian gerak yang menilai proses, sportivitas, dan perkembangan individu—bukan sekadar kecepatan atau skor cabang olahraga.',
    accentHex: '#10b981',
    secondaryHex: '#0ea5e9',
    thumbShortTitle: 'Rubrik Asesmen PJOK',
    thumbSubtitle: 'Penilaian Proses & Progres Siswa',
    personalNotePrompt:
      'Tuliskan contoh indikator penilaian favorit yang paling mudah Anda amati saat memegang banyak siswa.',
    body: `Salah satu dilema klasik dalam pengajaran PJOK adalah menilai siswa dengan latar belakang kemampuan fisik yang sangat beragam. Jika penilaian hanya mengandalkan waktu lari tercepat atau jumlah poin masuk, siswa pemula mudah merasa minder meskipun sudah berusaha maksimal. Rubrik asesmen autentik hadir untuk memastikan penilaian berjalan adil, transparan, dan mendorong budaya hidup aktif.

1. Tiga Dimensi Utama Penilaian PJOK
a) Keterampilan Gerak (Psikomotor)
Fokus pada kualitas koordinasi, kelancaran rangkaian gerak, dan peningkatan dari pertemuan awal hingga akhir unit.

b) Pemahaman Konsep (Kognitif)
Mengukur apakah siswa mengerti alasan di balik aturan permainan, teknik dasar yang aman, dan manfaat aktivitas fisik bagi kesehatan.

c) Sikap & Sportivitas (Afektif)
Mengamati kejujuran saat bermain, kesediaan bekerja sama dalam tim, kepedulian terhadap keselamatan teman, serta kemampuan menerima hasil pertandingan.

2. Contoh Kerangka Rubrik 4 Level yang Praktis
• Level 1 (Mulai Berkembang): Masih membutuhkan bimbingan langsung untuk melakukan pola gerak dasar dan memahami aturan permainan.
• Level 2 (Berkembang): Mampu melakukan gerak dasar dalam tempo pelan dengan sedikit koreksi serta menunjukkan usaha berpartisipasi aktif.
• Level 3 (Cakap): Melakukan gerak dasar secara konsisten dalam situasi permainan modifikasi dan mematuhi aturan keselamatan bersama.
• Level 4 (Mahir): Mengombinasikan keterampilan dengan kesadaran taktis, menjaga sportivitas tinggi, serta mampu membantu teman satu tim.

3. Strategi Penilaian Cepat untuk Kelas Besar
• Gunakan lembar observasi singkat dengan 3–4 nama siswa fokus per sesi permainan (penilaian bergilir).
• Manfaatkan penilaian sebaya (peer-assessment) berpasangan untuk latihan teknik dasar sederhana.
• Simpan catatan awal (diagnostik) agar perkembangan tiap individu benar-benar terlihat di akhir bab.

[Catatan Praktik Guru: Sertakan 1 contoh situasi penilaian di kelas Anda yang menunjukkan kemajuan siswa dari pemula menjadi lebih percaya diri.]

FAQ (Pertanyaan Umum)
• Apakah rubrik ini berlaku untuk SD, SMP, dan SMA?
Ya. Strukturnya sama, cukup sesuaikan tingkat kesulitan indikator keterampilan gerak dengan fase capaian pembelajaran masing-masing jenjang.`,
  },
  {
    id: 'draft-pjok-manajemen-lapangan',
    title: 'Tips Manajemen Kelas Besar dan Keamanan Lapangan Saat Jam Pelajaran PJOK',
    category: 'Pendidikan PJOK',
    summary:
      'Strategi menjaga ketertiban, waktu gerak aktif (MVPA), serta standar keselamatan peserta didik ketika mengajar satu rombongan belajar penuh di ruang terbuka.',
    accentHex: '#0ea5e9',
    secondaryHex: '#6366f1',
    thumbShortTitle: 'Manajemen Lapangan',
    thumbSubtitle: 'Kelas Besar, Tertib & Aktif Bergerak',
    personalNotePrompt:
      'Bagikan aturan isyarat peluit atau formasi baris yang biasa Anda pakai di sekolah.',
    body: `Mengajar PJOK di luar ruangan memiliki dinamika yang jauh berbeda dibandingkan mengajar di dalam kelas. Ruang yang luas, suara lingkungan sekitar, dan antusiasme siswa dapat membuat waktu pelajaran habis hanya untuk menertibkan barisan. Manajemen kelas yang jelas membuat siswa bergerak lebih banyak dan aman.

1. Bangun Sistem Isyarat yang Konsisten
Sepakati kode sederhana sejak minggu pertama semester:
• Satu tiupan pendek: Mulai atau ganti aktivitas.
• Dua tiupan pendek: Berhenti seketika dan pegang alat (tidak memantulkan atau menendang bola).
• Satu tiupan panjang: Berkumpul di titik setengah lingkaran guru dalam hitungan sepuluh detik.

2. Kurangi Waktu Antre dengan Sistem Pos (Station Rotation)
Hindari membuat satu antrean panjang berisi 30 siswa untuk satu buah bola. Pecah kelas menjadi 4–5 kelompok kecil yang berpindah pos setiap 5–7 menit. Dengan pola ini, hampir semua siswa aktif bergerak secara bersamaan.

3. Standar Keamanan Praktis di Lapangan
• Lakukan pengecekan cepat area sebelum siswa keluar kelas (batu, permukaan licin, tiang tanpa pengaman).
• Arahkan posisi siswa membelakangi sinar matahari saat mendengarkan penjelasan singkat.
• Jadwalkan jeda minum rutin, terutama pada jam pelajaran siang hari.
• Siapkan kotak P3K dasar dan pahami prosedur penanganan pertama untuk luka lecet atau keseleo ringan.

4. Penjelasan Singkat, Praktik Lebih Lama
Usahakan setiap sesi instruksi tidak lebih dari 2–3 menit. Tunjukkan contoh gerakan secara visual agar siswa langsung memahami tugas sebelum kembali aktif bergerak.

[Catatan Praktik Guru: Tuliskan cara Anda menyiasati keterbatasan alat atau luas lapangan agar seluruh siswa tetap kebagian giliran bergerak.]

FAQ (Pertanyaan Umum)
• Apa yang dilakukan jika cuaca tiba-tiba hujan saat jam PJOK?
Siapkan skenario cadangan di ruang kelas atau selasar, seperti kuis aturan olahraga, analisis video teknik, atau senam peregangan ringan di tempat.`,
  },
  {
    id: 'draft-pjok-kebugaran-harian',
    title: 'Membangun Kebiasaan Kebugaran Jasmani Mandiri di Kalangan Pelajar Era Digital',
    category: 'Pendidikan PJOK',
    summary:
      'Langkah realistis mengajak siswa mengurangi waktu duduk terlalu lama melalui jurnal aktivitas fisik sederhana, tantangan ringan, dan refleksi kesehatan.',
    accentHex: '#22c55e',
    secondaryHex: '#38bdf8',
    thumbShortTitle: 'Kebugaran Mandiri',
    thumbSubtitle: 'Gaya Hidup Aktif untuk Pelajar',
    personalNotePrompt:
      'Tambahkan contoh kebiasaan sehat sederhana yang sering Anda anjurkan kepada siswa di luar jam sekolah.',
    body: `Waktu layar yang semakin tinggi membuat banyak pelajar menghabiskan sebagian besar hari dalam posisi duduk. Mata pelajaran PJOK memiliki peran strategis untuk tidak hanya melatih gerak selama jam sekolah, tetapi juga menumbuhkan kebiasaan hidup aktif yang bertahan hingga dewasa.

1. Ubah Target dari "Atletis" Menjadi "Aktif Setiap Hari"
Tidak semua siswa perlu menjadi atlet cabang tertentu. Yang jauh lebih penting adalah membangun rutinitas bergerak 30–60 menit per hari melalui jalan kaki, bersepeda, peregangan pagi, membantu pekerjaan rumah, atau permainan ringan bersama teman.

2. Gunakan Jurnal Kebugaran Mini 7 Hari
Ajak siswa mencatat aktivitas fisik ringan selama satu minggu menggunakan format sederhana:
• Jenis aktivitas yang dilakukan.
• Perkiraan durasi (menit).
• Perasaan tubuh setelah bergerak (segar, lelah ringan, lebih fokus).

Pendekatan ini melatih kesadaran diri tanpa memberi tekanan angka yang memberatkan.

3. Tantangan Kelas Inklusif Tanpa Kompetisi Berlebihan
Alih-alih membandingkan siapa yang terkuat, buat target bersama satu kelas—misalnya seluruh kelas mengumpulkan total menit gerak aktif dalam seminggu. Siswa yang biasanya pasif akan merasa kontribusinya tetap dihargai.

4. Libatkan Edukasi Tidur dan Hidrasi
Kebugaran jasmani tidak lepas dari pola istirahat dan minum air putih yang cukup. Sisipkan diskusi singkat 3 menit mengenai dampak begadang terhadap fokus belajar dan kesiapan tubuh saat berolahraga pagi.

[Catatan Praktik Guru: Ceritakan tantangan nyata yang paling sering muncul terkait gaya hidup sedentari siswa di sekolah Anda.]

FAQ (Pertanyaan Umum)
• Apakah jurnal kebugaran harus berbentuk aplikasi?
Tidak harus. Buku catatan kecil atau lembar ceklist cetak satu halaman sama efektifnya dan lebih mudah diterapkan di sekolah dengan akses gawai terbatas.`,
  },
  {
    id: 'draft-km-atp-cp-pjok',
    title: 'Langkah Praktis Memetakan CP Menjadi ATP dan Tujuan Pembelajaran PJOK',
    category: 'Kurikulum Merdeka',
    summary:
      'Panduan alur kerja sederhana untuk menerjemahkan Capaian Pembelajaran (CP) ke Alur Tujuan Pembelajaran (ATP) yang runtut sepanjang satu tahun ajaran.',
    accentHex: '#6366f1',
    secondaryHex: '#38bdf8',
    thumbShortTitle: 'Pemetaan CP ke ATP',
    thumbSubtitle: 'Alur Tujuan Pembelajaran PJOK',
    personalNotePrompt:
      'Bagikan urutan materi yang paling cocok diterapkan di semester ganjil dan genap sekolah Anda.',
    body: `Menyusun Alur Tujuan Pembelajaran (ATP) dari dokumen Capaian Pembelajaran (CP) sering terasa rumit di awal tahun ajaran. Padahal, dengan pola pemetaan bertahap, guru dapat menghasilkan alur belajar satu tahun yang jelas, realistis, dan mudah disesuaikan dengan kondisi fasilitas sekolah.

1. Pahami Elemen Utama CP PJOK
Baca CP per fase secara menyeluruh untuk menangkap gambaran besar kompetensi: keterampilan gerak, pengetahuan gerak, pemanfaatan gerak, serta pengembangan karakter dan nilai sportivitas.

2. Pecah Kalimat Kompetensi Menjadi Unit yang Terukur
Identifikasi kata kerja operasional (seperti mempraktikkan, menganalisis, memodifikasi, mengevaluasi) lalu pasangkan dengan materi kontekstual—misalnya permainan invasi, permainan net, atletik dasar, aktivitas ritmik, atau kebugaran jasmani.

3. Urutkan dari Sederhana ke Kompleks
• Awal semester: fokus pada adaptasi gerak dasar, keselamatan, dan kesepakatan aturan kelas.
• Tengah semester: kembangkan keterampilan bermain beregu dan pemecahan masalah taktis.
• Akhir semester: hubungkan aktivitas dengan kebugaran mandiri, proyek kolaborasi, dan refleksi menyeluruh.

4. Cek Realisme Alokasi Waktu & Sarana
Pastikan setiap tujuan pembelajaran benar-benar sesuai dengan kalender efektif sekolah, jumlah jam pelajaran per minggu, serta ketersediaan alat olahraga yang ada. Lebih baik menuntaskan sedikit unit secara mendalam daripada mengejar banyak materi secara terburu-buru.

[Catatan Praktik Guru: Tuliskan 1 tips pribadi Anda saat menyesuaikan urutan ATP dengan cuaca, jadwal ujian, atau agenda sekolah.]

FAQ (Pertanyaan Umum)
• Apakah ATP boleh diubah di tengah semester?
Boleh. ATP adalah dokumen kerja yang fleksibel dan dapat disesuaikan berdasarkan hasil refleksi dan kesiapan belajar siswa.`,
  },
  {
    id: 'draft-km-diferensiasi-pjok',
    title: 'Menerapkan Pembelajaran Berdiferensiasi di Kelas PJOK Tanpa Menambah Beban Guru',
    category: 'Kurikulum Merdeka',
    summary:
      'Contoh nyata diferensiasi proses, alat, dan tingkat tantangan permainan agar siswa mahir tetap tertantang dan siswa pemula tetap percaya diri.',
    accentHex: '#818cf8',
    secondaryHex: '#10b981',
    thumbShortTitle: 'Diferensiasi PJOK',
    thumbSubtitle: 'Strategi Inklusif di Lapangan',
    personalNotePrompt:
      'Berikan contoh modifikasi aturan atau alat yang pernah berhasil membantu siswa pemula di kelas Anda.',
    body: `Di dalam satu kelas PJOK, selalu ada siswa yang sudah aktif di klub olahraga berdampingan dengan siswa yang baru pertama kali mencoba teknik dasar. Pembelajaran berdiferensiasi bukan berarti guru harus menyiapkan 30 rencana berbeda, melainkan menyediakan pilihan tantangan yang pas pada aktivitas yang sama.

1. Diferensiasi Alat (Equipment Modification)
Gunakan ukuran bola, tinggi net, atau berat alat yang bervariasi. Contohnya, saat belajar passing bola voli, kelompok pemula dapat memakai bola ringan yang memantul lebih pelan, sementara kelompok mahir menggunakan bola standar.

2. Diferensiasi Jarak dan Target
Dalam aktivitas lempar tangkap atau menembak ke sasaran, sediakan tiga garis jarak berbeda (dekat, sedang, jauh). Siswa bebas memulai dari garis yang sesuai dengan kesiapan masing-masing lalu naik tingkat setelah merasa nyaman.

3. Diferensiasi Aturan Permainan (Prinsip STEP)
Gunakan panduan Space (ruang), Task (tugas), Equipment (alat), dan People (jumlah pemain) untuk mengatur tingkat kesulitan tanpa memisahkan kelas menjadi kelompok yang terasa memberi label.

4. Umpan Balik yang Fokus pada Usaha & Strategi
Berikan apresiasi spesifik, misalnya "Posisi lututmu sudah lebih siap saat menerima bola," alih-alih sekadar "Bagus" atau "Kurang tepat." Umpan balik konkret membantu setiap siswa tahu langkah perbaikan berikutnya.

[Catatan Praktik Guru: Ceritakan satu contoh bagaimana modifikasi kecil membuat siswa yang sebelumnya ragu jadi lebih berani mencoba.]

FAQ (Pertanyaan Umum)
• Apakah memberi pilihan jarak berbeda terasa tidak adil?
Justru sebaliknya. Keadilan dalam pembelajaran berarti setiap siswa mendapat peluang sukses dan tantangan yang sesuai dengan titik awal kemampuannya.`,
  },
  {
    id: 'draft-km-refleksi-akhir',
    title: '5 Pertanyaan Refleksi Akhir Jam PJOK yang Membangun Kesadaran Gerak Siswa',
    category: 'Kurikulum Merdeka',
    summary:
      'Panduan menutup sesi olahraga selama 3–5 menit dengan tanya jawab bermakna agar pembelajaran tidak berhenti di aktivitas fisik semata.',
    accentHex: '#38bdf8',
    secondaryHex: '#f59e0b',
    thumbShortTitle: 'Refleksi Akhir PJOK',
    thumbSubtitle: 'Penutup Bermakna 3–5 Menit',
    personalNotePrompt:
      'Tambahkan satu kalimat pertanyaan penutup yang paling sering Anda tanyakan ke siswa saat pendinginan.',
    body: `Banyak jam pelajaran PJOK berakhir terburu-buru saat bel berbunyi tanpa momen pendinginan mental dan refleksi. Padahal, jeda 3–5 menit terakhir adalah waktu emas untuk membantu siswa mengaitkan pengalaman bermain dengan pemahaman hidup sehat dan nilai karakter.

1. Lima Pertanyaan Refleksi Siap Pakai
1. "Bagian gerakan mana yang hari ini paling menantang bagimu, dan cara apa yang kamu coba untuk mengatasinya?"
2. "Saat bermain tadi, keputusan apa yang membantu timmu bekerja sama lebih baik?"
3. "Apa perubahan yang kamu rasakan pada napas, detak jantung, atau otot tubuhmu dibandingkan sebelum pemanasan?"
4. "Sikap sportivitas apa yang kamu lihat dilakukan temanmu hari ini?"
5. "Satu kebiasaan gerak sederhana apa yang bisa kamu praktikkan di rumah minggu ini?"

2. Cara Melakukannya Tanpa Menghabiskan Waktu
• Ajak siswa menjawab dengan isyarat jempol (atas/tengah/bawah) sebelum memilih 1–2 siswa untuk bercerita singkat.
• Lakukan bersamaan dengan gerakan peregangan statis dan pengaturan napas.
• Untuk jenjang SMP/SMA, sesekali gunakan kartu keluar (exit slip) satu kalimat di buku catatan.

3. Manfaat bagi Guru
Jawaban singkat siswa memberi umpan balik langsung mengenai apakah instruksi sudah jelas, apakah tingkat permainan terlalu sulit, dan materi mana yang perlu diulang pada pertemuan berikutnya.

[Catatan Praktik Guru: Tulis satu jawaban menarik dari siswa Anda yang menunjukkan pemahaman mereka mulai berkembang.]

FAQ (Pertanyaan Umum)
• Bagaimana jika siswa malu berbicara di depan kelas?
Mulailah dari berbagi dengan teman sebangku/pasangan terlebih dahulu selama 30 detik (think-pair-share) sebelum meminta perwakilan bicara.`,
  },
  {
    id: 'draft-km-p5-sportivitas',
    title: 'Ide Proyek Kokurikuler Bertema Hidup Sehat, Anti-Perundungan & Sportivitas Sekolah',
    category: 'Kurikulum Merdeka',
    summary:
      'Rancangan proyek kolaboratif lintas mata pelajaran yang mengaitkan olahraga, kampanye gaya hidup aktif, dan budaya saling menghargai di lingkungan sekolah.',
    accentHex: '#ec4899',
    secondaryHex: '#6366f1',
    thumbShortTitle: 'Proyek Hidup Sehat',
    thumbSubtitle: 'Kolaborasi Sportivitas & Karakter',
    personalNotePrompt:
      'Sebutkan kegiatan sekolah (misalnya senam pagi atau class meeting) yang bisa disinergikan dengan ide ini.',
    body: `Olahraga dan aktivitas jasmani merupakan laboratorium karakter terbaik di sekolah. Melalui proyek kokurikuler bertema hidup sehat dan sportivitas, guru PJOK dapat berkolaborasi dengan guru Bahasa Indonesia, Seni Budaya, maupun Informatika untuk menciptakan dampak nyata bagi lingkungan sekolah.

1. Tiga Ide Proyek Kolaboratif yang Mudah Dijalankan
a) Festival Permainan Tradisional Inklusif
Siswa meriset permainan tradisional daerah, menulis panduan aturan ramah anak, mendesain poster ajakan, lalu memandu adik kelas bermain bersama.

b) Kampanye "Istirahat Aktif 10 Menit"
Kelompok siswa menyusun rangkaian peregangan sederhana di kelas atau koridor untuk membantu teman-teman mengatasi pegal akibat belajar duduk lama.

c) Media Edukasi Anti-Perundungan di Lapangan
Siswa membuat infografis, video pendek, atau slogan positif tentang budaya saling menyemangati dan menerima kekalahan secara sportif saat pertandingan sekolah.

2. Tahapan Pelaksanaan Singkat
• Pengenalan isu: amati kebiasaan gerak atau interaksi bermain di sekolah.
• Perencanaan kelompok: bagi peran peneliti, penulis panduan, desainer visual, dan fasilitator lapangan.
• Aksi nyata: jalankan kegiatan selama satu hari khusus atau terintegrasi dalam jam rutin sekolah.
• Evaluasi & pameran karya: refleksikan hal baik dan perbaikan yang ditemukan bersama.

[Catatan Praktik Guru: Ceritakan satu contoh kolaborasi kecil antar guru yang paling berkesan di sekolah Anda.]

FAQ (Pertanyaan Umum)
• Apakah proyek seperti ini wajib mengeluarkan biaya besar?
Tidak. Prioritaskan barang sederhana, kreativitas siswa, serta fasilitas yang sudah dimiliki sekolah.`,
  },
  {
    id: 'draft-edutech-ai-etis',
    title: 'Panduan Etis Menggunakan AI untuk Menyusun Perangkat Ajar Tanpa Kehilangan Sentuhan Guru',
    category: 'EduTech & AI',
    summary:
      'Kerangka kerja praktis memanfaatkan kecerdasan buatan sebagai asisten draf administrasi sekaligus menjaga kualitas pedagogis dan konteks nyata siswa.',
    accentHex: '#818cf8',
    secondaryHex: '#0ea5e9',
    thumbShortTitle: 'AI Etis untuk Guru',
    thumbSubtitle: 'Human-in-the-Loop Perangkat Ajar',
    personalNotePrompt:
      'Tambahkan contoh bagian mana dari modul ajar yang selalu Anda revisi sendiri agar sesuai kondisi sekolah.',
    body: `Kecerdasan buatan (AI) dapat membantu guru menghemat banyak waktu saat merancang kerangka dokumen pembelajaran. Namun, hasil dari AI hanyalah draf awal yang bersifat umum. Sentuhan profesional guru—memahami karakter kelas, budaya lokal, serta batas keamanan siswa—tetap menjadi kunci utama kualitas pendidikan.

1. Prinsip "Human-in-the-Loop"
Perlakukan AI seperti asisten pembuat kerangka, bukan pengambil keputusan akhir. Setiap tujuan pembelajaran, soal evaluasi, dan instruksi aktivitas fisik wajib dibaca ulang serta diuji kelayakannya oleh guru.

2. Hal yang Efektif Dibantu oleh AI
• Menyusun kerangka awal Alur Tujuan Pembelajaran dan daftar ide permainan modifikasi.
• Merumuskan variasi pertanyaan pemantik dan rubrik deskriptif 4 level.
• Menyederhanakan bahasa materi agar cocok dengan jenjang usia siswa.
• Menghasilkan daftar ide proyek lintas mata pelajaran.

3. Hal yang Wajib Disesuaikan Manual oleh Guru
• Kondisi sarana lapangan, jumlah alat, dan jumlah siswa aktual.
• Keamanan fisik gerakan untuk anak dengan kebutuhan khusus atau riwayat cedera.
• Konteks lokal, nama permainan daerah, dan nilai karakter sekolah.
• Verifikasi fakta ilmiah kesehatan atau regulasi kurikulum terbaru agar selalu akurat.

4. Lindungi Privasi Data Siswa
Hindari memasukkan nama lengkap, alamat, nilai pribadi, atau identitas sensitif siswa ke dalam alat AI publik. Gunakan kode anonim (misalnya "Siswa A") saat meminta bantuan pengolahan format instrumen.

[Catatan Praktik Guru: Tulis satu pengalaman nyata saat AI memberi ide awal yang bagus namun tetap perlu Anda ubah agar cocok di lapangan.]

FAQ (Pertanyaan Umum)
• Apakah penggunaan AI menurunkan kualitas modul ajar?
Tidak, asalkan guru aktif melakukan kurasi, penyuntingan bahasa, dan penyesuaian dengan realitas kelas masing-masing.`,
  },
  {
    id: 'draft-edutech-game-web',
    title: 'Mengapa Game Edukasi Interaktif Berbasis Web Meningkatkan Fokus Belajar Teori PJOK',
    category: 'EduTech & AI',
    summary:
      'Keunggulan kuis dan gim interaktif ringan untuk mengajarkan kebugaran jasmani, aturan olahraga, dan kesehatan di kelas maupun saat tugas mandiri.',
    accentHex: '#38bdf8',
    secondaryHex: '#22c55e',
    thumbShortTitle: 'Game Edukasi Web',
    thumbSubtitle: 'Belajar Teori PJOK Secara Interaktif',
    personalNotePrompt:
      'Bagikan respons siswa Anda saat mencoba kuis atau game edukasi interaktif di kelas.',
    body: `Tidak semua materi PJOK dipraktikkan di lapangan. Topik seperti konsep kebugaran jasmani terkait keterampilan, nutrisi seimbang, pertolongan pertama, serta peraturan pertandingan sering memerlukan penguatan teori di dalam kelas. Game edukasi berbasis web membuat sesi teori terasa lebih hidup dan mudah diingat.

1. Keunggulan Media Berbasis Web Ringan
• Tidak perlu instalasi rumit: siswa cukup membuka tautan melalui browser ponsel atau komputer laboratorium.
• Umpan balik langsung: siswa langsung mengetahui alasan di balik jawaban benar atau keliru.
• Ramah untuk belajar ulang di rumah maupun sebagai permainan beregu di depan layar proyektor kelas.

2. Cara Mengintegrasikan Game ke dalam 15 Menit Teori
• 3 menit pertama: ajukan pertanyaan pengantar terkait materi hari itu.
• 8 menit inti: siswa memainkan tantangan secara berpasangan atau berkelompok sambil berdiskusi.
• 4 menit akhir: guru meluruskan konsep yang paling sering keliru dari hasil permainan.

3. Menjaga Keseimbangan dengan Aktivitas Fisik
Gunakan gim edukasi sebagai penguat konsep sebelum atau sesudah praktik di lapangan—bukan pengganti waktu gerak fisik siswa. Kombinasi belajar konsep yang menyenangkan dan praktik lapangan menghasilkan pemahaman yang lebih utuh.

[Catatan Praktik Guru: Ceritakan satu materi teori PJOK yang dulu sulit diingat siswa lalu menjadi lebih mudah lewat media interaktif.]

FAQ (Pertanyaan Umum)
• Bagaimana jika tidak semua siswa membawa ponsel ke sekolah?
Gunakan satu layar proyektor di depan kelas dan mainkan secara beregu sehingga seluruh siswa tetap terlibat aktif tanpa memerlukan banyak perangkat.`,
  },
  {
    id: 'draft-edutech-administrasi-digital',
    title: 'Merapikan Jurnal Mengajar, Daftar Nilai & Arsip Modul Ajar dalam Satu Alur Digital',
    category: 'EduTech & AI',
    summary:
      'Tips menata folder dokumen guru, penamaan file yang konsisten, serta pencadangan rutin agar administrasi sekolah selalu siap saat supervisi.',
    accentHex: '#10b981',
    secondaryHex: '#6366f1',
    thumbShortTitle: 'Arsip Digital Guru',
    thumbSubtitle: 'Jurnal, Nilai & Modul Rapi Terdata',
    personalNotePrompt:
      'Tambahkan sistem penamaan folder atau jadwal backup rutin yang paling nyaman Anda lakukan.',
    body: `Banyak guru merasa terbebani menjelang supervisi atau akhir semester bukan karena kurang mengajar, melainkan karena dokumen tersebar di berbagai grup pesan, flashdisk, dan folder ponsel. Membangun satu alur pengarsipan digital sederhana menghemat waktu dan mengurangi stres administratif.

1. Struktur Folder Standar Tahun Ajaran
Buat satu folder utama per tahun ajaran dengan empat subfolder tetap:
• 01_Perangkat_Ajar (CP, ATP, Modul Ajar, Prota, Prosem).
• 02_Asesmen_dan_Nilai (Rubrik, Daftar Nilai, Analisis Diagnostik).
• 03_Jurnal_dan_Refleksi (Catatan Pertemuan, Presensi, Program Remedial).
• 04_Dokumentasi_Praktik_Baik (Foto Kegiatan, Karya Siswa, Bahan Ajar).

2. Aturan Penamaan File yang Mudah Dicari
Gunakan pola konsisten: "[Jenjang]_[Kelas]_[Topik]_[Tanggal/Revisi]".
Contoh: "SMP_Kelas8_BolaVoli_ModulAjar_2026". Hindari nama file seperti "final_baru_banget_fix2".

3. Kebiasaan Cadangan (Backup) Mingguan
Luangkan 10 menit setiap akhir pekan untuk memastikan file penting sudah tersimpan di penyimpanan cloud tepercaya maupun cadangan lokal agar aman jika perangkat rusak atau hilang.

4. Manfaat Jangka Panjang
Arsip yang rapi mempermudah guru mengembangkan portofolio profesional, berbagi praktik baik dengan rekan MGMP/KKG, serta menyempurnakan perangkat ajar di tahun berikutnya tanpa memulai dari nol.

[Catatan Praktik Guru: Tulis satu kebiasaan kecil merapikan dokumen yang paling membantu Anda menjelang akhir semester.]

FAQ (Pertanyaan Umum)
• Berapa lama waktu yang dibutuhkan untuk mulai merapikan arsip?
Mulai cukup dari dokumen semester berjalan saja selama 20–30 menit. Tidak perlu memindahkan semua file tahun-tahun lama sekaligus.`,
  },
  {
    id: 'draft-edutech-prompt-guru',
    title: 'Cara Membuat Prompt AI yang Terstruktur untuk Merancang LKPD dan Soal HOTS',
    category: 'EduTech & AI',
    summary:
      'Pola instruksi empat langkah (Peran, Konteks, Tugas, Format) agar draf LKPD dan soal berbasis studi kasus lebih relevan dengan situasi belajar nyata.',
    accentHex: '#0ea5e9',
    secondaryHex: '#f59e0b',
    thumbShortTitle: 'Prompt Terstruktur',
    thumbSubtitle: 'Kerangka LKPD & Soal HOTS',
    personalNotePrompt:
      'Sisipkan satu contoh kalimat prompt sederhana yang paling sering membantu pekerjaan Anda.',
    body: `Alasan paling umum mengapa hasil AI terasa kaku atau tidak cocok dengan kebutuhan kelas adalah instruksi (prompt) yang terlalu singkat. Menulis "buatkan soal PJOK" tentu menghasilkan daftar soal hafalan umum. Dengan struktur empat komponen sederhana, draf yang muncul menjadi jauh lebih terarah.

1. Rumus 4 Komponen: Peran – Konteks – Tugas – Format
• Peran: Jelaskan sudut pandang ahli yang diinginkan (misalnya guru PJOK SD/SMP/SMA).
• Konteks: Sebutkan jenjang, karakteristik kelas, alokasi waktu, dan alat yang tersedia di sekolah.
• Tugas: Rincikan tujuan spesifik—misalnya LKPD observasi gerak berpasangan atau 5 soal penalaran berbasis skenario permainan.
• Format: Tentukan bentuk keluaran, seperti tabel, daftar ceklist singkat, atau pilihan ganda lengkap dengan alasan kunci jawaban.

2. Contoh Perbandingan Prompt
Kurang tepat: "Buatkan soal tentang kebugaran jasmani."
Lebih baik: "Sebagai guru PJOK kelas VII SMP, buatkan 3 soal studi kasus tentang cara menyusun jadwal jalan kaki dan peregangan bagi siswa yang sering duduk lama. Sajikan dalam format: Skenario Singkat, Pertanyaan, dan Kunci Jawaban Analitis."

3. Iterasi Cepat dalam 2 Menit
Jika draf pertama masih terlalu panjang atau terlalu teknis bahasanya, cukup lanjutkan dengan perintah perbaikan: "Ringkas agar muat satu halaman cetak" atau "Gunakan bahasa yang lebih mudah dipahami siswa kelas IV SD."

[Catatan Praktik Guru: Bagikan satu tips kecil agar soal atau LKPD tetap sesuai dengan tingkat baca siswa di kelas Anda.]

FAQ (Pertanyaan Umum)
• Apakah soal hasil AI bisa langsung diberikan ke siswa?
Selalu periksa ulang akurasi kunci jawaban, kejelasan kalimat, dan kesesuaian konteks sebelum dibagikan kepada peserta didik.`,
  },
  {
    id: 'draft-desain-lkpd-rapi',
    title: 'Prinsip Mendesain LKPD Edukasi yang Jelas, Menarik, dan Hemat Tinta Saat Dicetak',
    category: 'Desain Edukasi',
    summary:
      'Panduan tata letak lembar kerja siswa (margin, ruang tulis, hierarki judul, dan kontras hitam-putih) agar nyaman dibaca dan mudah digunakan di lapangan.',
    accentHex: '#f59e0b',
    secondaryHex: '#ec4899',
    thumbShortTitle: 'Desain LKPD Rapi',
    thumbSubtitle: 'Nyaman Dibaca & Hemat Tinta',
    personalNotePrompt:
      'Ceritakan apakah siswa di sekolah Anda lebih nyaman memakai LKPD cetak satu halaman atau digital.',
    body: `Lembar Kerja Peserta Didik (LKPD) yang tampak menarik di layar laptop belum tentu nyaman dipakai saat dicetak hitam-putih dan dibawa ke lapangan olahraga. Desain LKPD yang efektif selalu mengutamakan kejelasan instruksi dan ruang gerak tangan siswa saat menulis.

1. Prioritaskan Latar Putih dan Garis Bersih
Hindari blok warna gelap besar di belakang teks karena menghabiskan banyak tinta dan menyulitkan siswa membaca hasil fotokopi. Gunakan kotak garis tipis (outline) dan warna aksen secukupnya pada judul bagian saja.

2. Beri Ruang Kosong (Whitespace) yang Cukup
• Atur margin minimal 1,5 cm di tiap sisi halaman.
• Pastikan ukuran kotak jawaban sebanding dengan panjang jawaban yang diminta.
• Gunakan ukuran huruf isi minimal 11–12 pt dengan jarak baris lega (1,3–1,5).

3. Susun Instruksi dengan Urutan Visual Jelas
Letakkan identitas siswa (Nama, Kelas, Tanggal) di bagian atas. Kelompokkan tugas ke dalam 2–3 blok bernomor dengan ikon sederhana (misalnya: Amati, Lakukan, Refleksikan).

4. Uji Cetak Satu Lembar Terlebih Dahulu
Sebelum memperbanyak untuk satu kelas, selalu cetak satu lembar uji coba untuk memeriksa ketajaman ikon, keterbacaan garis tabel, dan kecukupan ruang tulisan siswa.

[Catatan Praktik Guru: Tulis elemen desain favorit Anda yang membuat siswa lebih semangat mengisi LKPD.]

FAQ (Pertanyaan Umum)
• Berapa halaman ideal untuk satu kali pertemuan LKPD?
Satu halaman (atau bolak-balik maksimal dua halaman) biasanya paling praktis dan tidak membebani siswa saat dibawa keluar kelas.`,
  },
  {
    id: 'draft-desain-poster-lapangan',
    title: 'Cara Membuat Poster Pemanasan dan Keselamatan Olahraga yang Terbaca dari Jarak Jauh',
    category: 'Desain Edukasi',
    summary:
      'Tips memilih tipografi tebal, ilustrasi tahapan gerak, serta komposisi warna kontras tinggi untuk mading sekolah, koridor, dan area lapangan.',
    accentHex: '#ec4899',
    secondaryHex: '#f59e0b',
    thumbShortTitle: 'Poster Edukasi PJOK',
    thumbSubtitle: 'Keterbacaan & Kontras Tinggi',
    personalNotePrompt:
      'Tambahkan contoh lokasi pemasangan poster edukasi yang paling sering dibaca siswa di sekolah Anda.',
    body: `Poster edukasi yang dipasang di dinding sekolah atau papan informasi lapangan hanya memiliki waktu 3–5 detik untuk menarik perhatian siswa yang sedang berjalan. Jika penuh paragraf panjang dan warna yang saling bertabrakan, pesan keselamatan atau teknik gerak tidak akan terbaca.

1. Aturan 3 Tingkat Ukuran Informasi
• Judul Utama: Pendek (3–6 kata), menggunakan huruf tebal tanpa dekorasi rumit agar jelas dari jarak 3–5 meter.
• Visual Utama: Ilustrasi langkah gerakan atau diagram berurutan bernomor 1–2–3–4.
• Keterangan Pendek: Maksimal satu kalimat ringkas di bawah tiap langkah.

2. Jaga Kontras Warna Latar dan Teks
Gunakan kombinasi yang langsung terbaca seperti teks putih di atas latar biru tua/hijau tua, atau teks gelap di atas latar putih/krem terang. Hindari menempatkan tulisan kuning di atas latar putih atau teks tipis di atas foto ramai.

3. Berikan Fokus pada Keselamatan dan Aksi
Poster pengingat yang efektif langsung menyampaikan tindakan konkret—contohnya "Gunakan Sepatu Olahraga", "Pemanasan 5 Menit", atau "Minum Air Secukupnya".

4. Sesuaikan Ukuran Resolusi Cetak
Pastikan file gambar memiliki ketajaman tinggi (umumnya 300 DPI untuk ukuran A3/A4) agar tulisan dan ilustrasi tidak pecah saat dicetak untuk mading atau ruang UKS.

[Catatan Praktik Guru: Ceritakan satu tema poster olahraga yang paling sering ditanyakan atau diperhatikan siswa.]

FAQ (Pertanyaan Umum)
• Berapa banyak jenis huruf yang sebaiknya dipakai dalam satu poster?
Cukup maksimal dua jenis huruf: satu huruf tegas untuk judul dan satu huruf sederhana yang mudah dibaca untuk penjelasan.`,
  },
  {
    id: 'draft-desain-slide-pjok',
    title: 'Menata Slide Presentasi Materi Teori PJOK agar Tidak Membuat Siswa Cepat Bosan',
    category: 'Desain Edukasi',
    summary:
      'Panduan menyederhanakan teks di slide, memadukan diagram gerak, dan menyisipkan jeda interaksi singkat agar kelas teori tetap aktif.',
    accentHex: '#6366f1',
    secondaryHex: '#f59e0b',
    thumbShortTitle: 'Slide Teori PJOK',
    thumbSubtitle: 'Ringkas, Visual & Interaktif',
    personalNotePrompt:
      'Sisipkan cara favorit Anda mengajak siswa berinteraksi di tengah penayangan slide presentasi.',
    body: `Salah satu penyebab utama siswa mengantuk saat jam teori PJOK di dalam kelas adalah slide presentasi yang penuh salinan teks buku. Presentasi yang baik bukan berfungsi sebagai pengganti catatan penuh, melainkan panduan visual yang membantu guru bercerita dan mengajak siswa berdiskusi.

1. Gunakan Prinsip Ringkas per Slide
Usahakan satu slide hanya memuat satu gagasan pokok dengan 3–4 poin pendek. Simpan detail panjang di catatan pembicara (speaker notes) guru agar layar proyektor tetap lega dan rapi.

2. Perbesar Ukuran Huruf untuk Layar Proyektor
Gunakan minimal ukuran 28–32 pt untuk judul dan 20–24 pt untuk poin penjelasan supaya siswa yang duduk di bangku belakang tetap bisa membaca dengan nyaman tanpa menyipitkan mata.

3. Sisipkan Slide Tanya Jawab Tiap 5–7 Menit
Setelah menjelaskan dua atau tiga konsep, tampilkan satu slide berisi studi kasus foto atau pertanyaan tebak aturan. Minta siswa berdiskusi singkat dengan teman sebangku sebelum menampilkan jawabannya.

4. Akhiri dengan Ringkasan Satu Layar
Tutup presentasi dengan satu slide rangkuman berisi tiga poin utama yang wajib diingat siswa dan kaitannya dengan praktik lapangan pada pertemuan berikutnya.

[Catatan Praktik Guru: Tulis satu tips sederhana agar perpindahan dari penjelasan teori ke praktik lapangan tetap mulus.]

FAQ (Pertanyaan Umum)
• Apakah tema slide gelap atau terang lebih baik untuk ruang kelas?
Ruang kelas yang terang dan banyak jendela biasanya lebih terbaca menggunakan tema terang dengan teks gelap kontras tinggi, sedangkan ruang redup nyaman dengan tema gelap elegan.`,
  },
  {
    id: 'draft-pjok-denyut-nadi-sma',
    title: 'Cara Mengajarkan Penghitungan Denyut Nadi Latihan (Zona Aerobik) di Kelas PJOK SMA/SMK',
    category: 'Pendidikan PJOK',
    summary:
      'Panduan langkah demi langkah mengajarkan perhitungan Denyut Nadi Maksimal (DNM), zona intensitas latihan, serta lembar praktik pengukuran mandiri yang aman bagi pelajar.',
    accentHex: '#ef4444',
    secondaryHex: '#f59e0b',
    thumbShortTitle: 'Zona Denyut Nadi',
    thumbSubtitle: 'Rumus Praktis & Protokol Aman',
    personalNotePrompt:
      'Tambahkan contoh aktivitas peregangan atau lari ringan yang biasa Anda gunakan untuk mengukur denyut nadi siswa.',
    body: `Meminta siswa "berlari secukupnya" sering membuat latihan terlalu berat bagi sebagian siswa dan terlalu ringan bagi yang lain. Mengajarkan cara mengukur denyut nadi sendiri memberi bekal literasi kesehatan seumur hidup sekaligus memenuhi aspek ilmiah dalam pembelajaran PJOK jenjang SMA/SMK.

1. Rumus Dasar yang Mudah Dipahami Pelajar
• Denyut Nadi Maksimal (DNM) estimasi: 220 − usia (tahun). Contoh untuk siswa usia 16 tahun: 220 − 16 = 204 denyut per menit (dpm).
• Zona Pemanasan Ringan (50–60% DNM): sekitar 102–122 dpm.
• Zona Kebugaran Aerobik Sedang (60–75% DNM): sekitar 122–153 dpm — paling ideal untuk melatih daya tahan jantung dan paru-paru pelajar.
• Zona Intensitas Tinggi (di atas 80% DNM): cukup dipakai secara singkat pada atlet terlatih dan tidak wajib untuk jam kelas umum.

2. Cara Mengukur Nadi Secara Akurat di Lapangan (Metode 15 Detik)
a) Minta siswa meraba arteri radialis di pergelangan tangan (sisi ibu jari) menggunakan ujung jari telunjuk dan jari tengah — jangan memakai ibu jari karena memiliki denyut sendiri.
b) Hitung denyut selama 15 detik menggunakan stopwatch guru.
c) Kalikan hasilnya dengan 4 untuk memperoleh perkiraan denyut per menit.
Contoh: jika dalam 15 detik terhitung 28 denyut, maka 28 × 4 = 112 dpm.

3. Kesalahan Umum yang Sering Terjadi & Solusinya
• Siswa menekan pergelangan terlalu keras sehingga denyut tidak terasa → arahkan untuk menyentuh ringan sampai detak berirama ditemukan sebelum aba-aba "Mulai".
• Mengukur terlalu lama setelah berhenti sehingga nadi sudah turun → beri instruksi langsung mencari nadi dalam 5 detik pertama setelah peluit berhenti.
• Memaksakan target angka seragam untuk seluruh kelas → tekankan bahwa setiap siswa memantau progres pribadinya masing-masing.

4. Lembar Pengamatan Tiga Tahap (Siap Pakai)
Minta siswa mencatat tiga angka pada satu kartu kecil:
• Nadi Istirahat (sebelum pemanasan, duduk tenang 2 menit).
• Nadi Latihan (tepat setelah aktivitas inti 6–8 menit).
• Nadi Pemulihan (2 menit setelah pendinginan).

[Catatan Praktik Guru: Ceritakan 1 pertanyaan siswa yang paling sering muncul saat pertama kali belajar menghitung nadi sendiri.]

FAQ (Pertanyaan Umum)
• Apakah siswa wajib memiliki smartwatch atau jam pelacak detak jantung?
Tidak. Metode perabaan manual 15 detik akurat untuk edukasi dasar, gratis, dan melatih siswa lebih peka terhadap respons tubuh sendiri.
• Apa yang harus dilakukan jika siswa mengeluh pusing atau sesak saat latihan?
Hentikan aktivitas siswa tersebut seketika, arahkan duduk di tempat teduh dengan posisi nyaman, beri minum bertahap, dan hubungi petugas UKS atau orang tua sesuai prosedur sekolah.`,
  },
  {
    id: 'draft-edutech-panduan-laptop-guru',
    title: 'Panduan Memilih Laptop, Tablet, dan Proyektor Praktis untuk Produktivitas Guru di Sekolah',
    category: 'EduTech & AI',
    summary:
      'Perbandingan objektif spesifikasi minimal, daya tahan baterai, port koneksi, dan anggaran realistis agar guru tidak salah membeli perangkat mengajar.',
    accentHex: '#0ea5e9',
    secondaryHex: '#6366f1',
    thumbShortTitle: 'Perangkat Ajar Guru',
    thumbSubtitle: 'Tips Pilih Laptop & Tablet',
    personalNotePrompt:
      'Tambahkan jenis perangkat atau aksesoris sederhana yang paling sering membantu tugas mengajar Anda sehari-hari.',
    body: `Kebutuhan perangkat kerja seorang guru sangat berbeda dari gamer atau editor video profesional. Alih-alih tergiur spesifikasi tinggi dengan harga mahal, prioritas utama perangkat mengajar adalah stabilitas saat membuka banyak tab browser, baterai awet seharian di sekolah, bobot ringan, dan kemudahan tersambung ke proyektor.

1. Kriteria Minimal Laptop Guru yang Nyaman (Tahan 4–5 Tahun)
• RAM minimal 16 GB (atau 8 GB yang bisa di-upgrade): sangat terasa ketika membuka aplikasi pengolah dokumen, Canva, spreadsheet nilai, dan beberapa tab browser secara bersamaan.
• Penyimpanan SSD 512 GB: waktu nyala laptop cepat dan cukup menampung arsip perangkat ajar, foto dokumentasi, serta presentasi satu tahun ajaran.
• Layar 13–14 inci dengan tingkat kecerahan baik (minimal 300 nits) dan lapisan anti-silau (matte) agar tetap nyaman dipakai di kelas terang.
• Daya tahan baterai realistis 7–9 jam kerja ringan supaya tidak bergantung terus-menerus pada stopkontak kelas.

2. Kapan Tablet Lebih Praktis daripada Laptop?
Tablet sangat unggul bagi guru PJOK atau guru lapangan yang membutuhkan:
• Presensi digital cepat dan pengisian rubrik observasi sambil berdiri.
• Menampilkan contoh diagram gerakan atau rekaman video umpan balik langsung di luar ruangan.
• Mencatat sketsa strategi permainan dengan stylus.
Namun untuk menyusun tabel nilai panjang dan tata letak dokumen administrasi, laptop tetap jauh lebih efisien.

3. Kesalahan Umum Saat Membeli Perangkat Mengajar
• Membeli laptop tanpa port HDMI atau lupa membawa adaptor Type-C ke HDMI saat berpindah kelas proyektor.
• Mengorbankan RAM demi prosesor tinggi padahal RAM besar jauh lebih penting untuk multitasking guru.
• Tidak menyiapkan penyimpanan cadangan cloud sehingga arsip berisiko hilang saat perangkat bermasalah.

4. Checklist Wajib Sebelum Membeli
• Cek ketersediaan layanan servis resmi di kota terdekat.
• Pastikan keyboard nyaman untuk mengetik modul ajar dalam durasi lama.
• Uji bobot laptop beserta charger (idealnya total di bawah 1,8 kg bila sering dibawa pulang-pergi).

[Catatan Praktik Guru: Bagikan pengalaman singkat apakah Anda lebih nyaman menyiapkan perangkat ajar di laptop, tablet, atau kombinasi keduanya.]

FAQ (Pertanyaan Umum)
• Apakah guru wajib membeli laptop dengan kartu grafis khusus?
Tidak perlu, kecuali mengajar mata pelajaran desain 3D berat atau editing video resolusi tinggi setiap hari. Grafis bawaan modern sudah sangat mumpuni untuk Canva, presentasi, dan desain poster ringan.`,
  },
  {
    id: 'draft-pjok-ujian-praktik-objektif',
    title: 'Cara Merancang Ujian Praktik PJOK yang Objektif, Terstruktur, dan Minim Protes Nilai',
    category: 'Pendidikan PJOK',
    summary:
      'Kerangka persiapan penilaian sumatif praktik: publikasi kriteria sejak awal, pembagian pos pengujian efisien, hingga format dokumentasi transparan.',
    accentHex: '#10b981',
    secondaryHex: '#f59e0b',
    thumbShortTitle: 'Ujian Praktik PJOK',
    thumbSubtitle: 'Objektif, Adil & Transparan',
    personalNotePrompt:
      'Ceritakan cara Anda menyampaikan kriteria penilaian praktik sebelum hari ujian berlangsung.',
    body: `Ujian praktik PJOK kerap memicu kebingungan nilai apabila kriteria tidak diumumkan sejak awal atau guru menguji puluhan siswa sendirian dengan satu alur antrean panjang. Dengan sistem penilaian terstruktur, ujian berjalan lancar, selesai tepat waktu, dan setiap siswa memahami dasar skor yang diterimanya.

1. Bagikan Rubrik Minimal Satu Minggu Sebelum Ujian
Berikan siswa gambaran jelas mengenai tiga hal:
• Gerakan atau rangkaian tugas apa yang akan diuji.
• Empat level skor beserta contoh deskripsi konkretnya (misalnya: sikap awal, pelaksanaan, akhiran, dan kepatuhan aturan).
• Jumlah kesempatan percobaan yang adil bagi setiap siswa.

2. Terapkan Format 2 Pos Paralel untuk Efisiensi Waktu
Jika menguji satu kelas berisi 32–36 siswa dalam 2 jam pelajaran:
• Pos A: Pengujian utama yang diamati langsung oleh guru.
• Pos B: Pemanasan mandiri, latihan berpasangan, atau tugas refleksi singkat tertulis untuk kelompok yang menunggu giliran.
Dengan pola ini, siswa yang menunggu tetap tertib dan siap secara fisik saat dipanggil.

3. Kesalahan Umum Saat Ujian Praktik & Cara Menghindarinya
• Menilai hanya dari hasil akhir bola masuk tanpa memperhatikan proses teknik → beri bobot seimbang (misalnya 60% kualitas gerak, 25% konsistensi/hasil, 15% sikap & keselamatan).
• Tidak menyediakan sesi susulan terencana bagi siswa yang sedang sakit → siapkan satu jadwal khusus dan alternatif tugas analisis gerak jika kondisi fisik belum pulih.
• Tidak mencatat skor langsung di tempat → gunakan tabel cetak sederhana atau spreadsheet di tablet dengan kolom nilai terpisah per indikator.

4. Contoh Pembobotan Skor Sumatif yang Seimbang
• Penguasaan Teknik Dasar & Keselamatan: 40%
• Aplikasi dalam Permainan / Kebugaran: 35%
• Sportivitas, Kehadiran & Kesiapan: 15%
• Refleksi / Pemahaman Konsep: 10%

[Catatan Praktik Guru: Tulis satu tips kecil Anda untuk menenangkan siswa yang gugup saat ujian praktik berlangsung.]

FAQ (Pertanyaan Umum)
• Apakah siswa dengan keterbatasan fisik sementara tetap bisa dinilai?
Bisa. Berikan bentuk asesmen alternatif yang setara seperti observasi aturan permainan, peran pencatat skor, atau analisis video teknik dasar dengan rubrik terpisah.`,
  },
  {
    id: 'draft-edutech-monetisasi-karya-guru',
    title: 'Panduan Membangun dan Memonetisasi Produk Digital Edukasi Guru Secara Etis & Berkelanjutan',
    category: 'EduTech & AI',
    summary:
      'Langkah praktis mengubah perangkat ajar, template presentasi, dan media belajar buatan sendiri menjadi portofolio digital bermanfaat yang menghasilkan pendapatan tambahan.',
    accentHex: '#f59e0b',
    secondaryHex: '#38bdf8',
    thumbShortTitle: 'Produk Digital Guru',
    thumbSubtitle: 'Strategi Karya Edukasi Etis',
    personalNotePrompt:
      'Sebutkan jenis karya digital pertama yang paling sering dicari rekan guru di komunitas Anda.',
    body: `Banyak pendidik setiap semester membuat media pembelajaran, rubrik penilaian, infografis, serta lembar kerja berkualitas tinggi yang hanya tersimpan di satu laptop sekolah. Mengemas ulang karya orisinal tersebut menjadi produk digital yang rapi membantu sesama guru menghemat waktu sekaligus membuka peluang penghasilan tambahan yang etis.

1. Mulai dari Masalah Nyata yang Paling Sering Dikeluhkan Guru
Produk digital edukasi yang paling diminati biasanya menyelesaikan pekerjaan berulang:
• Template administrasi dan rubrik penilaian siap pakai yang mudah diedit.
• Panduan permainan pemanasan dan LKPD visual siap cetak.
• Media kuis interaktif atau presentasi materi yang terstruktur per jenjang.
• Panduan langkah demi langkah (e-book praktis) dengan contoh konkret.

2. Jaga Kualitas, Legalitas, dan Hak Cipta
• Pastikan 100% isi merupakan karya orisinal atau hasil pengembangan mandiri yang sudah diuji.
• Gunakan font, ikon, dan foto berlisensi aman (bebas royalti atau lisensi komersial resmi).
• Jangan menjual kembali dokumen resmi pemerintah atau karya milik pihak lain tanpa izin.
• Sertakan panduan cara penggunaan singkat agar pembeli langsung paham tanpa bingung.

3. Bangun Kepercayaan Lewat Portofolio & Konten Gratis
Sebelum menawarkan produk berbayar, bagikan terlebih dahulu artikel edukatif, tips singkat, atau contoh cuplikan (preview) gratis melalui website pribadi dan media sosial. Pembaca yang merasakan manfaat dari panduan gratis Anda akan jauh lebih percaya pada kualitas karya lengkapnya.

4. Kesalahan Umum Kreator Edukasi Pemula
• Langsung membuat paket sangat besar sebelum menguji minat pasar → mulai dari satu solusi kecil yang fokus.
• Mengabaikan layanan purna jual sederhana seperti tautan bantuan atau pembaruan revisi kecil.
• Mengandalkan satu platform saja tanpa memiliki website portofolio milik sendiri sebagai pusat informasi resmi.

[Catatan Praktik Guru: Bagikan satu pelajaran berharga yang Anda dapat saat pertama kali membagikan atau mempublikasikan karya digital kepada sesama guru.]

FAQ (Pertanyaan Umum)
• Apakah guru yang baru belajar desain tetap bisa membuat produk digital edukasi?
Bisa. Fokus utama guru pembeli adalah kerapian isi, keakuratan konsep kurikulum, dan kemudahan diedit — bukan ornamen desain yang rumit.`,
  },
  {
    id: 'draft-pjok-keamanan-asma-cedera',
    title: 'Checklist Aman Mengajar PJOK bagi Siswa dengan Asma, Alergi, atau Pemulihan Cedera Ringan',
    category: 'Pendidikan PJOK',
    summary:
      'Prosedur praktis pemetaan riwayat kesehatan awal semester, penyesuaian intensitas aktivitas, serta tanda peringatan yang wajib diketahui setiap pendidik olahraga.',
    accentHex: '#ef4444',
    secondaryHex: '#0ea5e9',
    thumbShortTitle: 'Keselamatan Siswa PJOK',
    thumbSubtitle: 'Penyesuaian Asma & Cedera Ringan',
    personalNotePrompt:
      'Tuliskan alur koordinasi sederhana antara guru PJOK, wali kelas, dan UKS di sekolah Anda.',
    body: `Keamanan peserta didik selalu berada di atas target kurikulum maupun skor kompetisi. Dalam setiap kelas PJOK, bisa saja terdapat siswa dengan riwayat asma, alergi debu lapangan, atau sedang dalam masa pemulihan keseleo ringan. Kesiapan guru mengenali batas aman membuat seluruh siswa tetap terlayani secara manusiawi.

1. Pemetaan Riwayat Kesehatan Secara Rahasia di Awal Semester
Bagikan lembar singkat kepada orang tua/wali (atau koordinasi bersama wali kelas dan UKS) untuk mengetahui:
• Riwayat asma, pusing berulang, atau kondisi jantung yang memerlukan pengawasan dokter.
• Cedera sendi/tulang dalam 6 bulan terakhir.
• Obat pribadi yang perlu dibawa siswa (misalnya inhaler yang disarankan dokter).
Simpan catatan ini secara pribadi—jangan diumumkan di depan kelas agar privasi siswa tetap terjaga.

2. Strategi Penyesuaian Aktivitas yang Tetap Bermakna
• Terapkan pemanasan bertahap lebih panjang dan hindari lonjakan aktivitas intens secara mendadak.
• Berikan opsi istirahat pendek tanpa rasa malu ketika siswa memberi isyarat mulai sesak atau nyeri.
• Untuk siswa yang belum boleh berlari penuh, libatkan sebagai pencatat statistik gerak, asisten pengatur alat, atau pengamat teknik agar tetap belajar konsep materi.

3. Tanda Peringatan Wajib Berhenti Seketika
Segera hentikan siswa dari aktivitas fisik dan aktifkan prosedur bantuan UKS/medis sekolah apabila muncul:
• Napas berbunyi mengi, batuk terus-menerus, atau kesulitan mengucapkan satu kalimat penuh.
• Pusing berat, wajah sangat pucat, atau mual hebat.
• Nyeri tajam pada sendi/otot disertai pembengkakan.

4. Komunikasi Tertulis dengan Orang Tua
Apabila terjadi kejadian medis ringan selama jam PJOK, selalu sampaikan laporan singkat faktual kepada wali kelas dan orang tua pada hari yang sama—termasuk tindakan pertolongan pertama yang telah diberikan.

[Catatan Praktik Guru: Tambahkan satu kebiasaan pengecekan kesiapan siswa yang selalu Anda lakukan sebelum memulai pemanasan.]

FAQ (Pertanyaan Umum)
• Apakah siswa penderita asma selalu dilarang mengikuti PJOK?
Tidak selalu, tergantung anjuran dokter yang menangani siswa tersebut. Banyak siswa tetap dapat mengikuti aktivitas intensitas ringan hingga sedang secara aman dengan pemanasan cukup dan pengawasan baik.
• Siapa yang menentukan siswa boleh kembali latihan penuh setelah cedera?
Keputusan pemulihan penuh harus mengikuti rekomendasi orang tua atau tenaga medis, bukan perkiraan subjektif di lapangan.`,
  },
  // ============================================================
  // KATEGORI PICKLEBALL (7 DRAF ARTIKEL TRAFIK TINGGI)
  // ============================================================
  {
    id: 'draft-pickleball-panduan-pemula',
    title: 'Panduan Lengkap Pickleball untuk Pemula: Aturan Resmi, Cara Hitung Skor, dan Istilah Penting',
    category: 'Pickleball',
    summary:
      'Mengenal olahraga pickleball dari nol: aturan dua pantulan, area kitchen, cara membaca skor tiga angka pada nomor ganda, serta kesalahan pemula yang paling sering terjadi.',
    accentHex: '#10b981',
    secondaryHex: '#f59e0b',
    thumbShortTitle: 'Pickleball Pemula',
    thumbSubtitle: 'Aturan, Skor & Area Kitchen',
    personalNotePrompt:
      'Ceritakan kesan pertama Anda atau siswa saat mencoba reli pickleball pertama kali di sekolah atau komunitas.',
    body: `Pickleball menjadi salah satu olahraga raket dengan pertumbuhan tercepat di dunia, termasuk di Indonesia. Perpaduan elemen bulu tangkis, tenis, dan tenis meja membuat olahraga ini ramah bagi pemula, pelajar, hingga orang dewasa dari berbagai tingkat kebugaran. Kunci utama agar cepat menikmati permainan adalah memahami aturan dasar, sistem skor, dan istilah khasnya sejak sesi pertama.

1. Mengapa Pickleball Sangat Mudah Dikuasai Pemula?
Berbeda dengan tenis yang membutuhkan ayunan berat dan lapangan sangat luas, pickleball dimainkan dengan paddle ringan berukuran ringkas dan bola plastik berlubang yang melaju lebih terkendali. Lapangannya pun berukuran sama dengan lapangan bulu tangkis ganda sehingga sangat efisien diterapkan di halaman sekolah, aula, maupun lapangan serbaguna lingkungan.

2. Lima Aturan Wajib yang Harus Diketahui Sebelum Bermain
a) Servis Diagonal dari Bawah (Underhand Serve)
Servis dilakukan dari belakang garis dasar (baseline) dengan gerakan mengayun dari bawah ke atas. Titik kontak bola harus berada di bawah pusar/pinggang dan kepala paddle tidak boleh lebih tinggi dari pergelangan tangan saat memukul. Bola harus diarahkan menyilang (diagonal) ke kotak servis lawan dan melewati garis area non-voli (kitchen).

b) Aturan Dua Pantulan (Two-Bounce Rule)
Ini adalah aturan paling khas dalam pickleball. Setelah servis dipukul, bola wajib memantul satu kali di area penerima. Setelah penerima mengembalikan bola, bola juga wajib memantul satu kali di area tim penyaji servis. Barulah pada pukulan keempat dan seterusnya pemain diperbolehkan memukul bola di udara (volley). Aturan ini mencegah keunggulan servis yang terlalu agresif.

c) Area Non-Voli atau "Kitchen"
Zona selebar 2,13 meter (7 kaki) di kedua sisi net disebut Non-Volley Zone (NVZ) atau populer dengan sebutan "kitchen". Pemain dilarang memukul bola secara volley (sebelum bola memantul) apabila salah satu kaki menyentuh area atau garis kitchen. Momentum langkah setelah melakukan volley pun tidak boleh membuat kaki masuk ke dalam kitchen.

d) Pengecualian di Area Kitchen
Pemain tetap boleh masuk ke area kitchen apabila bola sudah memantul terlebih dahulu di zona tersebut. Setelah memukul bola yang memantul, segera mundur atau bersiap di luar garis kitchen untuk menghadapi serangan berikutnya.

e) Bola Menyentuh Garis
Dalam permainan pickleball, bola yang menyentuh garis batas samping maupun garis belakang dinyatakan masuk (IN). Pengecualian berlaku khusus saat servis: jika bola servis mendarat di garis kitchen, maka dinyatakan pelanggaran (fault).

3. Cara Membaca Sistem Skor Pickleball
Pada permainan standar, pemenang adalah pihak yang pertama mencapai 11 poin dengan keunggulan minimal 2 poin (misalnya 11-9 atau 12-10). Pada beberapa turnamen, pertandingan bisa memakai sistem 15 atau 21 poin. Hanya pihak yang sedang memegang servis yang berhak menambah angka.

Untuk permainan ganda, skor selalu disebutkan dalam tiga angka sebelum servis dilakukan:
• Angka pertama: skor tim penyaji servis.
• Angka kedua: skor tim penerima servis.
• Angka ketiga: nomor urutan pemain yang sedang servis (Server 1 atau Server 2).

Contoh praktis: jika wasit atau penyaji menyebut "4-2-1", artinya tim penyaji unggul 4-2 dan saat ini sedang dilayani oleh Server 1. Jika reli hilang, giliran servis berpindah ke rekan setimnya ("4-2-2"). Apabila Server 2 juga kehilangan reli, maka terjadi side-out dan giliran servis berpindah ke lawan. Khusus di awal pertandingan, tim pertama selalu memulai dengan skor "0-0-2" agar tidak mendapat keuntungan dua kesempatan servis di pembuka laga.

4. Istilah Penting Pickleball yang Sering Dipakai
• Dink: pukulan halus rendah dari dekat garis kitchen agar bola jatuh tepat di area kitchen lawan.
• Volley: memukul bola di udara sebelum memantul.
• Rally: rangkaian pukulan bolak-balik sampai satu pihak melakukan kesalahan.
• Third Shot Drop: pukulan ketiga yang lembut dan melambung rendah dari belakang agar bola mendarat di kitchen lawan, membuka peluang tim penyaji maju ke net.
• Side-out: perpindahan hak servis dari satu tim ke tim lawan.
• Erne / ATP (Around The Post): pukulan lanjutan tingkat mahir untuk mengejutkan lawan di sisi luar garis net.

5. Kesalahan Pemula yang Paling Sering Terjadi
• Langsung maju dan memukul volley pada bola pengembalian pertama (melanggar aturan dua pantulan).
• Berdiri terlalu dekat ke net lalu tidak sengaja menginjak garis kitchen saat mengayun volley.
• Mengayun terlalu keras seperti bermain tenis sehingga bola sering keluar garis belakang.
• Lupa menyebutkan ketiga angka skor sebelum melakukan servis ganda.

6. Tips Latihan 15 Menit Pertama untuk Pemula
Mulailah dengan reli pendek dua pemain tepat di belakang garis kitchen menggunakan pukulan dink lembut selama 5 menit. Lanjutkan dengan latihan servis diagonal dan pengembalian ke arah belakang selama 5 menit. Akhiri dengan simulasi permainan singkat sampai skor 7 poin agar aturan dua pantulan dan rotasi skor langsung melekat secara alami.

[Catatan Praktik Guru: Tambahkan 1–2 kalimat pengalaman Anda saat pertama kali memperkenalkan pickleball kepada siswa atau teman komunitas, termasuk bagian aturan mana yang paling cepat dipahami.]

FAQ (Pertanyaan Umum)
• Apakah bola yang menyentuh net saat servis lalu masuk ke kotak lawan harus diulang?
Menurut aturan resmi terbaru, bola servis yang menyentuh net tetapi tetap mendarat masuk ke area servis lawan (tidak menyentuh garis kitchen) dianggap sah dan permainan langsung dilanjutkan.
• Berapa lama biasanya satu set pertandingan pickleball?
Satu set hingga 11 poin rata-rata berlangsung sekitar 10 hingga 20 menit, sehingga sangat cocok untuk jam pelajaran olahraga maupun pertandingan komunitas.`,
  },
  {
    id: 'draft-pickleball-ukuran-lapangan',
    title: 'Ukuran Lapangan Pickleball Standar Resmi & Cara Membuat Garis Modifikasi di Sekolah',
    category: 'Pickleball',
    summary:
      'Detail dimensi lapangan pickleball dalam meter dan kaki, tinggi net resmi, serta trik cepat mengubah lapangan bulu tangkis sekolah menjadi arena pickleball hemat biaya.',
    accentHex: '#0ea5e9',
    secondaryHex: '#10b981',
    thumbShortTitle: 'Lapangan Pickleball',
    thumbSubtitle: 'Ukuran Resmi & Modifikasi Sekolah',
    personalNotePrompt:
      'Bagikan bahan lakban, kapur, atau cat yang paling awet menurut pengalaman Anda saat menandai garis lapangan di sekolah.',
    body: `Banyak sekolah, kantor, dan komunitas tertarik memperkenalkan pickleball tetapi ragu karena mengira harus membangun lapangan khusus baru dari nol. Faktanya, ukuran lapangan pickleball sangat ringkas dan hampir identik dengan lapangan bulu tangkis ganda yang sudah umum dimiliki sekolah di Indonesia.

1. Dimensi Resmi Lapangan Pickleball (Standar Internasional)
Baik nomor tunggal maupun nomor ganda menggunakan ukuran lapangan luar yang sama persis:
• Panjang total lapangan: 13,41 meter (44 kaki).
• Lebar total lapangan: 6,10 meter (20 kaki).
• Area Non-Volley Zone (Kitchen): masing-masing berjarak 2,13 meter (7 kaki) dari net ke arah belakang di kedua sisi.
• Area kotak servis (kiri dan kanan): panjang 4,57 meter (15 kaki) dari garis belakang ke garis kitchen, dengan lebar 3,05 meter (10 kaki).
• Lebar garis batas: idealnya 5 cm (2 inci) dengan warna yang kontras terhadap permukaan lantai.

2. Tinggi Net Resmi Pickleball
• Tinggi net di bagian pinggir (tiang samping): 91,4 cm (36 inci).
• Tinggi net di bagian tengah: 86,4 cm (34 inci).
• Panjang net minimal: sekitar 6,6 meter hingga 6,7 meter agar melewati garis samping lapangan sekitar 30 cm di tiap sisi.

3. Ruang Aman di Sekitar Lapangan (Run-off Area)
Agar pemain dapat mengejar bola menyamping atau mundur dengan aman tanpa menabrak tembok maupun tiang lain, sediakan ruang bebas minimal:
• Rekomendasi standar permainan komunitas: total luas lahan 9,14 m × 18,29 m (30 × 60 kaki) per lapangan.
• Alternatif terbatas di halaman sekolah: minimal menyisakan jarak aman 1,5 meter di sisi samping dan 2 meter di belakang garis baseline.

4. Perbandingan Cepat dengan Lapangan Bulu Tangkis Ganda
• Lebar lapangan bulu tangkis ganda: 6,10 meter — sama persis dengan pickleball!
• Panjang lapangan bulu tangkis ganda: 13,40 meter — hanya berbeda 1 sentimeter dari pickleball (13,41 meter).
• Garis servis pendek bulu tangkis: berjarak 1,98 meter dari net, sangat dekat dengan garis kitchen pickleball (2,13 meter).

Kesamaan ini merupakan kabar terbaik bagi guru PJOK dan pengelola fasilitas olahraga sekolah. Anda tidak perlu menunggu pembangunan lapangan baru untuk memulai pembelajaran pickleball.

5. Cara Mengubah Lapangan Bulu Tangkis Menjadi Pickleball dalam 15 Menit
Alat yang dibutuhkan:
• Meteran gulung panjang minimal 15 meter.
• Lakban kain (duct tape) atau lakban lantai vinyl warna kontras (misalnya kuning atau hijau neon) lebar 5 cm.
• Net pickleball portabel, atau net bulu tangkis yang diturunkan ketinggiannya.

Langkah pengerjaan:
1) Manfaatkan garis luar lapangan bulu tangkis ganda sebagai garis samping dan baseline pickleball.
2) Ukur 2,13 meter (213 cm) lurus dari proyeksi tengah net ke arah area servis kiri dan kanan, lalu pasang lakban lantai sebagai garis kitchen.
3) Tempelkan garis tengah pemisah kotak servis dari garis kitchen menuju garis belakang tepat di titik 3,05 meter dari garis samping.
4) Turunkan net hingga bagian pinggir berada di kisaran 91,4 cm dan bagian tengah di sekitar 86,4 cm. Jika memakai net bulu tangkis permanen, Anda dapat menambahkan tali pengikat ringan atau memakai net portabel yang lebih stabil.

6. Tips Permukaan Lantai & Pemeliharaan Garis Sementara
• Untuk indoor (aula keramik atau vinyl): gunakan lakban kertas/painter tape berkualitas atau vinyl floor tape agar lem tidak merusak lapisan lantai saat dilepas.
• Untuk outdoor (lapangan semen atau aspal): gunakan cat lapangan tipis atau garis kapur basah untuk sesi praktik temporer.
• Pastikan tidak ada sambungan lakban yang terkelupas karena dapat membuat pemain tersandung atau mengubah pantulan bola secara tak terduga.

7. Checklist Cepat Sebelum Membuka Sesi di Lapangan Modifikasi
• Panjang total sisi luar sudah terukur mendekati 13,41 m dan lebar 6,10 m.
• Jarak garis kitchen dari tengah net tepat 2,13 m di kedua sisi dan diberi warna berbeda dari garis bulu tangkis bila berdekatan.
• Ketinggian net bagian tengah (86,4 cm) sedikit lebih rendah daripada tiang samping (91,4 cm).
• Tidak ada genangan air, debu licin, atau barang tas siswa di zona aman minimal 1,5 meter di luar garis samping.

[Catatan Praktik Guru: Ceritakan ukuran ruang terbuka atau aula yang tersedia di sekolah Anda dan berapa lapangan modifikasi yang dapat dibuat sekaligus.]

FAQ (Pertanyaan Umum)
• Apakah boleh menggunakan garis servis pendek bulu tangkis sebagai garis kitchen saat latihan?
Untuk pengenalan awal di kelas PJOK masih sangat bisa ditoleransi, meskipun untuk latihan serius atau pertandingan resmi sebaiknya ditandai tepat di jarak 2,13 meter agar refleks posisi pemain terbiasa dengan ukuran asli.
• Berapa biaya kira-kira membuat satu lapangan sementara di sekolah?
Dengan memanfaatkan lapangan bulu tangkis yang ada dan lakban lantai warna, biaya penandaan awal biasanya sangat terjangkau karena hanya membutuhkan dua hingga tiga gulung lakban khusus.`,
  },
  {
    id: 'draft-pickleball-6-teknik-dasar',
    title: '6 Teknik Dasar Pickleball yang Wajib Dikuasai: Servis, Return, Dink, Volley, Lob, dan Drop Shot',
    category: 'Pickleball',
    summary:
      'Uraian praktis cara melakukan enam pukulan fundamental pickleball lengkap dengan posisi tubuh, pegangan paddle, target arah, dan drills sederhana.',
    accentHex: '#22c55e',
    secondaryHex: '#0ea5e9',
    thumbShortTitle: 'Teknik Pickleball',
    thumbSubtitle: '6 Pukulan Fundamental & Drill',
    personalNotePrompt:
      'Tuliskan teknik dasar mana yang biasanya paling lama dikuasai pemula di kelas atau grup latihan Anda.',
    body: `Sekilas pickleball terlihat sederhana, tetapi kontrol pukulan yang konsisten jauh lebih menentukan kemenangan dibandingkan tenaga semata. Sebelum masuk ke variasi pukulan rumit, setiap pemain maupun siswa perlu membangun fondasi pegangan paddle (grip) yang netral dan enam teknik dasar berikut.

Pegangan Dasar (Continental / Handshake Grip)
Pegang gagang paddle seolah sedang berjabat tangan secara santai. Jangan menggenggam terlalu kencang: skala kekuatan genggaman ideal berada di angka 4 hingga 5 dari 10 agar pergelangan tangan tidak cepat lelah dan sentuhan bola lembut lebih akurat.

1. Servis Bawah (Underhand Serve)
Tujuan: memulai reli secara konsisten dan menekan penerima ke belakang garis baseline.
Langkah kunci:
• Berdiri miring menghadap kotak servis diagonal lawan, kaki depan menumpu ringan.
• Pukul bola dengan ayunan dari belakang ke depan dan sedikit ke atas (di bawah pinggang).
• Targetkan bola jatuh dalam di sepertiga belakang kotak servis lawan agar lawan sulit langsung maju ke garis kitchen.
Kesalahan umum: memukul terlalu keras tanpa kontrol arah sehingga bola melambung keluar baseline.

2. Pengembalian Servis (Return of Serve)
Tujuan: mengembalikan bola tinggi dan dalam agar Anda punya cukup waktu berlari menuju garis kitchen.
Langkah kunci:
• Terima bola dalam posisi siap (lutut ditekuk, paddle di depan dada).
• Arahkan bola melambung aman melewati net menuju area tengah-belakang lawan.
• Segera bergerak maju secara terkendali ke garis kitchen sambil menunggu pantulan ketiga lawan.

3. Dink (Pukulan Halus di Area Kitchen)
Tujuan: memaksa lawan memukul bola ke atas dan membuka celah serangan.
Langkah kunci:
• Posisikan kaki tepat di belakang garis kitchen dengan bahu sedikit membungkuk rileks.
• Gunakan gerakan dorong lembut dari bahu (bukan jentikan pergelangan tangan).
• Jaga kontak bola tetap di depan tubuh dan usahakan bola melewati net hanya beberapa puluh sentimeter lalu jatuh di dalam zona kitchen lawan.

4. Volley (Pukulan Udara / Punch Volley)
Tujuan: menjaga tekanan dari garis kitchen dan membalas serangan cepat lawan.
Langkah kunci:
• Pegang paddle siap setinggi dada ("ready position").
• Lakukan gerakan dorong pendek dan tegas ke depan tanpa mengayun panjang ke belakang.
• Selalu perhatikan posisi kedua kaki agar tidak menyentuh garis kitchen saat memukul maupun saat menyelesaikan gerakan.

5. Third Shot Drop (Pukulan Jatuh Lembut)
Tujuan: menetralkan posisi bertahan tim penyaji setelah menerima pengembalian dalam, sehingga bisa maju sejajar ke garis kitchen.
Langkah kunci:
• Pukul bola dengan permukaan paddle sedikit terbuka menghadap ke atas.
• Arahkan bola melengkung pelan sehingga puncak lintasannya berada di sisi Anda dan jatuh lembut tepat di area kitchen lawan.
• Sambil bola melayang, berjalan maju bersama pasangan secara kompak ke garis kitchen.

6. Lob (Pukulan Lambung Melewati Lawan)
Tujuan: mendorong lawan yang terlalu rapat ke net mundur kembali ke belakang baseline.
Langkah kunci:
• Gunakan lob saat lawan benar-benar menempel di garis kitchen dan pandangan fokus ke bawah.
• Ayun halus dari bawah ke atas mengincar ruang belakang sudut lapangan lawan.
• Hindari memukul lob tanggung karena akan sangat mudah disambar overhead smash oleh lawan.

Rangkaian Drill Latihan 20 Menit (Berpasangan)
• Menit 1–5: Reli dink lurus dan silang di dekat kitchen (target 15 pukulan beruntun tanpa bola keluar).
• Menit 6–10: Latihan volley berhadapan di tengah lapangan dengan kontrol lembut ke dada pasangan.
• Menit 11–15: Satu pemain di baseline melakukan third shot drop, pasangan di kitchen mengembalikan dengan dink.
• Menit 16–20: Servis dalam + return dalam untuk membiasakan ritme poin pertama.

Checklist Evaluasi Mandiri Pemula (Setelah 4 Pertemuan)
• Mampu memasukkan minimal 7 dari 10 servis bawah ke kotak diagonal lawan tanpa menyentuh garis kitchen.
• Terbiasa menahan diri tidak melakukan volley sebelum bola memantul dua kali pada awal reli.
• Mampu membedakan kapan harus melakukan pukulan keras (drive) ketika bola di atas net dan kapan harus mengembalikan lembut (dink/reset) saat bola rendah.
• Selalu kembali ke posisi siap dengan paddle di depan dada setiap selesai memukul.

[Catatan Praktik Guru: Bagikan 1 modifikasi drill berpasangan yang paling membantu siswa Anda cepat menangkap arah pukulan.]

FAQ (Pertanyaan Umum)
• Apakah boleh memukul dengan tangan kiri maupun kanan saat bermain?
Ya, aturan memperbolehkan pemain memindahkan paddle ke tangan lain atau memakai pukulan dua tangan (two-handed backhand) selama tidak memakai dua paddle sekaligus.
• Teknik mana yang sebaiknya diajarkan paling awal kepada siswa?
Mulailah dari dink dan reli pendek tanpa servis agar siswa terbiasa merasakan pantulan bola ringan dan koordinasi mata-tangan terlebih dahulu.`,
  },
  {
    id: 'draft-pickleball-pilih-paddle-bola',
    title: 'Cara Memilih Paddle dan Bola Pickleball Terbaik untuk Pemula, Sekolah, dan Komunitas',
    category: 'Pickleball',
    summary:
      'Panduan objektif memahami bahan permukaan paddle, ketebalan inti, berat ideal, serta perbedaan bola indoor dan outdoor agar tidak salah beli.',
    accentHex: '#f59e0b',
    secondaryHex: '#0ea5e9',
    thumbShortTitle: 'Pilih Paddle & Bola',
    thumbSubtitle: 'Panduan Peralatan Pickleball',
    personalNotePrompt:
      'Sebutkan kriteria peralatan yang paling Anda prioritaskan untuk kebutuhan latihan sekolah (misalnya keawetan dan harga ramah anggaran).',
    body: `Saat baru mulai bermain pickleball, banyak orang bingung melihat ratusan pilihan paddle dengan rentang harga sangat lebar. Padahal, pemula dan sekolah tidak wajib membeli raket turnamen mahal untuk mendapatkan kualitas latihan yang nyaman. Memahami spesifikasi inti akan membantu Anda berinvestasi secara tepat guna.

1. Tiga Bahan Permukaan Paddle yang Umum Ditemui
a) Fiberglass (Komposit)
Menghasilkan pantulan lebih hidup (pop/power) dengan harga relatif terjangkau. Sangat cocok untuk pemula yang ingin pukulan bertenaga tanpa harus mengayun keras.

b) Carbon Fiber / Graphite
Menawarkan kontrol arah lebih presisi, permukaan ringan, dan rasa pukulan konsisten. Banyak dipilih pemain menengah hingga mahir yang mengandalkan permainan dink dan third shot drop.

c) Kayu (Wood Paddle)
Merupakan opsi paling hemat dan tahan banting untuk pengenalan awal di sekolah dengan jumlah siswa banyak. Kekurangannya adalah bobot lebih berat dan kontrol bola kurang halus dibandingkan komposit atau karbon.

2. Memahami Ketebalan Inti (Core Thickness)
• Inti tipis (± 13 mm hingga 14 mm): terasa lebih bertenaga dan responsif (power-oriented), cocok untuk pemain yang senang reli cepat.
• Inti tebal (± 16 mm): menyerap getaran lebih baik, lebih stabil, dan memberikan kontrol bola lembut (control-oriented). Sangat direkomendasikan bagi pemula karena memperbesar titik nyaman pukulan (sweet spot).

3. Berat Ideal Paddle untuk Berbagai Kebutuhan
• Ringan (200–215 gram / 7,0–7,6 oz): lincah untuk volley di dekat net dan ramah bagi siswa SD/SMP serta pemain dengan keluhan pergelangan tangan.
• Sedang (215–235 gram / 7,6–8,3 oz): keseimbangan terbaik antara tenaga dan kendali; pilihan paling aman untuk mayoritas pemain dewasa dan pelajar SMA.
• Berat (di atas 235 gram): pukulan dasar kuat, tetapi dapat membuat lengan cepat lelah bila belum terbiasa.

4. Perbedaan Bola Indoor dan Bola Outdoor
Jangan sampai tertukar memilih jenis bola karena jumlah lubang dan kekerasannya sangat berpengaruh pada laju permainan:
• Bola Indoor: umumnya memiliki 26 lubang berukuran lebih besar, bahan sedikit lebih lunak, pantulan sedikit lebih lambat, dan lebih tenang saat dipukul di aula.
• Bola Outdoor: umumnya memiliki 40 lubang berukuran lebih kecil, plastik lebih keras dan tebal agar tidak mudah terbawa angin luar ruangan, serta melaju lebih cepat.

5. Checklist Memilih Paket Peralatan untuk Sekolah / Komunitas
• Prioritaskan paket isi 4 paddle + 4–6 bola + tas jinjing untuk efisiensi anggaran awal.
• Pilih gagang paddle yang memiliki lapisan peredam keringat (cushioned grip) berukuran standar (± 10,5–11 cm keliling).
• Untuk pemakaian lapangan semen/aspal sekolah, selalu beli bola cadangan karena permukaan kasar mempercepat keausan bola plastik.
• Hindari membeli paddle tanpa keterangan berat yang jelas, terutama untuk kelompok usia anak-anak.

6. Cara Merawat Paddle Agar Tahan Lama
• Jangan pernah menyimpan paddle di dalam bagasi mobil yang panas berjam-jam karena suhu tinggi dapat melemahkan lem inti.
• Bersihkan permukaan paddle secara ringan dengan kain lembap untuk mengangkat debu bola.
• Ganti overgrip ketika sudah terasa licin agar pegangan tetap nyaman dan aman dari risiko terlepas saat mengayun.

7. Panduan Cepat Menyesuaikan Pilihan dengan Profil Pemain
• Pelajar SD/SMP & Pemula Murni: pilih paddle ringan (200–215 gram) dengan inti 16 mm berbahan fiberglass atau komposit ekonomis agar ayunan terasa enteng dan sweet spot lebar.
• Guru PJOK / Pengelola Sekolah: utamakan daya tahan rangka (edge guard tebal), bobot seragam agar adil saat dipinjamkan, serta stok bola outdoor cadangan bila kegiatan dominan di halaman terbuka.
• Pemain Komunitas Rutin (2–3 kali seminggu): pertimbangkan permukaan raw carbon fiber dengan inti 16 mm untuk meningkatkan kontrol spin, dink, dan kestabilan blok saat menghadapi pukulan cepat lawan.
• Anggaran Terbatas untuk Kelompok Besar: paket paddle kayu untuk pengenalan minggu pertama tetap sangat sah, asalkan siswa diberi jeda peregangan pergelangan tangan agar lengan tidak cepat pegal.

[Catatan Praktik Guru: Tambahkan rekomendasi kisaran jumlah paddle ideal yang cukup untuk satu kelas jika Anda menerapkan sistem rotasi pos.]

FAQ (Pertanyaan Umum)
• Apakah bola outdoor boleh dipakai bermain di dalam aula (indoor)?
Boleh untuk latihan santai, tetapi laju bola akan terasa lebih cepat dan licin pada lantai halus dibandingkan bola khusus indoor.
• Berapa lama masa pakai satu bola pickleball?
Tergantung permukaan lantai dan intensitas pukulan. Di lapangan outdoor semen yang panas, bola bisa retak setelah beberapa minggu pemakaian rutin, sehingga wajar bila komunitas menyiapkan stok cadangan.`,
  },
  {
    id: 'draft-pickleball-modul-pjok',
    title: 'Rancangan Sesi Pembelajaran Pickleball di Kelas PJOK SMP/SMA (2 JP) Lengkap dengan Rubrik Penilaian',
    category: 'Pickleball',
    summary:
      'Struktur pembelajaran aktif 80–90 menit untuk kelas besar dengan alat terbatas, lengkap dengan rotasi pos, modifikasi aturan, dan rubrik asesmen autentik.',
    accentHex: '#6366f1',
    secondaryHex: '#10b981',
    thumbShortTitle: 'Modul Pickleball PJOK',
    thumbSubtitle: 'Sesi 2 JP & Rubrik Autentik',
    personalNotePrompt:
      'Sesuaikan pembagian jumlah pos dengan ukuran halaman dan jumlah paddle yang tersedia di sekolah Anda.',
    body: `Memasukkan cabang olahraga modern seperti pickleball ke dalam jam pelajaran PJOK merupakan cara jitu meningkatkan antusiasme bergerak siswa SMP maupun SMA. Tantangan utamanya biasanya terletak pada rasio siswa dan jumlah paddle yang terbatas. Dengan desain rotasi pos (station rotation), satu kelas berisi 32 siswa tetap dapat aktif bergerak secara adil dan terarah.

1. Identitas & Tujuan Sesi (Durasi 2 JP / 80–90 Menit)
• Sasaran: Peserta didik Fase D (SMP) atau Fase E–F (SMA).
• Fokus kompetensi: mempraktikkan kontrol pukulan dasar (dink, servis bawah, return), memahami aturan dua pantulan serta area kitchen, dan menunjukkan sportivitas dalam permainan ganda modifikasi.
• Perlengkapan minimal: 8–12 paddle (bisa ditambah paddle kayu buatan/alternatif), 10–15 bola pickleball, lakban lantai, cone penanda, dan peluit.

2. Alokasi Waktu Sesi Praktik
a) Pendahuluan & Pemanasan Dinamis (15 Menit)
• Salam, cek kehadiran, dan pengecekan kondisi kesiapan fisik siswa.
• Pemanasan dinamis 5 menit: joging keliling garis, ayunan bahu, langkah geser samping (shuffle), serta peregangan pergelangan tangan.
• Aktivitas pembuka "Pelihara Bola": setiap kelompok kecil bergiliran memantulkan bola ke atas di permukaan paddle sambil berjalan pelan untuk merasakan titik tengah raket.

b) Demonstrasi Singkat & Aturan Keselamatan (10 Menit)
Tunjukkan 3 aturan paling inti saja agar siswa tidak kewalahan teori:
1) Servis dilakukan dari bawah secara menyilang.
2) Aturan dua pantulan sebelum volley.
3) Dilarang menginjak garis kitchen saat memukul bola di udara.

c) Inti: Sistem Rotasi 4 Pos (40 Menit — 10 Menit per Pos)
Bagi 32 siswa menjadi 4 kelompok (masing-masing 8 siswa):
• Pos 1 (Pengenalan Dink Berpasangan): siswa berbaris berhadapan di dekat garis kitchen memukul lembut bolak-balik menggunakan 4 pasang paddle atau bergantian setiap 10 pukulan.
• Pos 2 (Target Servis Diagonal): siswa bergiliran mengarahkan servis bawah ke area kotak yang diberi target cone/lingkaran kapur.
• Pos 3 (Game Modifikasi 2 vs 2 Pendek): dua pasangan bermain reli hingga skor 5 poin, sementara 4 siswa lainnya menjadi pencatat skor, pengawas garis kitchen, dan bergiliran masuk saat satu set selesai.
• Pos 4 (Kebugaran & Footwork Non-Paddle): latihan langkah geser lateral, koordinasi lempar-tangkap bola plastik ringan, dan pemahaman singkat kartu aturan pickleball agar siswa tetap aktif walau alat terbatas.

d) Pendinginan & Refleksi Akhir (15 Menit)
• Peregangan statis ringan lengan, bahu, punggung, dan betis.
• Tanya jawab singkat: teknik mana yang paling membantu menjaga bola tetap masuk? Mengapa aturan dua pantulan membuat permainan lebih adil untuk pemula?

3. Contoh Rubrik Asesmen Autentik (Skala 1–4)
• Level 1 (Mulai Berkembang): Masih kesulitan memukul bola secara terkontrol melewati net dan belum mengingat aturan dasar kitchen/servis.
• Level 2 (Berkembang): Mampu melakukan servis bawah atau dink sesekali dengan arahan, serta menunjukkan sikap mau mencoba aktif.
• Level 3 (Cakap): Melakukan servis, dink, dan pengembalian dasar secara cukup konsisten, mematuhi aturan dua pantulan, serta sportif dalam permainan kelompok.
• Level 4 (Mahir): Mengombinasikan penempatan bola taktis dengan komunikasi efektif bersama pasangan dan bersedia membimbing teman yang masih pemula.

4. Modifikasi Jika Jumlah Net Terbatas
Jika hanya tersedia satu net di sekolah, bentangkan tali rafia berwarna terang dengan pita pengaman setinggi 86–90 cm melintasi halaman untuk area latihan dink dan servis, sementara net utama digunakan khusus pada pos permainan 2 vs 2.

5. Lembar Refleksi Singkat Siswa (Diisi Lisan atau di Buku Catatan)
• Sebutkan satu perbedaan utama antara servis pickleball dan servis bulu tangkis.
• Mengapa pemain dilarang menginjak garis kitchen ketika memukul bola di udara (volley)?
• Pada pertandingan ganda, apa arti skor "6-4-2"?
• Strategi komunikasi apa yang paling membantu Anda dan pasangan saat mengamankan bola tengah?

6. Antisipasi Kendala Lapangan Saat Hujan atau Angin Kencang
Apabila cuaca memburuk di halaman terbuka, alihkan sesi ke selasar atau ruang kelas. Anda dapat mengadakan latihan kontrol pantulan bola lembut ke dinding dari jarak 1,5 meter, kuis interaktif perhitungan skor ganda, serta analisis posisi berdiri melalui sketsa mini lapangan di papan tulis.

[Catatan Praktik Guru: Tuliskan bagaimana siswa di sekolah Anda merespons sistem rotasi pos dan penyesuaian waktu perpindahan antarpos yang paling efektif.]

FAQ (Pertanyaan Umum)
• Apakah siswa yang belum pernah memegang raket akan kesulitan mengikuti sesi ini?
Biasanya tidak, karena bola pickleball melaju lebih pelan daripada bulu tangkis atau tenis dan pegangannya ringan, sehingga sebagian besar siswa sudah mampu melakukan reli pendek pada pertemuan pertama.
• Apakah rubrik ini bisa digabungkan dengan penilaian pengetahuan?
Bisa. Tambahkan kuis singkat 3–5 soal mengenai ukuran area kitchen dan cara membaca skor tiga angka pada lembar refleksi akhir.`,
  },
  {
    id: 'draft-pickleball-strategi-ganda',
    title: 'Strategi Bermain Pickleball Ganda untuk Pemula: Posisi, Komunikasi, dan Kunci Memenangkan Reli',
    category: 'Pickleball',
    summary:
      'Taktik realistis bagi pasangan pemula agar berhenti kalah karena bola sendiri: konsep garis kitchen, mengarahkan ke tengah, dan pola komunikasi sederhana.',
    accentHex: '#14b8a6',
    secondaryHex: '#6366f1',
    thumbShortTitle: 'Strategi Ganda',
    thumbSubtitle: 'Posisi & Komunikasi Pickleball',
    personalNotePrompt:
      'Tambahkan contoh kode panggilan singkat favorit Anda saat bermain ganda bersama pasangan.',
    body: `Dalam pertandingan pickleball ganda, pasangan yang paling keras memukul belum tentu menjadi pemenang. Sebagian besar poin pada level pemula hingga menengah justru lahir dari kesalahan sendiri dan celah posisi yang terbuka lebar. Menguasai beberapa prinsip taktis sederhana dapat langsung meningkatkan konsistensi permainan tim Anda.

1. Prinsip Emas Pertama: Kejar Garis Kitchen Bersama-sama
Tim yang kedua pemainnya sudah mapan berdiri tepat di belakang garis kitchen memiliki kendali sudut pukulan paling besar. Dari posisi ini, lebih mudah menekan bola ke bawah, memotong serangan, dan memaksa lawan memukul tinggi.
• Hindari kondisi satu pemain sudah di depan net sementara pasangannya tertinggal jauh di baseline ("split positioning"). Kondisi ini menciptakan celah diagonal besar di tengah lapangan.
• Bagi tim penyaji servis: tahan posisi di belakang dulu hingga pukulan ketiga (drop atau drive rendah) berhasil melewati net dengan aman, baru bergerak maju bersama.

2. Serang ke Area Tengah Lawan (Hit Down the Middle)
Banyak pemain pemula terobsesi mengarahkan bola tipis ke garis samping sehingga sering keluar. Padahal, memukul ke tengah di antara kedua lawan memberikan tiga keuntungan besar:
• Margin aman paling lebar sehingga risiko bola keluar lapangan jauh berkurang.
• Menciptakan keraguan ("siapa yang harus mengambil bola ini?") di kubu lawan.
• Memperkecil sudut pengembalian balik yang berbahaya dari lawan.

3. Berkomunikasi dengan Kata Kunci Singkat
Sepakati panggilan satu kata yang jelas sebelum bertanding:
• "Saya!" atau "Mine!" — Anda mengambil bola di area tengah.
• "Kamu!" atau "Yours!" — memberi tanda pasangan untuk memukul.
• "Out!" — memperingatkan pasangan agar tidak memukul bola yang melaju keluar garis.
• "Switch!" — jika berputar posisi untuk mengejar bola lob lawan.

4. Pertahankan Posisi Paddle di Depan Dada
Kesalahan klasik pemula adalah menurunkan tangan ke samping paha setelah memukul bola. Biasakan segera menarik paddle kembali ke posisi siap di tengah dada sehingga Anda siap menghadapi pukulan cepat (speed-up) tanpa terlambat.

5. Main Sabar dengan Reli Rendah
Jangan terburu-buru ingin mematikan poin pada setiap pukulan. Jika bola berada di bawah ketinggian net, pilihan paling cerdas adalah memukul lembut kembali ke area kitchen lawan (reset/dink). Tunggu sampai lawan panik dan memberikan bola melambung di atas tinggi net barulah lakukan serangan terarah ke ruang kosong atau ke kaki lawan.

6. Mengamankan Bola Silang dengan Pergeseran Geser (Shifting)
Bayangkan Anda dan pasangan dihubungkan oleh tali sepanjang 2 hingga 2,5 meter. Saat bola bergerak ke sisi kiri lapangan, kedua pemain ikut bergeser sedikit ke kiri untuk menutup jalur lurus samping sambil tetap menjaga celah tengah. Jangan membiarkan satu pemain mengejar bola jauh ke sisi luar sementara rekannya diam di tempat.

7. Rencana Permainan Sederhana untuk 3 Pukulan Pertama
• Tim Penyaji Servis: Pukulan ke-1 (servis dalam ke belakang kotak lawan) → tunggu pantulan pengembalian lawan → Pukulan ke-3 (drop lembut ke kitchen atau drive rendah terkendali ke kaki lawan) → bergerak maju sejajar bila bola sudah netral.
• Tim Penerima Servis: Pukulan ke-2 (return tinggi dan dalam agar punya cukup waktu maju ke garis kitchen) → kuasai net terlebih dahulu → paksa lawan bermain bertahan dari garis belakang.

8. Evaluasi Singkat Setelah Setiap Set Latihan
Luangkan satu menit di pinggir lapangan bersama pasangan untuk mengecek dua pertanyaan sederhana: (1) poin paling banyak hilang karena bola menyangkut net atau keluar garis? dan (2) apakah tim kita sudah kompak maju ke garis kitchen? Kebiasaan evaluasi tenang jauh lebih efektif menaikkan kualitas bermain daripada sekadar mengeluhkan keberuntungan lawan.

[Catatan Praktik Guru: Ceritakan satu kesalahan posisi ganda yang paling sering Anda lihat pada laga persahabatan atau praktik kelas.]

FAQ (Pertanyaan Umum)
• Siapa yang sebaiknya mengambil bola di tengah lapangan ganda?
Sebagai panduan praktis, pemain yang memiliki sisi forehand menghadap tengah biasanya mendapat prioritas utama karena kontrol pukulan forehand cenderung lebih kuat dan stabil.
• Mengapa memukul keras ke pemain yang sudah di net sering berbalik merugikan?
Karena jika bola melaju keluar sedikit saja atau mudah diblok di atas garis kitchen, lawan dapat langsung mengarahkan volley cepat ke kaki tim Anda.`,
  },
  {
    id: 'draft-pickleball-vs-tenis-padel-bultang',
    title: 'Perbedaan Pickleball, Tenis, Padel, dan Bulu Tangkis: Mana yang Paling Cocok untuk Pemula & Sekolah?',
    category: 'Pickleball',
    summary:
      'Perbandingan objektif empat olahraga raket populer dari sisi ukuran lapangan, biaya peralatan, tingkat kesulitan awal, dan efisiensi ruang untuk sekolah maupun komunitas.',
    accentHex: '#ec4899',
    secondaryHex: '#0ea5e9',
    thumbShortTitle: 'Pickleball vs Lainnya',
    thumbSubtitle: 'Banding Tenis, Padel & Bultang',
    personalNotePrompt:
      'Bagikan pendapat pribadi Anda mengenai cabang olahraga raket mana yang paling diminati peserta didik di lingkungan Anda.',
    body: `Belakangan ini masyarakat Indonesia dihadapkan pada semakin banyak pilihan olahraga raket modern. Selain bulu tangkis dan tenis yang sudah akrab sejak lama, kini hadir padel dan pickleball yang sama-sama naik daun. Agar tidak bingung memilih untuk kebutuhan hobi, komunitas, maupun program sekolah, mari bandingkan keempatnya secara objektif.

1. Ukuran Lapangan & Kemudahan Fasilitas
• Bulu Tangkis (Ganda): 6,10 m × 13,40 m. Sangat populer dan hampir setiap sekolah atau balai warga memiliki lapangannya.
• Pickleball: 6,10 m × 13,41 m. Dapat langsung menumpang pada lapangan bulu tangkis dengan tambahan garis kitchen 2,13 m dan penyesuaian tinggi net.
• Padel: 10 m × 20 m, wajib dikelilingi dinding kaca dan jaring kawat khusus. Biaya pembangunan lapangan jauh lebih besar.
• Tenis (Ganda): 10,97 m × 23,77 m dengan ruang lari belakang luas, sehingga membutuhkan lahan paling besar.

2. Peralatan & Biaya Bermain Awal
• Pickleball: memakai paddle solid tanpa senar dan bola plastik berlubang yang tahan banyak benturan. Tidak ada biaya penyetelan/penggantian senar.
• Bulu Tangkis: raket terjangkau, tetapi kok (shuttlecock) bulu cukup cepat rusak dan perlu dibeli rutin untuk latihan intensif.
• Padel: memakai raket berlubang dan bola khusus bertekanan; biaya sewa lapangan komersial umumnya paling tinggi di antara keempatnya.
• Tenis: raket bersenar dan bola tenis membutuhkan perawatan serta pengeluaran sewa lapangan yang relatif tinggi di kota besar.

3. Tingkat Kesulitan Belajar di Hari Pertama
• Pickleball: kurva belajar sangat landai. Dalam 20–30 menit pertama, hampir semua pemula sudah mampu melakukan reli menyenangkan.
• Bulu Tangkis: mudah dimainkan santai di level dasar, tetapi menuntut kelincahan kaki dan tenaga pergelangan tangan tinggi untuk level kompetitif.
• Padel: cukup ramah bagi pemula yang sudah biasa bermain olahraga raket karena pantulan dinding memberi waktu reaksi tambahan.
• Tenis: membutuhkan waktu latihan teknik paling lama agar servis dan pukulan dasar bisa masuk konsisten.

4. Intensitas Fisik & Keamanan Sendi
• Pickleball memiliki cakupan langkah yang lebih ringkas sehingga cocok untuk lintas generasi (anak-anak, pelajar, hingga lansia).
• Bulu tangkis menuntut lompatan dan perubahan arah mendadak yang tinggi (kardio sangat intens).
• Tenis dan padel memberikan beban ayunan bahu dan lutut cukup tinggi jika dilakukan dalam sesi panjang tanpa pemanasan memadai.

5. Mana yang Paling Tepat untuk Sekolah dan Pemula?
• Jika sekolah ingin memanfaatkan aula/lapangan bulu tangkis yang sudah ada untuk variasi kurikulum modern dengan anggaran efisien, pickleball menjadi alternatif terbaik.
• Jika mencari olahraga prestasi nasional dengan jalur turnamen luas di Indonesia, bulu tangkis tetap menjadi pilihan utama.
• Jika mencari tantangan taktis beregu berbasis pantulan dinding bersama komunitas dewasa perkotaan, padel sangat menarik dicoba.
• Jika menginginkan olahraga lapangan besar penuh kekuatan dan daya tahan, tenis tidak tergantikan.

6. Ringkasan Cepat untuk Pengambil Keputusan Komunitas & Sekolah
• Efisiensi ruang per 1 lapangan tenis: area seluas satu lapangan tenis besar bahkan bisa menampung hingga 3–4 lapangan pickleball berdampingan (dengan jarak aman terkelola), sehingga jauh lebih banyak peserta bisa bermain serentak.
• Aksesibilitas lintas usia: karakter pantulan bola yang tidak secepat tenis membuat siswa pemula, guru, dan orang tua dapat bermain bersama dalam satu sesi persahabatan sekolah tanpa jarak kemampuan terlalu ekstrem.
• Nilai sosial & retensi peserta: durasi satu set yang ringkas (sekitar 10–15 menit) membuat antrean rotasi lapangan berjalan cepat dan suasana komunitas tetap hangat.

[Catatan Praktik Guru: Tambahkan alasan Anda memperkenalkan lebih dari satu cabang olahraga raket agar siswa mendapat pengalaman gerak yang beragam.]

FAQ (Pertanyaan Umum)
• Apakah atlet bulu tangkis atau tenis biasanya cepat jago bermain pickleball?
Ya, modal koordinasi mata-tangan dan pembacaan arah bola mereka sangat membantu. Penyesuaian utamanya adalah mengurangi ayunan terlalu keras dan menghormati area kitchen.
• Bisakah satu lapangan indoor dipakai bergantian untuk bulu tangkis dan pickleball?
Sangat bisa. Gunakan lakban lantai warna berbeda untuk menandai garis kitchen dan net portabel yang mudah dipasang serta dilepas.`,
  },
  // ============================================================
  // KATEGORI MATERI OLAHRAGA & PJOK EVERGREEN (8 DRAF)
  // ============================================================
  {
    id: 'draft-materi-kebugaran-soal',
    title: 'Materi Kebugaran Jasmani PJOK Lengkap (SD–SMA) Disertai 10 Contoh Soal & Pembahasan',
    category: 'Materi Olahraga',
    summary:
      'Ringkasan padat 10 komponen kebugaran jasmani, prinsip latihan FITT, serta sepuluh contoh soal pilihan ganda lengkap dengan kunci jawaban dan alasan.',
    accentHex: '#38bdf8',
    secondaryHex: '#6366f1',
    thumbShortTitle: 'Materi Kebugaran',
    thumbSubtitle: '10 Komponen + Soal & Bahasan',
    personalNotePrompt:
      'Tambahkan tips singkat cara Anda membantu siswa menghafal perbedaan komponen kebugaran kesehatan dan keterampilan.',
    body: `Kebugaran jasmani merupakan salah satu materi inti PJOK yang paling sering muncul pada ulangan harian, asesmen sumatif semester, hingga ujian akhir jenjang SD, SMP, dan SMA. Agar mudah dipelajari baik oleh guru maupun peserta didik, materi ini membagi komponen kebugaran ke dalam dua kelompok besar beserta sepuluh contoh soal latihan.

1. Kebugaran yang Berkaitan dengan Kesehatan (Health-Related Fitness)
a) Daya tahan jantung-paru (cardiorespiratory endurance): kemampuan tubuh menyalurkan oksigen saat beraktivitas lama, dilatih dengan lari santai, bersepeda, atau berenang.
b) Kekuatan otot (strength): kemampuan otot menahan beban maksimal, dilatih dengan push-up, squat, atau angkat beban terukur.
c) Daya tahan otot (muscular endurance): kemampuan otot bekerja berulang tanpa cepat lelah, misalnya sit-up atau plank dalam durasi tertentu.
d) Kelenturan (flexibility): luas gerak sendi yang optimal, dilatih lewat peregangan statis maupun dinamis.
e) Komposisi tubuh (body composition): perbandingan proporsi massa otot dan lemak tubuh yang sehat.

2. Kebugaran yang Berkaitan dengan Keterampilan (Skill-Related Fitness)
• Kecepatan (speed): berpindah tempat dalam waktu sesingkat mungkin (sprint 30–60 meter).
• Kelincahan (agility): mengubah arah gerak tubuh secara cepat tanpa kehilangan keseimbangan (shuttle run / lari zig-zag).
• Keseimbangan (balance): mempertahankan posisi tubuh saat diam maupun bergerak.
• Koordinasi (coordination): menyelaraskan kerja mata, tangan, kaki, dan otak secara bersamaan.
• Daya ledak (power): gabungan kekuatan dan kecepatan dalam satu hentakan (lompat jauh tanpa awalan).
• Ketepatan (accuracy): kemampuan mengarahkan gerak ke sasaran tertentu.

3. Prinsip Latihan FITT yang Mudah Diingat
• Frequency (Frekuensi): seberapa sering latihan dilakukan per minggu (umumnya 3–5 kali seminggu).
• Intensity (Intensitas): tingkat berat ringan latihan sesuai kemampuan individu.
• Time (Waktu): lama durasi setiap sesi latihan (misalnya 30–60 menit).
• Type (Tipe): jenis latihan yang dipilih sesuai tujuan (aerobik, kekuatan, kelenturan).

4. Sepuluh Contoh Soal Latihan & Pembahasan Singkat
1) Kemampuan seseorang mengubah arah lari secara cepat tanpa terjatuh disebut...
A. Kekuatan | B. Kelincahan | C. Kelenturan | D. Daya tahan
Jawaban: B (Kelincahan / agility). Pembahasan: shuttle run dan lari zig-zag adalah contoh tes kelincahan.

2) Bentuk latihan berikut yang paling tepat untuk melatih otot dada dan lengan bagian belakang adalah...
A. Sit-up | B. Back-up | C. Push-up | D. Lari jarak jauh
Jawaban: C (Push-up). Pembahasan: push-up melibatkan otot dada (pectoralis) dan triceps.

3) Tes lari bolak-balik jarak pendek (shuttle run) bertujuan mengukur...
A. Kelenturan punggung | B. Kelincahan | C. Ketepatan | D. Komposisi tubuh
Jawaban: B (Kelincahan).

4) Unsur "F" dalam prinsip latihan kebugaran FITT berarti...
A. Flexibility | B. Frequency | C. Force | D. Fitness
Jawaban: B (Frequency — jumlah sesi latihan per minggu).

5) Latihan plank selama 45 detik terutama melatih komponen...
A. Kecepatan | B. Daya tahan otot inti (core) | C. Ketepatan | D. Kelincahan
Jawaban: B.

6) Aktivitas joging santai selama 30 menit secara rutin sangat baik untuk meningkatkan...
A. Daya tahan jantung-paru | B. Daya ledak lompatan | C. Kekuatan genggaman | D. Keseimbangan statis
Jawaban: A.

7) Berikut ini yang termasuk komponen kebugaran terkait kesehatan adalah...
A. Kelincahan | B. Reaksi | C. Kelenturan | D. Daya ledak
Jawaban: C (Kelenturan).

8) Pemanasan sebelum melakukan latihan inti berguna untuk...
A. Menguras tenaga sebelum lomba | B. Meningkatkan suhu tubuh dan kesiapan otot agar terhindar dari cedera | C. Menggantikan waktu pendinginan | D. Menambah berat badan
Jawaban: B.

9) Perbedaan utama antara kekuatan dan daya tahan otot terletak pada...
A. Jenis pakaian yang dipakai | B. Beban maksimal sekali angkat vs kemampuan bekerja berulang | C. Lokasi lapangan | D. Jumlah wasit
Jawaban: B.

10) Setelah selesai berlari cepat, siswa dianjurkan melakukan pendinginan (cooling down) agar...
A. Denyut jantung turun secara bertahap dan otot kembali rileks | B. Tubuh langsung berkeringat lebih banyak | C. Otot menjadi kaku | D. Lapangan cepat bersih
Jawaban: A.

5. Tips Belajar & Menghadapi Ujian Teori PJOK
• Buat tabel dua kolom sederhana di buku catatan: kolom kiri "Kebugaran Kesehatan" (5 komponen) dan kolom kanan "Kebugaran Keterampilan" (6 komponen), lalu tempelkan satu contoh gerakan nyata pada tiap item.
• Latih soal studi kasus harian, misalnya: "Seorang siswa sering terengah-engah saat naik tangga lantai dua. Komponen apa yang perlu ditingkatkan dan latihan FITT apa yang cocok?"

[Catatan Praktik Guru: Anda dapat menambahkan 2 soal studi kasus kontekstual sesuai jenjang kelas yang sedang diajar saat ini.]

FAQ (Pertanyaan Umum)
• Apakah siswa wajib langsung menghafal seluruh definisi di luar kepala?
Lebih efektif bila siswa memahami langsung lewat praktik: minta mereka menyebutkan otot dan komponen apa yang bekerja tepat setelah mencoba gerakan push-up, zig-zag, atau plank.`,
  },
  {
    id: 'draft-materi-bola-voli',
    title: 'Materi Lengkap Bola Voli untuk PJOK & Ekstrakurikuler: Aturan, Teknik Dasar, dan Formasi Rotasi',
    category: 'Materi Olahraga',
    summary:
      'Panduan terstruktur mengenai ukuran lapangan voli, sistem rally point 25 angka, empat teknik dasar utama, serta pola rotasi pemain searah jarum jam.',
    accentHex: '#0ea5e9',
    secondaryHex: '#f59e0b',
    thumbShortTitle: 'Materi Bola Voli',
    thumbSubtitle: 'Aturan, Teknik & Rotasi Pemain',
    personalNotePrompt:
      'Tuliskan modifikasi bola atau tinggi net yang sering Anda gunakan agar siswa pemula tidak takut saat melakukan passing bawah.',
    body: `Bola voli adalah salah satu permainan bola besar net yang hampir selalu hadir dalam kurikulum PJOK dari tingkat SD (dengan modifikasi) hingga SMA. Selain melatih koordinasi gerak, permainan ini menanamkan kerja sama erat karena satu pemain dilarang menyentuh bola dua kali berturut-turut.

1. Ukuran Lapangan & Tinggi Net Standar
• Panjang lapangan: 18 meter.
• Lebar lapangan: 9 meter (terbagi dua petak 9 m × 9 m).
• Garis serang: berjarak 3 meter dari garis tengah net di masing-masing area.
• Tinggi net putra: 2,43 meter.
• Tinggi net putri: 2,24 meter.
(Catatan: untuk praktik SD/SMP pemula, tinggi net dapat diturunkan sekitar 20–30 cm dan memakai bola lunak agar reli berjalan lebih lama.)

2. Sistem Skor & Aturan Utama
• Permainan memakai sistem rally point hingga 25 poin per set (harus unggul minimal 2 poin bila terjadi deuce di angka 24-24).
• Pertandingan umumnya menggunakan format best of five sets (3 set kemenangan); jika imbang 2-2, set penentuan dimainkan sampai 15 poin.
• Setiap tim maksimal menyentuh bola 3 kali sebelum menyeberangkannya melewati net (blok tidak dihitung sebagai sentuhan pertama).
• Satu pemain tidak boleh menyentuh bola dua kali berturut-turut, kecuali tepat setelah melakukan bendungan (block).

3. Empat Teknik Dasar Bola Voli yang Wajib Dikuasai
a) Passing Bawah (Forearm Pass)
Digunakan untuk menerima servis dan menahan serangan keras. Kuncinya: buka kaki selebar bahu, tekuk lutut, rapatkan kedua lengan lurus di depan paha, dan arahkan perkenaan bola pada bagian lengan bawah dekat pergelangan tangan (bukan mengepal ke jari).

b) Passing Atas (Set / Overhead Pass)
Umumnya dipakai pengumpan (setter) untuk mengatur serangan. Bentuk jari seperti mangkuk terbuka di atas dahi, lalu dorong bola ke atas dengan perpaduan lutut dan pergelangan tangan yang luwes.

c) Servis Bawah & Servis Atas
Bagi pemula, servis bawah adalah pilihan paling aman untuk memastikan bola masuk melampaui net. Setelah konsisten, tingkatkan ke servis atas melayang (float serve) dari belakang garis akhir 9 meter.

d) Smash / Spike & Blocking
Smash membutuhkan koordinasi langkah awalan (approach), tolakan dua kaki, dan ayunan tangan di atas net. Sementara blocking dilakukan dengan melompat lurus sambil menjaga tangan rapat untuk menutup jalur pukulan lawan.

4. Posisi Pemain & Arah Rotasi (1 sampai 6)
Dalam satu tim terdapat 6 pemain aktif di lapangan:
• Posisi 1: kanan belakang (area servis).
• Posisi 2: kanan depan.
• Posisi 3: tengah depan.
• Posisi 4: kiri depan.
• Posisi 5: kiri belakang.
• Posisi 6: tengah belakang.

Aturan rotasi: setiap kali tim berhasil merebut kembali hak servis (side-out) dari lawan, seluruh pemain wajib bergeser satu posisi searah jarum jam (misalnya posisi 2 pindah ke posisi 1 untuk melakukan servis).

5. Kesalahan Umum Pemula Saat Latihan Voli
• Menekuk siku saat menerima passing bawah sehingga bola memantul ke belakang kepala.
• Berdiri terlalu tegak tanpa menekuk lutut sehingga lambat mengejar bola pendek.
• Memukul bola dengan telapak tangan terbuka keras saat servis bawah sehingga tangan terasa sakit dan arah tidak terkendali.

6. Drill Progresif 15 Menit untuk Menguasai Passing Bawah
• Menit 1–5 (Sendiri): pantulkan bola ke atas secara rendah dengan lengan bawah lurus sebanyak 10 kali berturut-turut, fokus pada kontrol ketinggian setinggi mata.
• Menit 6–10 (Berpasangan): satu siswa melempar bola lambung pelan, pasangan mengembalikan dengan passing bawah terarah ke dada pelempar (ganti peran tiap 10 lemparan).
• Menit 11–15 (Lingkaran Mini 4 Orang): bentuk lingkaran berjarak 2,5 meter, pertahankan bola tetap melayang dengan passing bawah atau atas tanpa menyentuh lantai.

7. Modifikasi Bola Voli untuk Kelas Inklusif
Untuk siswa SD atau kelas pemula yang masih ragu menghadapi bola standar, gunakan bola spons ringan atau bola plastik voli lunak. Tambahkan aturan "satu pantulan diperbolehkan" pada sesi awal agar siswa fokus pada posisi kaki dan kerja sama tiga sentuhan.

[Catatan Praktik Guru: Bagikan satu permainan modifikasi voli sederhana (misalnya bola boleh memantul sekali) yang berhasil membuat kelas lebih aktif.]

FAQ (Pertanyaan Umum)
• Mengapa pemain belakang tidak boleh melakukan smash tepat di depan garis 3 meter?
Aturan ini dibuat agar terjadi keseimbangan peran antara pemain depan (penyerang/pemblokir) dan pemain belakang (pertahanan/penerima servis).
• Berapa jumlah pemain dalam posisi libero?
Tim diperbolehkan memainkan satu pemain libero (seragam warna berbeda) khusus untuk memperkuat pertahanan belakang tanpa berhak melakukan servis, blok, atau serangan di atas tinggi net.`,
  },
  {
    id: 'draft-materi-bulu-tangkis',
    title: 'Panduan Lengkap Bulu Tangkis di Sekolah: Jenis Pegangan (Grip), Servis, Footwork & Skor 21 Poin',
    category: 'Materi Olahraga',
    summary:
      'Ringkasan materi bulu tangkis praktis untuk pelajar: cara memegang raket forehand dan backhand, perbedaan servis tunggal vs ganda, serta aturan skor terbaru.',
    accentHex: '#22c55e',
    secondaryHex: '#38bdf8',
    thumbShortTitle: 'Materi Bulu Tangkis',
    thumbSubtitle: 'Grip, Servis, Footwork & Skor',
    personalNotePrompt:
      'Tuliskan drills langkah kaki atau latihan pukulan berpasangan favorit Anda untuk siswa pemula.',
    body: `Bulu tangkis bukan hanya olahraga prestasi kebanggaan Indonesia, tetapi juga materi permainan net yang sangat digemari siswa di sekolah. Mengajarkan pegangan raket dan langkah kaki yang benar sejak awal membuat peserta didik jauh lebih mudah memukul kok dengan nyaman tanpa membuang tenaga berlebihan.

1. Ukuran Lapangan & Tinggi Net
• Panjang lapangan: 13,40 meter.
• Lebar lapangan ganda: 6,10 meter; lebar lapangan tunggal: 5,18 meter.
• Tinggi net di bagian tengah: 1,524 meter; tinggi pada tiang samping: 1,55 meter.

2. Sistem Perhitungan Skor 21 Poin
• Pertandingan menggunakan sistem best of three games (dua kemenangan gim).
• Setiap gim dimainkan hingga 21 poin dengan sistem rally point (setiap kesalahan langsung menghasilkan poin bagi lawan).
• Apabila skor imbang 20-20 (setting/deuce), pertandingan dilanjutkan hingga salah satu pihak unggul 2 poin. Batas maksimal poin adalah 30 (saat 29-29, peraih poin ke-30 langsung menang).
• Aturan kotak servis: jika skor penyaji genap (0, 2, 4, ...), servis dilakukan dari kotak kanan; jika skor ganjil (1, 3, 5, ...), servis dilakukan dari kotak kiri.

3. Tiga Jenis Pegangan Raket (Grip) Dasar
a) Forehand Grip
Pegang gagang raket seperti berjabat tangan sehingga sela ibu jari dan jari telunjuk membentuk huruf "V" di sisi samping atas gagang. Gunakan pegangan ini untuk sebagian besar pukulan lob, drop shot, dan smash sisi kanan (bagi pemain tangan kanan).

b) Backhand Grip
Putar sedikit gagang raket sehingga bantalan ibu jari menempel datar di bagian belakang bidang pegangan. Ibu jari berfungsi memberi dorongan cepat pada pukulan dekat net dan pertahanan backhand.

c) Frying Pan Grip
Digunakan hanya untuk situasi tertentu di depan net (misalnya menyambar kok tanggung lurus ke bawah), bukan untuk pukulan dasar jarak jauh karena membatasi rotasi pergelangan tangan.

4. Perbedaan Area Servis Tunggal vs Ganda
• Servis Tunggal: batas panjang sampai garis belakang paling luar, tetapi batas samping menggunakan garis dalam (lebih sempit).
• Servis Ganda: batas samping memakai garis luar (lebih lebar), tetapi batas belakang dibatasi garis servis belakang dalam (lebih pendek).

5. Teknik Langkah Kaki (Footwork) yang Efisien
Kebanyakan pemula hanya berdiri menunggu di belakang lalu kewalahan mengejar bola depan. Ajarkan pola sederhana ini:
• Selalu kembali ke titik tengah lapangan ("base position") setelah memukul.
• Gunakan langkah kecil (split step) tepat saat lawan bersiap memukul agar tubuh siap bergerak ke empat sudut lapangan.
• Dahulukan kaki yang memegang raket saat melangkah maju menjangkau kok di dekat net agar lutut aman dan tubuh cepat kembali mundur.

6. Latihan Dasar Aman di Halaman Sekolah
Jika halaman sekolah berangin, arahkan latihan pada kontrol reli pendek di dekat net dan gerak footwork bayangan (shadow badminton) menggunakan penanda cone di empat sudut lapangan.

7. Jenis Pukulan Dasar yang Sering Diujikan pada Praktik Sekolah
• Servis Pendek (Short Serve): umum dipakai pada nomor ganda, kok melintas tipis di atas net lalu jatuh tepat di belakang garis servis pendek lawan.
• Servis Tinggi (High / Long Serve): populer pada nomor tunggal untuk mendorong lawan mundur sejauh mungkin ke garis belakang.
• Lob / Clear: pukulan lambung tinggi ke area belakang lapangan untuk mengatur tempo dan memperoleh waktu kembali ke posisi tengah.
• Drop Shot: pukulan halus menukik ke depan net lawan setelah gerak awalan yang mirip smash.
• Netting & Smash: kombinasi pukulan halus di depan net untuk memancing bola tanggung, lalu diakhiri pukulan tajam menukik.

8. Kesalahan Pemula yang Mudah Diperbaiki
• Memegang gagang terlalu kaku ("palu" / panhandle) untuk semua pukulan.
• Berdiri sejajar menghadap net saat memukul lob forehand alih-alih menyampingkan bahu.
• Diam di belakang setelah memukul bola jauh dan lupa kembali ke titik tengah lapangan.

[Catatan Praktik Guru: Ceritakan tips sederhana Anda saat membantu siswa membedakan batas garis servis tunggal dan ganda.]

FAQ (Pertanyaan Umum)
• Bolehkah kepala raket menyentuh net saat berusaha mengembalikan kok?
Tidak. Raket, pakaian, maupun bagian tubuh pemain dilarang menyentuh net selama reli masih berlangsung.
• Bagaimana cara memilih kok yang tepat untuk latihan di luar ruangan?
Di area sedikit berangin, gunakan kok plastik (nylon) agar lebih awet dan tidak mudah berubah bentuk dibanding kok bulu.`,
  },
  {
    id: 'draft-materi-sepak-bola-futsal-mini',
    title: 'Materi Permainan Invasi Sepak Bola & Futsal Mini di Sekolah: Teknik Dasar, Posisi & Modifikasi Aturan',
    category: 'Materi Olahraga',
    summary:
      'Panduan menyusun materi sepak bola kecil (small-sided games) agar semua siswa aktif menyentuh bola, aman dari tabrakan, dan cepat memahami taktik dasar.',
    accentHex: '#10b981',
    secondaryHex: '#f59e0b',
    thumbShortTitle: 'Sepak Bola Mini',
    thumbSubtitle: 'Small-Sided Games untuk PJOK',
    personalNotePrompt:
      'Bagikan aturan fair-play atau sistem pergantian tim yang paling efektif Anda terapkan saat bermain bola di sekolah.',
    body: `Saat mengajar sepak bola di sekolah dengan lapangan ukuran terbatas, format 11 lawan 11 hampir tidak pernah efektif: mayoritas siswa hanya berlari mengikuti kerumunan dan jarang menyentuh bola. Solusi terbaik dalam pendekatan PJOK modern adalah small-sided games atau permainan futsal/sepak bola mini (4 vs 4 atau 5 vs 5).

1. Mengapa Format Permainan Mini Lebih Efektif?
• Jumlah sentuhan bola per siswa meningkat berkali-kali lipat dibanding laga lapangan besar.
• Siswa lebih cepat belajar membaca ruang kosong, membuka opsi umpan segitiga, dan berpindah dari menyerang ke bertahan.
• Lebih mudah diawasi guru dari sisi keamanan dan sportivitas.

2. Empat Teknik Dasar Utama
a) Mengumpan (Passing)
Gunakan kaki bagian dalam untuk umpan datar jarak pendek yang akurat. Posisikan kaki tumpu di samping bola menghadap sasaran, lalu ayunkan kaki tendang dengan pergelangan tangan/kaki terkunci stabil.

b) Menghentikan Bola (Controlling / Trapping)
Redam laju bola dengan sedikit menarik kaki penerima ke belakang saat kontak (prinsip cushion). Dalam futsal atau permukaan semen sekolah, menghentikan bola memakai telapak kaki (sole control) sangat efektif dan aman.

c) Menggiring Bola (Dribbling)
Sentuh bola secara lembut dan berulang dekat jangkauan kaki sambil membiasakan pandangan sesekali terangkat (scanning) untuk melihat posisi teman dan lawan.

d) Menembak ke Sasaran (Shooting)
Utamakan ketepatan sudut tembakan lebih dulu sebelum mengejar kekuatan penuh, terutama pada lapangan kecil di mana gawang mini tidak terlalu lebar.

3. Pembagian Peran Sederhana (Format 4 vs 4 / 5 vs 5)
• Kiper (bisa bergiliran tiap 5 menit di kelas PJOK agar semua merasakan peran berbeda).
• Anchor / Belakang: menjaga kedalaman pertahanan dan mengatur distribusi awal dari belakang.
• Flank / Sayap (kiri & kanan): memberi lebar serangan dan rajin turun menutup ruang saat kehilangan bola.
• Pivot / Depan: menjadi pemantul umpan dan pencari ruang tembak di dekat gawang.

4. Modifikasi Aturan Khusus Kelas PJOK (Aman & Inklusif)
• Aturan "no sliding tackle": tekel meluncur dilarang keras demi mencegah cedera gesek dan benturan pergelangan kaki.
• Aturan "minimal 3 umpan sebelum mencetak gol": memaksa kerja sama tim dan mencegah satu pemain mahir mendominasi seluruh permainan.
• Batas waktu 5–7 menit per pertandingan (atau 2 gol selesai): menjaga rotasi tim di pinggir lapangan tetap cepat sehingga tidak ada siswa menunggu terlalu lama.

5. Poin Keselamatan Wajib
• Pastikan siswa memakai sepatu olahraga bertali rapi (bukan sandal) dan melepas aksesoris logam/jam tangan.
• Hindari bermain saat permukaan semen/aspal sangat licin setelah hujan.
• Gunakan bola dengan pantulan rendah (bola futsal atau bola plastik berlapis busa lembut) agar pantulan di area kecil lebih terkendali.

6. Tiga Variasi Permainan Mini untuk Mengasah Taktik
• Rondo 4 vs 1: empat pemain berjaga di sisi kotak 6 m × 6 m untuk saling mengoper satu atau dua sentuhan, sementara satu pemain di tengah berusaha memotong umpan. Sangat ampuh melatih passing cepat dan pandangan luas.
• Dua Gawang Kecil (Four-Goal Game): tempatkan dua gawang kecil di tiap sisi agar siswa belajar berpindah arah serangan ke sisi kosong saat satu sisi dijaga ketat.
• Rotasi Tiga Tim "Winner Stays" Singkat: tim yang mencetak 2 gol lebih dulu atau unggul setelah 4 menit tetap bermain, sementara tim tunggu masuk secara bergiliran sambil melakukan pemanasan juggling atau passing berpasangan.

7. Rubrik Singkat Penilaian Keterampilan
Amati tiga indikator utama selama permainan mini: (a) ketepatan umpan datar kaki bagian dalam, (b) keberanian mencari ruang kosong tanpa bola (off-the-ball movement), dan (c) sikap fair play serta kesediaan mengakui pelanggaran ringan tanpa berdebat.

[Catatan Praktik Guru: Tambahkan satu variasi aturan poin tambahan yang paling disukai siswa Anda saat bermain mini soccer.]

FAQ (Pertanyaan Umum)
• Apa yang dilakukan jika dalam satu kelas terdapat siswi yang kurang percaya diri bermain sepak bola bersama siswa laki-laki?
Gunakan sistem kelompok terpisah sesekali atau terapkan aturan kolaborasi, misalnya gol yang tercipta dari umpan tim campuran mendapat nilai poin ganda untuk membangun inklusivitas.
• Berapa ukuran gawang ideal untuk permainan 4 vs 4 di halaman sekolah?
Cukup gunakan dua cone atau tiang portabel berjarak 2 sampai 3 meter.`,
  },
  {
    id: 'draft-materi-tes-kebugaran-tkji-bleep',
    title: 'Panduan Pengukuran Kebugaran Jasmani Siswa: Push-Up, Sit-Up, Lari 60m & Bleep Test yang Aman',
    category: 'Materi Olahraga',
    summary:
      'Cara menyiapkan, melaksanakan, dan mencatat hasil tes kebugaran jasmani pelajar secara objektif tanpa menimbulkan stres maupun risiko kelelahan berlebihan.',
    accentHex: '#6366f1',
    secondaryHex: '#0ea5e9',
    thumbShortTitle: 'Tes Kebugaran Siswa',
    thumbSubtitle: 'Prosedur Aman & Pencatatan',
    personalNotePrompt:
      'Ceritakan bagaimana Anda memotivasi siswa agar fokus memperbaiki skor pribadi dibanding membandingkan diri dengan teman.',
    body: `Pengukuran kebugaran jasmani bukan bertujuan mempermalukan siswa dengan skor rendah atau memberi label "tidak atletis". Fungsi utamanya adalah memberikan gambaran awal (baseline) agar guru dan siswa sama-sama tahu aspek mana yang sudah baik dan aspek mana yang perlu dilatih secara bertahap.

1. Persiapan Wajib Sebelum Hari Pengukuran
• Lakukan pemeriksaan kondisi kesehatan singkat: siswa yang sedang demam, baru sembuh dari sakit, sesak napas, atau cedera sendi wajib dijadwalkan ulang atau diberi tugas alternatif.
• Pastikan siswa sudah sarapan ringan 1,5–2 jam sebelumnya dan membawa air minum pribadi.
• Berikan pemanasan dinamis menyeluruh minimal 8–10 menit sebelum memulai pos uji.
• Jelaskan kriteria gerakan yang sah (misalnya teknik push-up/sit-up standar) dan beri kesempatan mencoba 2–3 kali repetisi sebelum waktu resmi berjalan.

2. Empat Jenis Tes Kebugaran Populer di Sekolah
a) Lari Cepat (Sprint 40m / 50m / 60m) — Mengukur Kecepatan
Lintasan harus lurus, rata, dan tidak licin. Gunakan stopwatch akurat atau pasangan pencatat yang dilatih aba-aba mulai dengan jelas (angkat tangan atau bendera, bukan hanya suara bila jarak jauh).

b) Push-Up (30 atau 60 detik) — Kekuatan & Daya Tahan Otot Lengan/Dada
Posisi tubuh membentuk garis lurus dari bahu hingga lutut/tumit. Hitung hanya pengulangan yang turun dengan kendali dan kembali lurus penuh. Untuk siswa pemula atau opsi modifikasi, push-up bertumpu pada lutut dapat dicatat dengan keterangan terpisah.

c) Sit-Up / Curl-Up (30 atau 60 detik) — Daya Tahan Otot Perut
Pastikan siswa tidak menarik paksa bagian belakang leher saat mengangkat badan. Letakkan tangan menyilang di dada atau di samping telinga tanpa saling mengunci jari kuat-kuat.

d) Bleep Test (Multi-Stage Fitness Test / Lari 20m Bertahap) — Daya Tahan Kardiorespirasi
Siswa berlari bolak-balik sejauh 20 meter mengikuti aba-aba bunyi "bleep" yang temponya meningkat tiap level. Siswa berhenti apabila dua kali berturut-turut gagal mencapai garis saat bunyi terdengar, atau jika merasa pusing/nyeri/sesak napas.

3. Strategi Pencatatan Rapi untuk Kelas Besar
• Terapkan penilaian berpasangan: siswa A melakukan tes, siswa B menjadi penghitung objektif dan pengingat teknik aman.
• Gunakan lembar tabel sederhana berisi kolom: Nama, Skor Awal Semester, Target Pribadi (+10%), Skor Akhir Semester, dan Catatan Kemajuan.
• Fokuskan rapor maupun umpan balik pada persentase peningkatan individu (growth mindset).

4. Tanda Wajib Menghentikan Tes Seketika
Segera hentikan siswa dari lintasan dan bantu pendinginan di area teduh apabila terlihat wajah sangat pucat, langkah goyah, mual, pusing berputar, atau napas terengah tidak wajar.

5. Contoh Pembagian Tugas & Alur 4 Pos agar Waktu Efektif
Jika satu rombel terdiri dari 32 siswa dan hanya ada 45 menit efektif di lapangan:
• Menit 1–10: pemanasan bersama dan peragaan teknik push-up/sit-up yang sah.
• Menit 11–38: pecah siswa menjadi 4 kelompok (8 anak per kelompok) berotasi antarpos tiap 6–7 menit: Pos A (push-up berpasangan), Pos B (sit-up berpasangan), Pos C (sprint 40m/50m bergiliran), Pos D (kelenturan duduk cium lutut / sit-and-reach).
• Menit 39–45: pendinginan, cek ulang kelengkapan kartu skor, dan simpan rekap digital di hari yang sama.
Untuk Bleep Test, jadwalkan pada pertemuan terpisah agar seluruh siswa memiliki kondisi energi optimal.

6. Cara Menyampaikan Hasil Tes Secara Mendidik
Hindari membacakan peringkat skor terendah di depan kelas. Gunakan umpan balik tertutup atau tertulis yang memberi satu pujian kekuatan serta satu saran latihan rumah ringan 10 menit sehari (misalnya jalan cepat, lompat tali, atau plank bertahap).

[Catatan Praktik Guru: Bagikan 1 tips penggunaan aplikasi stopwatch atau lembar spreadsheet untuk mempercepat rekap hasil tes satu kelas.]

FAQ (Pertanyaan Umum)
• Apakah seluruh item tes harus diselesaikan dalam satu pertemuan?
Tidak disarankan. Memecah tes menjadi dua pertemuan (misalnya kekuatan otot di hari pertama, daya tahan lari di hari kedua) membuat hasil lebih akurat dan aman bagi pelajar.
• Mengapa skor siswa perlu dibandingkan dengan catatan awalnya sendiri?
Karena laju pertumbuhan fisik remaja sangat beragam; membandingkan progres diri sendiri jauh lebih adil dan memotivasi jangka panjang.`,
  },
  {
    id: 'draft-materi-atletik-senam-lantai',
    title: 'Panduan Aman Senam Lantai & Atletik Dasar untuk Ujian Praktik PJOK (Mudah Dinilai)',
    category: 'Materi Olahraga',
    summary:
      'Langkah pengamanan matras, tahapan progresif belajar guling depan (roll depan), serta indikator penilaian praktis untuk nomor atletik dasar sekolah.',
    accentHex: '#f59e0b',
    secondaryHex: '#22c55e',
    thumbShortTitle: 'Senam & Atletik Dasar',
    thumbSubtitle: 'Tahapan Aman Ujian Praktik',
    personalNotePrompt:
      'Sebutkan persiapan posisi guru saat membantu (spotting) siswa yang pertama kali mencoba guling depan di matras.',
    body: `Senam lantai dan atletik dasar merupakan dua cabang olahraga fundamental dalam PJOK yang membutuhkan ketelitian prosedur keselamatan. Dengan tahapan belajar yang benar, rasa takut siswa melakukan guling depan (forward roll) maupun cedera engkel saat lompat jauh dapat ditekan seminimal mungkin.

1. Standar Keselamatan Senam Lantai (Guling Depan / Roll Depan)
• Pastikan matras memiliki ketebalan memadai, tidak bergeser saat diinjak, dan diletakkan jauh dari sudut meja, tembok, atau tiang.
• Pastikan siswa melepas kaca mata, jepit rambut tajam, bros, atau benda di dalam saku sebelum menyentuh matras.
• Jangan memaksa siswa menempelkan ubun-ubun kepala sebagai tumpuan utama! Tekankan bahwa dagu harus menempel rapat ke dada sehingga yang menyentuh matras adalah tengkuk dan punggung bagian atas.

2. Tahapan Progresif Belajar Guling Depan
a) Tahap 1 — Ayunan Punggung (Rocking)
Siswa duduk memeluk lutut, menggulingkan punggung membulat ke belakang lalu kembali duduk tanpa menghentak.

b) Tahap 2 — Guling di Bidang Miring (Incline)
Jika memungkinkan, tumpuk alas empuk agar jalur turun sedikit miring sehingga dorongan gravitasi membantu siswa merasakan putaran yang mulus.

c) Tahap 3 — Guling Penuh dengan Pengawasan (Spotting)
Berdirilah berlutut di samping matras. Gunakan satu tangan untuk membantu menjaga dagu tetap menempel ke dada dan tangan lain mendorong halus panggul ke depan saat putaran dimulai.

3. Alternatif Nomor Atletik Dasar yang Ramah Fasilitas Sekolah
• Lari Sprint 40–60 meter: fokus pada posisi start jongkok dasar ("Bersedia – Siap – Ya"), ayunan lengan lurus ke depan-belakang, dan tidak menoleh ke samping saat mendekati garis finis.
• Lompat Jauh Gaya Jongkok: bagi siswa yang belum nyaman dengan bak pasir sempit, latih dulu irama awalan 5–7 langkah dan tolakan satu kaki terkuat di atas batas garis aman.
• Lempar Turbo / Bola Berekor (Kid's Athletics): alternatif aman pengganti lempar lembing asli di halaman sekolah yang sangat aman bagi siswa SD dan SMP.

4. Indikator Penilaian Praktik yang Jelas
Daripada menilai hanya dari seberapa jauh atau seberapa cepat, gunakan bobot seimbang:
• 40% kebenaran urutan gerak dasar & postur aman.
• 30% konsistensi/usaha dan peningkatan dari pertemuan latihan.
• 20% pemahaman aturan keselamatan (termasuk cara menunggu giliran tertib).
• 10% sportivitas dan kesediaan saling membantu merapikan matras/alat.

5. Kesalahan Tersering pada Ujian Guling Depan & Cara Memperbaikinya
• Kepala miring ke salah satu sisi sehingga arah putaran keluar dari jalur matras: latih siswa memfokuskan pandangan tepat di antara kedua paha/lutut sebelum mendorong kaki.
• Tangan menumpu terlalu dekat dengan ujung jari kaki: minta siswa meletakkan kedua telapak tangan selebar bahu sekitar 30–40 cm di depan ujung kaki agar lengkungan punggung lebih leluasa.
• Lutut terbuka melebar saat bangkit berdiri: selipkan bola busa atau gulungan kertas ringan di antara lutut selama latihan awal agar kaki tetap rapat.

6. Persiapan Alat & Tata Letak Ruang Ujian
Susun matras secara berjajar memanjang sesuai arah gerak satu arah (antre dari belakang, keluar dari sisi samping jauh dari jalur tunggu). Pastikan guru berada pada posisi diagonal di depan samping agar tetap mampu memantau seluruh barisan sekaligus siap membantu siswa yang sedang tampil.

[Catatan Praktik Guru: Tuliskan cara Anda meyakinkan siswa yang masih ragu mencoba guling depan agar tidak merasa terpaksa.]

FAQ (Pertanyaan Umum)
• Apa yang harus dilakukan jika siswa mengeluhkan nyeri leher atau pernah mengalami cedera tulang belakang?
Siswa tersebut tidak boleh melakukan guling depan atau belakang; alihkan ke latihan keseimbangan statis, sikap lilin terkendali sesuai saran medis, atau tugas pengamat/juri teknik.
• Bagaimana mencegah siswa menabrak teman saat ujian lari atau lompat?
Pastikan selalu hanya satu jalur pelari per aba-aba dengan ruang berhenti aman minimal 5–8 meter setelah garis finis.`,
  },
  {
    id: 'draft-materi-ekskul-semester',
    title: 'Cara Menyusun Program Latihan Ekstrakurikuler Olahraga Sekolah yang Terstruktur Satu Semester',
    category: 'Materi Olahraga',
    summary:
      'Kerangka kerja praktis bagi pembina ekskul menyusun jadwal latihan 16–18 minggu, pembagian fase fisik-teknik-taktik, dan sistem absensi evaluasi yang rapi.',
    accentHex: '#0ea5e9',
    secondaryHex: '#6366f1',
    thumbShortTitle: 'Program Ekskul Olahraga',
    thumbSubtitle: 'Kerangka Latihan 1 Semester',
    personalNotePrompt:
      'Ceritakan tantangan tersering dalam menjaga konsistensi kehadiran anggota ekstrakurikuler sepanjang satu semester.',
    body: `Banyak kegiatan ekstrakurikuler olahraga di sekolah hanya berisi "langsung tanding" setiap minggu tanpa arah perkembangan yang jelas. Akibatnya, siswa baru sulit menyusul kemampuan senior dan prestasi tim jalan di tempat. Dengan merancang silabus sederhana satu semester (sekitar 16–18 pertemuan), kualitas pembinaan menjadi jauh lebih terukur dan mudah dilaporkan ke sekolah.

1. Struktur Tiga Fase dalam Satu Semester
a) Fase 1: Pondasi & Adaptasi (Minggu 1–5)
• Pengenalan aturan keselamatan, komitmen kehadiran, dan pemilihan pengurus inti (kapten, sekretaris absensi, penanggung jawab alat).
• Latihan kebugaran dasar ringan (daya tahan, mobilitas, penguatan tubuh inti).
• Penguasaan ulang teknik fundamental tanpa tekanan skor.

b) Fase 2: Pengembangan Teknik & Kerja Sama Tim (Minggu 6–12)
• Meningkatkan kompleksitas latihan menjadi situasi permainan kecil (2 vs 2 atau 3 vs 3).
• Mulai membagi pemahaman peran posisi sesuai cabang olahraga.
• Mengadakan evaluasi tengah semester menggunakan tes keterampilan sederhana.

c) Fase 3: Simulasi Pertandingan & Evaluasi (Minggu 13–17)
• Latihan transisi menyerang-bertahan, manajemen emosi saat tertinggal skor, dan strategi bola mati/servis.
• Laga persahabatan sehat antar-kelas atau sekolah sekitar.
• Pertemuan penutupan (refleksi capaian, penyerahan catatan progres, dan perawatan inventaris alat).

2. Template Struktur Satu Sesi Latihan (90 Menit)
• 10 menit: Pembukaan, doa, cek kesiapan, dan briefing target hari itu.
• 15 menit: Pemanasan dinamis + kelincahan ringan dengan bola/alat.
• 30 menit: Drill inti teknik (dalam kelompok kecil sesuai level agar pemula tidak minder).
• 25 menit: Permainan taktis / scrimmage terarah.
• 10 menit: Pendinginan, evaluasi singkat satu kalimat per hal baik & hal perbaikan, serta merapikan alat bersama.

3. Cara Menjaga Motivasi Anggota Lama & Baru Sekaligus
• Beri tugas mentor singkat kepada siswa kelas atas untuk membantu membetulkan teknik dasar adik kelas selama 10 menit pertama.
• Adakan tantangan mini bulanan (misalnya rekor passing beruntun terbanyak satu tim) untuk menciptakan suasana seru dan inklusif.
• Libatkan orang tua atau pihak sekolah lewat laporan kegiatan satu halaman di akhir semester.

4. Administrasi Minimal yang Wajib Ada
• Daftar hadir + catatan izin/cedera.
• Daftar inventaris alat (jumlah awal, kondisi, dan kebutuhan penggantian).
• Program tahunan/semester satu lembar yang mencantumkan jadwal libur ujian agar tidak berbenturan dengan jadwal akademik siswa.

5. Contoh Indikator Keberhasilan Program di Akhir Semester
Keberhasilan ekskul tidak hanya diukur dari piala kejuaraan. Gunakan indikator seimbang agar pembinaan tetap sehat:
• Tingkat kehadiran rata-rata anggota minimal 75–80% selama satu semester.
• Peningkatan skor dasar keterampilan individu (misalnya kontrol servis, passing, atau daya tahan lari) dibandingkan pengukuran minggu pertama.
• Zero incident cedera serius berkat kepatuhan terhadap pemanasan dan aturan keselamatan.
• Terbentuknya budaya saling menghargai antara anggota senior, junior, dan lawan saat laga persahabatan.

6. Tips Membangun Dukungan Sekolah & Orang Tua
Publikasikan dokumentasi singkat kegiatan (misalnya poster jadwal latihan dan rangkuman capaian semester tanpa membuka data pribadi siswa) di mading atau kanal resmi sekolah. Transparansi membuat sekolah lebih percaya saat pengajuan perawatan alat atau izin pertandingan persahabatan.

[Catatan Praktik Guru: Bagikan satu kebiasaan sederhana yang membuat anggota ekskul lebih disiplin mengembalikan bola dan alat setelah latihan.]

FAQ (Pertanyaan Umum)
• Berapa kali seminggu frekuensi ideal ekstrakurikuler olahraga di sekolah?
Untuk pembinaan umum dan kebugaran, 2 kali seminggu berdurasi 75–90 menit sudah sangat baik agar tidak mengganggu waktu belajar dan istirahat siswa.
• Bagaimana jika banyak anggota tidak hadir saat mendekati masa ujian sekolah?
Kurangi intensitas latihan fisik menjelang ujian atau alihkan menjadi sesi istirahat aktif ringan agar siswa tetap segar mengikuti penilaian akademik.`,
  },
  {
    id: 'draft-materi-cedera-pertolongan-pertama',
    title: 'Tips Mencegah Cedera Olahraga pada Pelajar & Prosedur Pertolongan Pertama yang Aman di Sekolah',
    category: 'Materi Olahraga',
    summary:
      'Langkah pencegahan berbasis bukti di lapangan olahraga serta panduan pertolongan pertama awal untuk lecet, kram, keseleo ringan, dan mimisan.',
    accentHex: '#ef4444',
    secondaryHex: '#f59e0b',
    thumbShortTitle: 'P3K Cedera Olahraga',
    thumbSubtitle: 'Pencegahan & Penanganan Awal',
    personalNotePrompt:
      'Tuliskan isi wajib kotak P3K lapangan yang menurut pengalaman Anda paling sering dibutuhkan saat kegiatan olahraga sekolah.',
    body: `Cedera ringan seperti lecet, kram otot, keseleo pergelangan kaki, atau mimisan merupakan kejadian yang cukup akrab dalam aktivitas fisik sekolah. Sebagian besar kasus sebenarnya bisa dicegah dengan kebiasaan disiplin sederhana, sementara sisanya perlu ditangani secara tenang dan tepat sebelum dirujuk ke UKS atau tenaga medis.

1. Empat Kebiasaan Utama Mencegah Cedera Pelajar
• Pemanasan dinamis yang relevan: lakukan gerak yang meniru cabang olahraga hari itu (sekitar 5–8 menit), bukan sekadar meregangkan kaki sambil duduk.
• Pengecekan area & sepatu: singkirkan kerikil, periksa genangan licin, dan pastikan tali sepatu siswa terikat kencang.
• Hidrasi terjadwal: sediakan jeda minum singkat setiap 15–20 menit terutama ketika suhu lapangan terik.
• Prinsip peningkatan bertahap: jangan langsung memaksa lari maksimal atau melompat tinggi pada pertemuan pertama setelah libur panjang.

2. Penanganan Awal Keseleo Ringan (Pendekatan Aman Terkini)
Untuk keseleo pergelangan kaki atau lutut ringan di lapangan (tanpa tanda patah tulang atau kelainan bentuk):
• Hentikan aktivitas segera dan lindungi area cedera dari tumpuan berat.
• Tinggikan anggota gerak yang bengkak di atas posisi jantung bila memungkinkan saat beristirahat.
• Gunakan kompres dingin yang dibungkus kain tipis selama 10–15 menit untuk membantu meredakan rasa nyeri (hindari menempelkan es langsung ke kulit).
• Lakukan balutan perban elastis secukupnya—jangan terlalu ketat hingga jari kaki terasa kebas atau membiru.
• Hindari memijat keras area yang baru terkilir dalam 48 jam pertama karena justru dapat memperparah pembengkakan jaringan lunak.

3. Penanganan Awal Kejadian Umum Lain di Lapangan
a) Luka Lecet / Tergores
Bersihkan tangan penolong terlebih dahulu. Bilas luka perlahan menggunakan air bersih mengalir atau cairan salin (NaCl 0,9%), keringkan lembut sekelilingnya, lalu tutup dengan perban/plester steril.

b) Kram Otot Mendadak
Hentikan gerakan, bantu peregangan pasif yang perlahan dan tenang pada otot yang menegang (misalnya mendorong pelan ujung telapak kaki saat betis kram), lalu berikan minum air putih setelah rasa nyeri mereda.

c) Mimisan Saat Aktivitas Panas
Dudukan siswa tegak dengan tubuh dan kepala sedikit menunduk ke depan (bukan mendongak ke belakang agar darah tidak tertelan). Tekan lembut bagian lunak hidung selama 10 menit sambil bernapas lewat mulut dan kompres dingin di pangkal hidung bila tersedia.

4. Tanda Bahaya Wajib Segera Merujuk ke Fasilitas Medis / UGD
Jangan menangani sendiri apabila terjadi:
• Benturan kepala keras disertai pusing hebat, muntah, linglung, atau pingsan.
• Kelainan bentuk tulang/sendi yang tampak bengkok atau tidak mampu menumpu sama sekali.
• Sesak napas berat, nyeri dada, atau perdarahan yang tidak kunjung berhenti setelah 15 menit penekanan.

5. Dokumentasi & Komunikasi Orang Tua
Setiap insiden sedang maupun ringan yang memerlukan penanganan UKS sebaiknya dicatat singkat (waktu kejadian, kronologi, tindakan awal) lalu diinformasikan secara jelas kepada wali kelas dan orang tua pada hari yang sama.

6. Daftar Isi Dasar Kotak P3K Lapangan Sekolah
Agar tidak panik saat dibutuhkan, periksa kelengkapan dasar ini setiap awal bulan (termasuk tanggal kedaluwarsa):
• Kasa steril, perban gulung, perban elastis ukuran sedang, dan plester hypoallergenic.
• Cairan pembersih luka (salin / NaCl 0,9%) dan antiseptik sesuai panduan UKS sekolah.
• Gunting tumpul medis, pinset bersih, serta sarung tangan sekali pakai (nitrile/latex).
• Kantong kompres dingin instan (cold pack) atau akses es terbungkus kain tipis.
• Nomor kontak darurat yang mudah dibaca: petugas UKS, wali kelas, kepala sekolah, puskesmas/RS terdekat, dan ambulans daerah.

7. Prinsip Utama Bagi Guru di Situasi Darurat
Tetap tenang, amankan area sekitar agar siswa lain tidak berkerumun menghalangi sirkulasi udara, dan utamakan keselamatan jangka panjang dibanding melanjutkan permainan. Jika ragu mengenai tingkat keparahan cedera, selalu pilih langkah paling aman: istirahatkan dan minta penilaian tenaga kesehatan.

[Catatan Praktik Guru: Bagikan 1 daftar barang wajib dalam tas P3K lapangan sekolah Anda.]

FAQ (Pertanyaan Umum)
• Apakah boleh mengoleskan balsam panas pada pergelangan kaki yang baru saja keseleo?
Sebaiknya tidak pada fase akut (hari pertama), karena rasa hangat dapat melebarkan pembuluh darah di sekitar jaringan cedera dan meningkatkan bengkak.
• Siapa yang berwenang memutuskan siswa boleh kembali bertanding pasca cedera berat?
Selalu ikuti evaluasi dokter atau tenaga kesehatan profesional beserta persetujuan orang tua/wali.`,
  },
];

export function buildDraftThumbnail(template: ArticleDraftTemplate): string {
  return buildSvgThumb(
    template.category.toUpperCase(),
    template.thumbShortTitle,
    template.thumbSubtitle,
    template.accentHex,
    template.secondaryHex
  );
}
