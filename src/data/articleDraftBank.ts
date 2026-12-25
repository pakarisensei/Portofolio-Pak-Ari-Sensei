import { buildSvgThumb } from '../utils/cmsLogic';

export interface ArticleDraftTemplate {
  id: string;
  title: string;
  category: 'Pendidikan PJOK' | 'Kurikulum Merdeka' | 'EduTech & AI' | 'Desain Edukasi';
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
