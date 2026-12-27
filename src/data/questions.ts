import type { QuestionItem } from '../types/quiz';

export const TOTAL_QUESTIONS = 30;
export const EXAM_DURATION_MINUTES = 30;

export const QUESTIONS: QuestionItem[] = [
  {
    id: 1,
    number: 1,
    domain: 'Penalaran Deduktif',
    subtopic: 'Kausalitas Berantai',
    lang: 'id',
    stimulus: {
      type: 'text',
      paragraphs: [
        'Kebiasaan bermain gim daring secara kompulsif dapat menyebabkan seseorang menunda kewajiban utama, dan hal ini perlahan berdampak pada munculnya kelelahan mental yang parah. Kondisi tersebut sering terjadi pada individu yang mengalami kecemasan sosial serta tekanan akademik berat. Bermain gim secara berlebihan kerap dijadikan cara cepat untuk melarikan diri dari kecemasan sosial dan tekanan akademik.',
      ],
    },
    stimulusNarration:
      'Kebiasaan bermain gim daring secara kompulsif dapat menyebabkan seseorang menunda kewajiban utama, dan hal ini perlahan berdampak pada munculnya kelelahan mental yang parah. Kondisi tersebut sering terjadi pada individu yang mengalami kecemasan sosial serta tekanan akademik berat. Bermain gim secara berlebihan kerap dijadikan cara cepat untuk melarikan diri dari kecemasan sosial dan tekanan akademik.',
    prompt: 'Manakah simpulan berikut yang BENAR berdasarkan informasi tersebut?',
    options: [
      {
        key: 'A',
        text: 'Jika seseorang tidak mengalami tekanan akademik berat, ia pasti tidak akan bermain gim daring secara kompulsif.',
      },
      {
        key: 'B',
        text: 'Kelelahan mental yang parah dapat muncul sebagai dampak dari kebiasaan bermain gim daring yang kompulsif.',
      },
      {
        key: 'C',
        text: 'Kecemasan sosial selalu disebabkan oleh kegagalan seseorang dalam menyelesaikan kewajiban utama.',
      },
      {
        key: 'D',
        text: 'Setiap orang yang menunda kewajiban utama pasti sedang melarikan diri dari tekanan akademik berat.',
      },
      {
        key: 'E',
        text: 'Bermain gim daring dalam durasi singkat sudah pasti memicu kelelahan mental yang parah.',
      },
    ],
    correctAnswer: 'B',
    explanation: {
      formal: [
        'Kalimat pertama memuat hubungan kausalitas langsung: bermain gim daring kompulsif → menunda kewajiban utama → perlahan berdampak pada kelelahan mental yang parah.',
        'Opsi (B) tepat karena merangkum rantai sebab-akibat yang dinyatakan secara eksplisit dalam bacaan dengan modalitas yang sesuai ("dapat muncul").',
        'Opsi (A) keliru karena bacaan tidak menyatakan tekanan akademik sebagai satu-satunya penyebab (ada kecemasan sosial dan kemungkinan faktor lain).',
        'Opsi (C) membalik arah sebab-akibat secara tidak sah; bacaan tidak menyebut menunda kewajiban menyebabkan kecemasan sosial.',
        'Opsi (D) dan (E) terlalu menggeneralisasi serta menambahkan klaim mutlak ("pasti", "durasi singkat") yang bertentangan dengan bacaan.',
      ],
      fastTrack: [
        'Kata kunci: "dapat menyebabkan", "perlahan berdampak".',
        'Eliminasi cepat semua opsi dengan kata mutlak seperti "pasti" atau "selalu" (A, C, D, E) karena premis bersifat kausal mungkin ("dapat").',
        'Tersisa (B) yang langsung menyambungkan awal rantai (gim kompulsif) ke ujung rantai (kelelahan mental parah).',
      ],
    },
    irt: { a: 1.15, b: -0.7, c: 0.2 },
    headerQuote: 'Scroll terus boleh, asal habis ini soal nomor 1 ikut dibantai!',
    footerQuote: 'Otak boleh panas, tapi hati tetap sejuk kayak AC ruang UTBK.',
  },
  {
    id: 2,
    number: 2,
    domain: 'Penalaran Deduktif',
    subtopic: 'Simpulan Mungkin Benar',
    lang: 'id',
    stimulus: {
      type: 'text',
      paragraphs: [
        'Nadia adalah atlet renang pelajar yang sangat berambisi lolos ke kejuaraan nasional, sehingga setiap sore tanpa terkecuali ia selalu berlatih teknik di kolam. Pada Selasa sore, Nadia mengalami demam ringan dan bersama ayahnya pergi ke klinik untuk berkonsultasi dengan dokter.',
      ],
    },
    stimulusNarration:
      'Nadia adalah atlet renang pelajar yang sangat berambisi lolos ke kejuaraan nasional, sehingga setiap sore tanpa terkecuali ia selalu berlatih teknik di kolam. Pada Selasa sore, Nadia mengalami demam ringan dan bersama ayahnya pergi ke klinik untuk berkonsultasi dengan dokter.',
    prompt: 'Manakah kesimpulan di bawah ini yang MUNGKIN BENAR?',
    options: [
      {
        key: 'A',
        text: 'Nadia memutuskan berhenti berlatih renang hanya pada Selasa sore tersebut.',
      },
      {
        key: 'B',
        text: 'Ayah Nadia membatalkan kunjungan ke klinik agar Nadia tetap dapat berlatih sore itu.',
      },
      {
        key: 'C',
        text: 'Nadia tetap menjalankan sesi latihan teknik pada Selasa sore setelah selesai berkonsultasi di klinik.',
      },
      {
        key: 'D',
        text: 'Nadia sudah menuntaskan latihan renang pada Selasa pagi sehingga tidak perlu berlatih sore lagi.',
      },
      {
        key: 'E',
        text: 'Nadia sebenarnya tidak ingin lolos ke kejuaraan nasional karena memilih pergi ke klinik.',
      },
    ],
    correctAnswer: 'C',
    explanation: {
      formal: [
        'Premis menegaskan fakta mutlak: setiap sore tanpa terkecuali Nadia selalu berlatih teknik di kolam.',
        'Pada Selasa sore ia pergi ke klinik bersama ayahnya, tetapi tidak disebutkan berapa lama kunjungan klinik tersebut atau bahwa latihan dibatalkan.',
        'Opsi (C) paling mungkin benar karena menjaga konsistensi premis mutlak "setiap sore tanpa terkecuali" sekaligus menghormati fakta kunjungan ke klinik.',
        'Opsi (A) dan (D) melanggar fakta "setiap sore tanpa terkecuali", opsi (B) bertentangan dengan kalimat "pergi ke klinik", sedangkan opsi (E) menyangkal ambisi Nadia yang jelas dinyatakan.',
      ],
      fastTrack: [
        'Tangkap frasa sakti: "setiap sore tanpa terkecuali".',
        'Cari opsi yang TIDAK membatalkan latihan sore dan TIDAK membatalkan pergi ke klinik.',
        'Hanya opsi (C) yang membuat dua kejadian itu sama-sama tetap terjadi.',
      ],
    },
    irt: { a: 1.25, b: -0.35, c: 0.2 },
    headerQuote: 'Konsistensi itu kunci—jangan cuma konsisten nunda belajar ya!',
    footerQuote: 'Kalau Nadia konsisten renang, kamu konsisten latihan soal.',
  },
  {
    id: 3,
    number: 3,
    domain: 'Penalaran Deduktif',
    subtopic: 'Kualitas Simpulan',
    lang: 'id',
    stimulus: {
      type: 'text',
      paragraphs: [
        'Seorang siswa yang memiliki manajemen waktu yang baik akan lebih teratur dalam belajar, berani mencoba soal sulit, serta rutin mengevaluasi kesalahannya. Tim olimpiade sains sebuah sekolah akan memenangkan medali apabila memiliki anggota yang teratur belajar, berani mencoba soal sulit, serta rutin mengevaluasi kesalahan.',
        'Bima adalah salah satu siswa di sekolah tersebut yang kurang memiliki manajemen waktu yang baik. Simpulan yang diajukan berdasarkan informasi tersebut adalah: "Tim olimpiade sains sekolah tempat Bima belajar tidak akan memenangkan medali."',
      ],
    },
    stimulusNarration:
      'Seorang siswa yang memiliki manajemen waktu yang baik akan lebih teratur dalam belajar, berani mencoba soal sulit, serta rutin mengevaluasi kesalahannya. Tim olimpiade sains sebuah sekolah akan memenangkan medali apabila memiliki anggota yang teratur belajar, berani mencoba soal sulit, serta rutin mengevaluasi kesalahan. Bima adalah salah satu siswa di sekolah tersebut yang kurang memiliki manajemen waktu yang baik. Simpulan yang diajukan adalah: Tim olimpiade sains sekolah tempat Bima belajar tidak akan memenangkan medali.',
    prompt: 'Manakah pernyataan yang paling tepat menggambarkan kualitas simpulan tersebut?',
    options: [
      {
        key: 'A',
        text: 'Simpulan tersebut pasti benar berdasarkan rantai premis yang tersedia.',
      },
      {
        key: 'B',
        text: 'Simpulan tersebut pasti salah karena Bima tetap akan menang secara otomatis.',
      },
      {
        key: 'C',
        text: 'Simpulan tidak relevan karena tidak membahas prestasi akademik sekolah.',
      },
      {
        key: 'D',
        text: 'Simpulan mungkin benar, tetapi tidak pasti karena tidak ada informasi mengenai anggota tim lainnya.',
      },
      {
        key: 'E',
        text: 'Simpulan bertentangan langsung dengan syarat manajemen waktu pada kalimat pertama.',
      },
    ],
    correctAnswer: 'D',
    explanation: {
      formal: [
        'Struktur logika: (1) Manajemen waktu baik (P) → teratur belajar, berani soal sulit, evaluasi (Q). (2) Q → tim memenangkan medali (R). Dengan silogisme diperoleh P → R.',
        'Fakta baru menyebut Bima kurang memiliki manajemen waktu baik (¬P). Dari P → R dan ¬P tidak sah menyimpulkan ¬R (kesesatan denying the antecedent).',
        'Selain itu, bacaan tidak menyebutkan apakah Bima satu-satunya anggota tim atau apakah anggota tim lain memenuhi syarat Q. Karena itu, simpulan "tidak akan menang" hanya mungkin benar, tetapi tidak dapat dipastikan.',
        'Opsi (A), (B), (C), dan (E) keliru karena terlalu mutlak atau salah mengidentifikasi hubungan antarpremis.',
      ],
      fastTrack: [
        'Pola jebakan klasik: P → R, terjadi ¬P, disimpulkan ¬R.',
        'Ingat: menolak sebab tidak otomatis menolak akibat, apalagi masih ada siswa lain di tim!',
        'Pilih opsi yang menyatakan simpulan belum pasti / mungkin benar: (D).',
      ],
    },
    irt: { a: 1.4, b: 0.35, c: 0.2 },
    headerQuote: 'Manajemen waktu itu penting, biar nggak belajar sistem kebut semalam!',
    footerQuote: 'Skor impian nggak datang dari begadang mendadak, tapi dari logika tajam.',
  },
  {
    id: 4,
    number: 4,
    domain: 'Penalaran Induktif',
    subtopic: 'Evaluasi Klaim Penelitian (Tabel)',
    lang: 'id',
    stimulus: {
      type: 'table-evaluation',
      intro:
        'Sebuah studi kesehatan terkini menyatakan bahwa jalan cepat selama 30 menit setiap pagi dapat menurunkan risiko hipertensi pada orang lanjut usia. Selain itu, studi tersebut menemukan bahwa kebiasaan tersebut membantu meningkatkan ketajaman fokus pekerja dewasa muda pada siang hari.',
      colTrueLabel: 'Memperlemah (B)',
      colFalseLabel: 'Tidak Memperlemah (S)',
      rows: [
        'Jalan cepat setiap pagi berisiko menimbulkan pegal lutut pada sebagian orang lanjut usia.',
        'Berjalan cepat 30 menit justru membuat pekerja dewasa muda cepat mengantuk dan kehilangan fokus pada siang hari.',
        'Seorang pegawai rutin berjalan cepat setiap pagi sejak muda, tetapi tetap mengalami hipertensi berat pada usia lanjut.',
        'Kecepatan jalan cepat pagi hari tetap perlu disesuaikan bagi penderita asma ringan.',
        'Seorang analis data mengaku lebih jernih menyusun laporan siang hari setelah rutin berjalan cepat pagi.',
      ],
    },
    stimulusNarration:
      'Sebuah studi kesehatan terkini menyatakan bahwa jalan cepat selama 30 menit setiap pagi dapat menurunkan risiko hipertensi pada orang lanjut usia, dan membantu meningkatkan ketajaman fokus pekerja dewasa muda pada siang hari. Tentukan apakah masing-masing dari lima pernyataan berikut memperlemah atau tidak memperlemah. Pernyataan 1: Jalan cepat setiap pagi berisiko menimbulkan pegal lutut pada sebagian orang lanjut usia. Pernyataan 2: Berjalan cepat 30 menit justru membuat pekerja dewasa muda cepat mengantuk dan kehilangan fokus pada siang hari. Pernyataan 3: Seorang pegawai rutin berjalan cepat setiap pagi sejak muda, tetapi tetap mengalami hipertensi berat pada usia lanjut. Pernyataan 4: Kecepatan jalan cepat pagi hari tetap perlu disesuaikan bagi penderita asma ringan. Pernyataan 5: Seorang analis data mengaku lebih jernih menyusun laporan siang hari setelah rutin berjalan cepat pagi.',
    prompt:
      'Manakah kombinasi penilaian yang tepat untuk menentukan pernyataan yang Memperlemah (B) dan Tidak Memperlemah (S) temuan studi tersebut?',
    options: [
      { key: 'A', text: 'B – S – B – B – S', pattern: 'BSBBS' },
      { key: 'B', text: 'S – B – B – S – S', pattern: 'SBBSS' },
      { key: 'C', text: 'S – B – B – B – S', pattern: 'SBBBS' },
      { key: 'D', text: 'B – S – B – S – B', pattern: 'BSBSB' },
      { key: 'E', text: 'S – S – B – S – B', pattern: 'SSBSB' },
    ],
    correctAnswer: 'B',
    explanation: {
      formal: [
        'Klaim studi mencakup dua hal: (1) menurunkan risiko hipertensi pada lansia, dan (2) meningkatkan ketajaman fokus pekerja dewasa muda pada siang hari.',
        'Baris 1 (S — Tidak Memperlemah): Pegal lutut merupakan efek samping fisik lain dan tidak membantah penurunan risiko hipertensi maupun peningkatan fokus.',
        'Baris 2 (B — Memperlemah): Secara langsung bertolak belakang dengan klaim bahwa jalan cepat meningkatkan ketajaman fokus pekerja dewasa muda siang hari.',
        'Baris 3 (B — Memperlemah): Menyajikan contoh kontra nyata terhadap klaim bahwa kebiasaan jalan cepat menurunkan risiko hipertensi di usia lanjut.',
        'Baris 4 (S — Tidak Memperlemah): Himbauan penyesuaian tempo bagi penderita asma ringan bersifat teknis keamanan dan tidak menyangkal hasil studi.',
        'Baris 5 (S — Tidak Memperlemah): Pernyataan ini justru memperkuat klaim peningkatan kejernihan fokus siang hari.',
        'Urutan yang benar adalah S – B – B – S – S (Opsi B).',
      ],
      fastTrack: [
        'Uji cepat: Apakah kalimat menyerang langsung "hipertensi" atau "fokus siang"?',
        'Baris 1 (lutut) & Baris 4 (asma) = di luar topik inti → S. Baris 5 = mendukung → S.',
        'Baris 2 (hilang fokus) & Baris 3 (tetap hipertensi) = menyerang langsung → B.',
        'Pola langsung ketemu: S-B-B-S-S → (B)!',
      ],
    },
    irt: { a: 1.55, b: 0.75, c: 0.2 },
    headerQuote: 'Baca tabelnya pelan-pelan, jangan kayak baca chat gebetan yang singkat!',
    footerQuote: 'Kalau soal ini pakai B dan S, semoga pilihan PTN-mu nanti pakai B semua!',
  },
  {
    id: 5,
    number: 5,
    domain: 'Penalaran Deduktif',
    subtopic: 'Modus Tollens & Hukum De Morgan',
    lang: 'id',
    stimulus: {
      type: 'text',
      paragraphs: [
        'Jika rajin menyimak catatan kuliah, maka saat ujian tidak akan kebingungan.',
        'Jika rutin berdiskusi kelompok atau mengerjakan latihan mandiri, maka nilai praktikum akan memuaskan.',
        'Saat ujian berlangsung, Raka kebingungan atau nilai praktikumnya tidak memuaskan.',
      ],
    },
    stimulusNarration:
      'Premis pertama: Jika rajin menyimak catatan kuliah, maka saat ujian tidak akan kebingungan. Premis kedua: Jika rutin berdiskusi kelompok atau mengerjakan latihan mandiri, maka nilai praktikum akan memuaskan. Fakta: Saat ujian berlangsung, Raka kebingungan atau nilai praktikumnya tidak memuaskan.',
    prompt: 'Hal yang paling tepat disimpulkan dari pernyataan di atas adalah ...',
    options: [
      {
        key: 'A',
        text: 'Raka tidak rajin menyimak catatan kuliah, atau Raka tidak rutin berdiskusi kelompok dan tidak mengerjakan latihan mandiri.',
      },
      {
        key: 'B',
        text: 'Raka tidak rajin menyimak catatan kuliah, dan Raka tidak rutin berdiskusi kelompok serta tidak mengerjakan latihan mandiri.',
      },
      {
        key: 'C',
        text: 'Raka tidak rajin menyimak catatan kuliah, dan Raka tidak rutin berdiskusi kelompok atau tidak mengerjakan latihan mandiri.',
      },
      {
        key: 'D',
        text: 'Raka tidak rajin menyimak catatan kuliah, atau Raka tidak rutin berdiskusi kelompok atau tidak mengerjakan latihan mandiri.',
      },
      {
        key: 'E',
        text: 'Tidak dapat ditarik simpulan yang sah dari ketiga pernyataan tersebut.',
      },
    ],
    correctAnswer: 'A',
    explanation: {
      formal: [
        'Ubah ke bentuk logika simbolik: P = rajin menyimak catatan; Q = kebingungan saat ujian; R = rutin diskusi kelompok; S = mengerjakan latihan mandiri; T = nilai praktikum memuaskan.',
        'Premis 1: P → ¬Q (ekuivalen dengan kontraposisi Q → ¬P). Premis 2: (R ∨ S) → T (ekuivalen dengan kontraposisi ¬T → ¬(R ∨ S)).',
        'Dengan hukum De Morgan, ¬(R ∨ S) ≡ (¬R ∧ ¬S).',
        'Diketahui fakta disjungsi Q ∨ ¬T. Dengan aturan dilema konstruktif diperoleh ¬P ∨ (¬R ∧ ¬S).',
        'Dalam bahasa Indonesia: "Raka tidak rajin menyimak catatan kuliah, atau Raka tidak rutin berdiskusi kelompok dan tidak mengerjakan latihan mandiri" (Opsi A).',
      ],
      fastTrack: [
        'Ingat Hukum De Morgan: negasi dari "ATAU" berubah menjadi "DAN".',
        'Premis fakta memakai "ATAU" (Q ∨ ¬T), jadi penghubung besar antar-klausa tetap "ATAU" → eliminasi (B) dan (C).',
        'Di premis kedua ada "diskusi ATAU latihan", negasinya wajib memakai "DAN" → eliminasi (D). Sisa (A)!',
      ],
    },
    irt: { a: 1.65, b: 1.05, c: 0.2 },
    headerQuote: 'Hukum De Morgan bukan nama bajak laut, tapi penyelamat skor deduktifmu!',
    footerQuote: 'Ingat: negasi "atau" jadi "dan", kayak niat rebahan berubah jadi belajar.',
  },
  {
    id: 6,
    number: 6,
    domain: 'Penalaran Induktif',
    subtopic: 'Penjelasan Perbedaan Kondisi',
    lang: 'id',
    stimulus: {
      type: 'text',
      paragraphs: [
        'Sejak masa jabatan lurah yang baru pada dua tahun lalu, omzet pelaku UMKM kuliner di Kelurahan Harapan meningkat signifikan. Hal tersebut berbeda dibandingkan masa jabatan lurah sebelumnya yang tidak memberikan perubahan berarti bagi pendapatan warga. Lurah yang baru menyampaikan bahwa sejak awal menjabat, warga diberikan pelatihan pengemasan modern, pendampingan perizinan digital, serta jejaring distribusi hingga mandiri berjualan.',
      ],
    },
    stimulusNarration:
      'Sejak masa jabatan lurah yang baru pada dua tahun lalu, omzet pelaku UMKM kuliner di Kelurahan Harapan meningkat signifikan. Hal tersebut berbeda dibandingkan masa jabatan lurah sebelumnya yang tidak memberikan perubahan berarti bagi pendapatan warga. Lurah yang baru menyampaikan bahwa sejak awal menjabat, warga diberikan pelatihan pengemasan modern, pendampingan perizinan digital, serta jejaring distribusi hingga mandiri berjualan.',
    prompt:
      'Berdasarkan pernyataan di atas, manakah hal berikut yang paling tepat menjelaskan perbedaan peningkatan omzet UMKM di Kelurahan Harapan?',
    options: [
      {
        key: 'A',
        text: 'Lurah lama dan lurah baru sama-sama meluncurkan program pemberdayaan UMKM dengan efektivitas yang setara.',
      },
      {
        key: 'B',
        text: 'Warga di Kelurahan Harapan kebetulan baru menyukai makanan kemasan saat masa jabatan lurah baru.',
      },
      {
        key: 'C',
        text: 'Seluruh peningkatan omzet UMKM hanya dipengaruhi oleh turunnya harga bahan baku selama dua tahun terakhir.',
      },
      {
        key: 'D',
        text: 'Lurah yang baru lebih inovatif dalam merancang program pendampingan menyeluruh untuk memajukan usaha warga.',
      },
      {
        key: 'E',
        text: 'Pendapatan warga sebenarnya sudah meningkat pesat sebelum lurah baru memulai masa jabatannya.',
      },
    ],
    correctAnswer: 'D',
    explanation: {
      formal: [
        'Teks membandingkan dua periode kepemimpinan: periode lama tidak berdampak pada pendapatan, sedangkan periode baru meningkatkan omzet melalui rangkaian pelatihan terpadu hingga kemandirian distribusi.',
        'Opsi (D) secara langsung menjelaskan perbedaan hasil tersebut karena menekankan inovasi program pendampingan yang memang dijalankan oleh lurah baru.',
        'Opsi (A) dan (E) bertentangan dengan fakta teks. Opsi (B) dan (C) memasukkan faktor kebetulan/eksternal yang tidak memiliki dasar dalam bacaan.',
      ],
      fastTrack: [
        'Bandingkan titik pembeda yang tertulis di teks: pelatihan pengemasan, perizinan digital, jejaring distribusi.',
        'Cari opsi yang merangkum inovasi program tersebut tanpa mengarang faktor luar → (D).',
      ],
    },
    irt: { a: 1.1, b: -0.6, c: 0.2 },
    headerQuote: 'Kalau lurahnya inovatif, UMKM naik kelas. Kalau kamu rajin, skor naik kelas!',
    footerQuote: 'Strategi bagus + eksekusi rutin = combo maut SNBT 2027.',
  },
  {
    id: 7,
    number: 7,
    domain: 'Penalaran Induktif',
    subtopic: 'Pernyataan Pasti Salah',
    lang: 'id',
    stimulus: {
      type: 'text',
      paragraphs: [
        'Tempe merupakan sumber protein nabati yang terjangkau dan mudah diolah menjadi berbagai hidangan harian. Bahan pangan fermentasi ini menyediakan sekitar 19 gram protein dalam setiap 100 gram, mengandung isoflavon, serta lebih mudah dicerna tubuh. Meski demikian, mengonsumsi tempe yang digoreng lebih dari tiga porsi per hari dapat memberi dampak buruk karena meningkatkan asupan lemak jenuh.',
      ],
    },
    stimulusNarration:
      'Tempe merupakan sumber protein nabati yang terjangkau dan mudah diolah menjadi berbagai hidangan harian. Bahan pangan fermentasi ini menyediakan sekitar 19 gram protein dalam setiap 100 gram, mengandung isoflavon, serta lebih mudah dicerna tubuh. Meski demikian, mengonsumsi tempe yang digoreng lebih dari tiga porsi per hari dapat memberi dampak buruk karena meningkatkan asupan lemak jenuh.',
    prompt: 'Pernyataan di bawah ini yang PASTI SALAH adalah ...',
    options: [
      {
        key: 'A',
        text: 'Individu yang kekurangan asupan protein nabati dapat memperoleh manfaat dari mengonsumsi tempe.',
      },
      {
        key: 'B',
        text: 'Dua ratus gram tempe mengandung sekitar 38 gram protein bagi tubuh.',
      },
      {
        key: 'C',
        text: 'Remaja yang rutin makan dua porsi tempe rebus memiliki kebugaran yang cukup baik.',
      },
      {
        key: 'D',
        text: 'Tempe kaya protein dan mudah dicerna sehingga aman dikonsumsi lima porsi goreng per hari tanpa risiko lemak jenuh.',
      },
      {
        key: 'E',
        text: 'Tempe merupakan bahan pangan nabati yang praktis diolah menjadi aneka menu rumahan.',
      },
    ],
    correctAnswer: 'D',
    explanation: {
      formal: [
        'Kalimat terakhir secara tegas memberi batasan: mengonsumsi tempe goreng lebih dari tiga porsi per hari dapat memberi dampak buruk akibat peningkatan lemak jenuh.',
        'Opsi (D) menyatakan konsumsi lima porsi tempe goreng per hari aman tanpa risiko lemak jenuh—hal ini bertentangan langsung dengan fakta teks sehingga pasti salah.',
        'Opsi (A), (B), dan (E) sesuai langsung dengan data bacaan (100 g = 19 g → 200 g = 38 g). Opsi (C) tidak bertentangan dengan bacaan sehingga mungkin benar.',
      ],
      fastTrack: [
        'Untuk soal PASTI SALAH, cari kalimat yang langsung "menabrak" kata "namun / meski demikian".',
        'Teks bilang ">3 porsi goreng → dampak buruk lemak jenuh". Opsi (D) bilang "5 porsi goreng → tanpa risiko". Tabrakan langsung → (D)!',
      ],
    },
    irt: { a: 1.05, b: -0.95, c: 0.2 },
    headerQuote: 'Baca sampai titik terakhir—jangan berhenti sebelum kata "meski demikian"!',
    footerQuote: 'Tempe aja ada batas porsinya, apalagi rasa malasmu—wajib dibatasi!',
  },
  {
    id: 8,
    number: 8,
    domain: 'Penalaran Induktif',
    subtopic: 'Penerapan Manfaat & Analogi Profesi',
    lang: 'id',
    stimulus: {
      type: 'text',
      paragraphs: [
        'Aktivitas merakit model kayu dan origami kompleks sejak kecil menawarkan beragam manfaat. Kegiatan tersebut melatih koordinasi motorik halus jari yang kelak menunjang keterampilan menggambar teknis maupun mengetik presisi, mengasah ketelitian mengikuti langkah terstruktur, serta memperkuat kemampuan analisis spasial saat memecahkan kendala susunan bagian agar konstruksi menjadi kokoh.',
      ],
    },
    stimulusNarration:
      'Aktivitas merakit model kayu dan origami kompleks sejak kecil menawarkan beragam manfaat. Kegiatan tersebut melatih koordinasi motorik halus jari yang kelak menunjang keterampilan menggambar teknis maupun mengetik presisi, mengasah ketelitian mengikuti langkah terstruktur, serta memperkuat kemampuan analisis spasial saat memecahkan kendala susunan bagian agar konstruksi menjadi kokoh.',
    prompt:
      'Jika seorang anak gemar merakit model kayu dan origami kompleks pada masa kecil, simpulan yang paling tepat untuk perkembangan profesinya saat dewasa adalah ...',
    options: [
      {
        key: 'A',
        text: 'Dapat bekerja optimal sebagai penyiar radio karena memiliki kemampuan vokal yang ekspresif.',
      },
      {
        key: 'B',
        text: 'Memiliki peluang baik berkarier sebagai perancang produk atau arsitek karena terlatih dalam ketelitian, motorik halus, dan analisis spasial.',
      },
      {
        key: 'C',
        text: 'Pasti sukses menjadi atlet renang karena terbiasa menahan napas saat melipat kertas tipis.',
      },
      {
        key: 'D',
        text: 'Mampu menjadi juru masak spesialis bumbu karena hafal seluruh takaran rempah tradisional.',
      },
      {
        key: 'E',
        text: 'Akan memilih pekerjaan sebagai pemandu wisata karena gemar menghafal rute jalan raya.',
      },
    ],
    correctAnswer: 'B',
    explanation: {
      formal: [
        'Teks menyoroti tiga kompetensi utama dari merakit model kayu/origami: (1) motorik halus & menggambar teknis, (2) ketelitian mengikuti prosedur terstruktur, dan (3) analisis spasial untuk memecahkan masalah susunan.',
        'Opsi (B) adalah satu-satunya profesi yang secara utuh mengintegrasikan ketiga kompetensi tersebut (perancang produk/arsitek).',
        'Opsi (A), (C), (D), dan (E) mencantumkan kemampuan yang sama sekali tidak disebut atau tidak relevan dengan isi bacaan.',
      ],
      fastTrack: [
        'Cocokkan "paket 3 skill" di teks: motorik halus + teliti + spasial.',
        'Profesi yang membutuhkan paket tersebut sekaligus tanpa mengarang kemampuan baru hanya (B).',
      ],
    },
    irt: { a: 1.0, b: -1.05, c: 0.2 },
    headerQuote: 'Kreativitas + ketelitian = duet maut buat menaklukkan soal penalaran!',
    footerQuote: 'Masa depanmu dirakit pelan-pelan dari satu soal ke soal berikutnya.',
  },
  {
    id: 9,
    number: 9,
    domain: 'Penalaran Deduktif',
    subtopic: 'Modus Tollens Konjungsi',
    lang: 'id',
    stimulus: {
      type: 'text',
      paragraphs: [
        'Jika program literasi sekolah berjalan efektif, siswa mampu menyaring informasi keliru, aktif berdiskusi secara kritis, terbiasa menulis secara runtut, serta percaya diri menyampaikan pendapat.',
        'Di kelas X-C, sebagian besar siswa masih mudah percaya pada informasi keliru, pasif saat berdiskusi, dan ragu ketika diminta menyampaikan pendapat.',
      ],
    },
    stimulusNarration:
      'Jika program literasi sekolah berjalan efektif, siswa mampu menyaring informasi keliru, aktif berdiskusi secara kritis, terbiasa menulis secara runtut, serta percaya diri menyampaikan pendapat. Di kelas X-C, sebagian besar siswa masih mudah percaya pada informasi keliru, pasif saat berdiskusi, dan ragu ketika diminta menyampaikan pendapat.',
    prompt: 'Manakah kesimpulan yang BENAR berdasarkan informasi tersebut?',
    options: [
      {
        key: 'A',
        text: 'Program literasi di kelas X-C mungkin berjalan sangat efektif meskipun siswa masih ragu berpendapat.',
      },
      {
        key: 'B',
        text: 'Siswa di kelas X-C pasif berdiskusi karena dilarang oleh guru mata pelajaran.',
      },
      {
        key: 'C',
        text: 'Sudah dapat dipastikan bahwa program literasi di kelas X-C telah berhasil dengan sempurna.',
      },
      {
        key: 'D',
        text: 'Mungkin saja program literasi tetap efektif, tetapi siswa sengaja menolak untuk menulis runtut.',
      },
      {
        key: 'E',
        text: 'Program literasi sekolah di kelas X-C tidak berjalan efektif.',
      },
    ],
    correctAnswer: 'E',
    explanation: {
      formal: [
        'Bentuk logika: P → (Q ∧ R ∧ S ∧ T). Agar P dapat terpenuhi, keempat akibat (Q, R, S, dan T) harus terjadi secara bersamaan.',
        'Pada kelas X-C terjadi ¬Q, ¬R, dan ¬T. Bahkan gagalnya satu syarat saja sudah cukup membatalkan konsekuen (Q ∧ R ∧ S ∧ T).',
        'Berdasarkan aturan Modus Tollens (P → K dan ¬K ⇒ ¬P), kesimpulan yang sah dan pasti benar adalah ¬P: "Program literasi sekolah di kelas X-C tidak berjalan efektif" (Opsi E).',
        'Opsi (A), (C), dan (D) bertentangan dengan Modus Tollens, sedangkan (B) menambahkan sebab baru tanpa bukti.',
      ],
      fastTrack: [
        'Pola: Jika P → (A dan B dan C dan D). Fakta: B & D gagal.',
        'Pakai rumus Modus Tollens: akibat gagal = sebab tidak terjadi (¬P).',
        'Langsung sikat (E) tanpa ragu!',
      ],
    },
    irt: { a: 1.3, b: -0.25, c: 0.2 },
    headerQuote: 'Satu syarat gugur, seluruh janji gugur—sama kayak rumus Modus Tollens!',
    footerQuote: 'Jangan gampang percaya hoaks, termasuk hoaks "besok aja belajarnya".',
  },
  {
    id: 10,
    number: 10,
    domain: 'Penalaran Induktif',
    subtopic: 'Memperlemah Argumen',
    lang: 'id',
    stimulus: {
      type: 'text',
      paragraphs: [
        'Persentase kelulusan beasiswa dari Akademi Cendekia selalu mengalami peningkatan setiap tahunnya.',
      ],
    },
    stimulusNarration:
      'Persentase kelulusan beasiswa dari Akademi Cendekia selalu mengalami peningkatan setiap tahunnya.',
    prompt: 'Manakah pernyataan berikut yang paling kuat MEMPERLEMAH kalimat di atas?',
    options: [
      {
        key: 'A',
        text: 'Banyak akademi pesaing di kota lain juga membuka kelas persiapan beasiswa serupa.',
      },
      {
        key: 'B',
        text: 'Jumlah peminat yang mendaftar di Akademi Cendekia bertambah cukup pesat.',
      },
      {
        key: 'C',
        text: 'Pada dua tahun terakhir, tingkat kelulusan peserta Akademi Cendekia justru menurun dibanding tahun sebelumnya.',
      },
      {
        key: 'D',
        text: 'Format seleksi wawancara beasiswa tahun ini menggunakan dua tahap penilaian.',
      },
      {
        key: 'E',
        text: 'Biaya operasional gedung kelas Akademi Cendekia meningkat pada awal tahun.',
      },
    ],
    correctAnswer: 'C',
    explanation: {
      formal: [
        'Klaim utama bersifat mutlak temporal: "selalu mengalami peningkatan setiap tahunnya".',
        'Pernyataan yang paling telak memperlemah klaim berkuantor "selalu" adalah bukti tandingan yang menunjukkan pengecualian langsung terhadap tren tersebut.',
        'Opsi (C) langsung menyatakan bahwa tingkat kelulusan justru menurun dalam dua tahun terakhir, sehingga meruntuhkan klaim utama.',
        'Opsi (A), (B), (D), dan (E) tidak secara langsung membantah tren kenaikan persentase kelulusan.',
      ],
      fastTrack: [
        'Klaim pakai kata "SELALU naik".',
        'Cara paling telak meruntuhkan kata "selalu" adalah mencari fakta yang bilang "pernah TURUN" → (C).',
      ],
    },
    irt: { a: 1.15, b: -0.65, c: 0.2 },
    headerQuote: 'Klaim mutlak "selalu" itu paling gampang roboh sama satu bukti nyata!',
    footerQuote: 'Kalau grafik belajarmu sempat turun, gas lagi biar nggak jadi opsi (C).',
  },
  {
    id: 11,
    number: 11,
    domain: 'Penalaran Deduktif',
    subtopic: 'Negasi Implikasi Berkuantor',
    lang: 'id',
    stimulus: {
      type: 'text',
      paragraphs: [
        'Jika seluruh anggota tim riset bekerja disiplin dan mematuhi prosedur laboratorium, maka eksperimen akan menghasilkan data yang valid.',
      ],
    },
    stimulusNarration:
      'Jika seluruh anggota tim riset bekerja disiplin dan mematuhi prosedur laboratorium, maka eksperimen akan menghasilkan data yang valid.',
    prompt: 'Pernyataan di bawah ini yang PASTI SALAH berdasarkan kalimat di atas adalah ...',
    options: [
      {
        key: 'A',
        text: 'Sebagian anggota tim riset tidak disiplin atau tidak mematuhi prosedur, sehingga eksperimen tidak menghasilkan data yang valid.',
      },
      {
        key: 'B',
        text: 'Seluruh anggota tim riset tidak disiplin dan tidak mematuhi prosedur, tetapi eksperimen tetap menghasilkan data yang valid.',
      },
      {
        key: 'C',
        text: 'Seluruh anggota tim riset bekerja disiplin dan mematuhi prosedur laboratorium, tetapi eksperimen tidak menghasilkan data yang valid.',
      },
      {
        key: 'D',
        text: 'Sebagian anggota tim riset tidak mematuhi prosedur laboratorium, dan eksperimen gagal menghasilkan data yang valid.',
      },
      {
        key: 'E',
        text: 'Eksperimen tidak menghasilkan data yang valid karena sebagian anggota tim riset kurang disiplin.',
      },
    ],
    correctAnswer: 'C',
    explanation: {
      formal: [
        'Pernyataan berbentuk implikasi P → Q, di mana P = "seluruh anggota tim bekerja disiplin dan mematuhi prosedur" dan Q = "eksperimen menghasilkan data valid".',
        'Suatu implikasi P → Q bernilai salah (PASTI SALAH) jika dan hanya jika syarat P terpenuhi, tetapi akibat Q tidak terjadi, yaitu P ∧ ¬Q.',
        'Bentuk P ∧ ¬Q secara tepat dinyatakan oleh opsi (C).',
        'Opsi (A), (B), (D), dan (E) masih bernilai mungkin atau konsisten dengan implikasi awal karena premis tidak menyatakan Q hanya bisa dicapai lewat P.',
      ],
      fastTrack: [
        'Hafal tabel kebenaran emas: "Jika P maka Q" cuma SALAH saat P BENAR dan Q SALAH (B → S = S).',
        'Cari kata penghubung "tetapi" dengan depan sama persis seperti P dan belakang mengingkari Q → (C)!',
      ],
    },
    irt: { a: 1.5, b: 0.45, c: 0.2 },
    headerQuote: 'Ingat rumus B → S = S: janji manis yang diingkari pasti salah!',
    footerQuote: 'Kalau kamu disiplin + patuh jadwal → skor valid!',
  },
  {
    id: 12,
    number: 12,
    domain: 'Penalaran Induktif',
    subtopic: 'Memperkuat Argumen Kausal',
    lang: 'id',
    stimulus: {
      type: 'text',
      paragraphs: [
        'Dinas Koperasi Kabupaten Lembang menjelaskan bahwa peningkatan permintaan susu sapi segar selama satu tahun terakhir disebabkan oleh banyaknya pelaku usaha lokal yang mulai mengolah susu secara kreatif menjadi yogurt dan keju artisanal rendah gula.',
      ],
    },
    stimulusNarration:
      'Dinas Koperasi Kabupaten Lembang menjelaskan bahwa peningkatan permintaan susu sapi segar selama satu tahun terakhir disebabkan oleh banyaknya pelaku usaha lokal yang mulai mengolah susu secara kreatif menjadi yogurt dan keju artisanal rendah gula.',
    prompt:
      'Manakah pernyataan berikut yang jika benar akan MEMPERKUAT penjelasan Dinas Koperasi Kabupaten Lembang tersebut?',
    options: [
      {
        key: 'A',
        text: 'Secara umum, seluruh hasil peternakan di berbagai provinsi juga mengalami kenaikan harga jual.',
      },
      {
        key: 'B',
        text: 'Produk olahan yogurt sudah dikenal masyarakat di kota-kota besar sejak puluhan tahun silam.',
      },
      {
        key: 'C',
        text: 'Sebagian warga Kabupaten Lembang lebih menyukai minuman teh herbal dibandingkan produk susu.',
      },
      {
        key: 'D',
        text: 'Volume pengolahan yogurt dan keju artisanal rendah gula di Kabupaten Lembang pada satu tahun terakhir meningkat tajam dibanding tahun sebelumnya.',
      },
      {
        key: 'E',
        text: 'Banyak wisatawan membeli oleh-oleh keripik sayuran setiap kali berkunjung ke Kabupaten Lembang.',
      },
    ],
    correctAnswer: 'D',
    explanation: {
      formal: [
        'Argumen menghubungkan dua fakta dalam jangka waktu yang sama (1 tahun terakhir): lonjakan permintaan susu segar disebabkan oleh peningkatan produksi yogurt dan keju artisanal lokal.',
        'Agar penjelasan sebab-akibat itu semakin kuat, diperlukan bukti yang menunjukkan aktivitas pengolahan yogurt dan keju artisanal memang benar-benar meningkat pada periode 1 tahun terakhir di Kabupaten Lembang.',
        'Opsi (D) menyediakan data pendukung langsung tepat pada lokasi dan rentang waktu yang sama.',
        'Opsi (A), (B), (C), dan (E) tidak relevan dengan hubungan antara susu segar dan olahan yogurt/keju di Kabupaten Lembang tahun terakhir.',
      ],
      fastTrack: [
        'Cek syarat penguat: harus nyambung pada TOPIK + LOKASI + WAKTU yang sama.',
        'Topik: yogurt & keju artisanal. Lokasi: Lembang. Waktu: 1 tahun terakhir. Semuanya lengkap di (D)!',
      ],
    },
    irt: { a: 1.2, b: -0.3, c: 0.2 },
    headerQuote: 'Penguat argumen itu harus nyambung topik, tempat, dan waktunya!',
    footerQuote: 'Minum susu biar sehat, kerjain PU biar lulus SNBT.',
  },
  {
    id: 13,
    number: 13,
    domain: 'Penalaran Deduktif',
    subtopic: 'Silogisme Hipotetis Berantai',
    lang: 'id',
    stimulus: {
      type: 'text',
      paragraphs: [
        'Jika Dita tidur lebih awal, maka Dita bangun dengan tubuh segar.',
        'Dita tidak melewatkan latihan lari pagi jika Dita bangun dengan tubuh segar.',
        'Dita akan bugar sepanjang hari jika ia tidak melewatkan latihan lari pagi.',
      ],
    },
    stimulusNarration:
      'Premis 1: Jika Dita tidur lebih awal, maka Dita bangun dengan tubuh segar. Premis 2: Dita tidak melewatkan latihan lari pagi jika Dita bangun dengan tubuh segar. Premis 3: Dita akan bugar sepanjang hari jika ia tidak melewatkan latihan lari pagi.',
    prompt: 'Kesimpulan yang paling sah dari ketiga pernyataan tersebut adalah ...',
    options: [
      {
        key: 'A',
        text: 'Jika Dita tidak tidur lebih awal, maka Dita tidak akan bugar sepanjang hari.',
      },
      {
        key: 'B',
        text: 'Dita akan bugar sepanjang hari jika Dita tidur lebih awal.',
      },
      {
        key: 'C',
        text: 'Jika Dita bugar sepanjang hari, maka Dita pasti tidur lebih awal.',
      },
      {
        key: 'D',
        text: 'Jika Dita bangun dengan tubuh segar, maka Dita pasti tidur lebih awal.',
      },
      {
        key: 'E',
        text: 'Dita tidak melewatkan latihan lari pagi jika ia tidak tidur lebih awal.',
      },
    ],
    correctAnswer: 'B',
    explanation: {
      formal: [
        'Identifikasi implikasi dengan cermat (ingat frasa "A jika B" berarti B → A):',
        'Premis 1: Tidur lebih awal (P) → Bangun segar (Q).',
        'Premis 2: Bangun segar (Q) → Tidak lewatkan latihan pagi (¬R).',
        'Premis 3: Tidak lewatkan latihan pagi (¬R) → Bugar sepanjang hari (S).',
        'Dengan silogisme hipotetis berantai: P → Q → ¬R → S menghasilkan simpulan sah P → S, yakni "Dita akan bugar sepanjang hari jika Dita tidur lebih awal" (Opsi B).',
        'Opsi (A) adalah denying the antecedent, opsi (C) dan (D) adalah affirming the consequent, dan opsi (E) bertentangan dengan susunan premis.',
      ],
      fastTrack: [
        'Hati-hati kata "jika" di tengah kalimat! "S jika ¬R" berarti arah panahnya ¬R → S.',
        'Coret kata penghubung yang berulang: bangun segar, tidak lewatkan latihan.',
        'Tersisa awal → akhir: Tidur lebih awal → bugar sepanjang hari → (B)!',
      ],
    },
    irt: { a: 1.45, b: 0.25, c: 0.2 },
    headerQuote: 'Awas posisi kata "jika" di tengah kalimat, itu sering jadi ranjau!',
    footerQuote: 'Tidur lebih awal beneran bikin bugar, apalagi habis beres try out.',
  },
  {
    id: 14,
    number: 14,
    domain: 'Penalaran Kuantitatif',
    subtopic: 'Kecukupan Data Perjalanan',
    lang: 'id',
    stimulus: {
      type: 'numbered-list',
      intro:
        'Rina dan Sinta menempuh perjalanan dari Kota P menuju Kota Q dengan jarak yang sama menggunakan kendaraan yang berbeda. Berikut adalah informasi mengenai perjalanan keduanya:',
      items: [
        'Kecepatan rata-rata kendaraan Rina lebih rendah daripada kecepatan rata-rata kendaraan Sinta.',
        'Waktu tempuh kendaraan Sinta adalah 2 jam, yaitu 30 menit lebih cepat daripada waktu tempuh kendaraan Rina.',
        'Kecepatan rata-rata kendaraan Sinta dari Kota P ke Kota Q adalah 90 km/jam.',
        'Waktu tempuh kendaraan Rina lebih lama dibandingkan waktu tempuh kendaraan Sinta.',
      ],
    },
    stimulusNarration:
      'Rina dan Sinta menempuh perjalanan dari Kota P menuju Kota Q dengan jarak yang sama menggunakan kendaraan yang berbeda. Informasi 1: Kecepatan rata-rata kendaraan Rina lebih rendah daripada kecepatan rata-rata kendaraan Sinta. Informasi 2: Waktu tempuh kendaraan Sinta adalah 2 jam, yaitu 30 menit lebih cepat daripada waktu tempuh kendaraan Rina. Informasi 3: Kecepatan rata-rata kendaraan Sinta dari Kota P ke Kota Q adalah 90 kilometer per jam. Informasi 4: Waktu tempuh kendaraan Rina lebih lama dibandingkan waktu tempuh kendaraan Sinta.',
    prompt:
      'Informasi manakah yang cukup dan diperlukan untuk menentukan kecepatan rata-rata kendaraan Rina dari Kota P ke Kota Q?',
    options: [
      { key: 'A', text: '1 dan 2' },
      { key: 'B', text: '1 dan 3' },
      { key: 'C', text: '2 dan 3' },
      { key: 'D', text: '2 dan 4' },
      { key: 'E', text: '3 dan 4' },
    ],
    correctAnswer: 'C',
    explanation: {
      formal: [
        'Rumus kecepatan rata-rata Rina adalah v_R = jarak (s) / waktu tempuh Rina (t_R).',
        'Dari informasi (2), diketahui t_S = 2 jam dan t_R = 2 jam + 30 menit = 2,5 jam.',
        'Dari informasi (3), diketahui v_S = 90 km/jam. Dengan menggabungkan informasi (2) dan (3), jarak P ke Q dapat dihitung: s = v_S × t_S = 90 × 2 = 180 km.',
        'Selanjutnya kecepatan rata-rata Rina diperoleh: v_R = 180 km / 2,5 jam = 72 km/jam.',
        'Informasi (1) dan (4) hanya memberi hubungan perbandingan tanpa nilai numerik sehingga tidak cukup untuk menentukan angka pasti kecepatan Rina.',
      ],
      fastTrack: [
        'Untuk mencari kecepatan pasti, wajib ada angka JARAK dan angka WAKTU.',
        'Info (1) dan (4) cuma bilang "lebih lambat / lebih lama" → coret semua opsi yang memuat 1 atau 4!',
        'Langsung tersisa (C) 2 dan 3!',
      ],
    },
    irt: { a: 1.5, b: 0.55, c: 0.2 },
    headerQuote: 'Di soal kecukupan data, informasi tanpa angka cuma bikin baper!',
    footerQuote: 'Pakai rumus s = v × t, jangan lupa ubah menit ke jam dulu!',
  },
  {
    id: 15,
    number: 15,
    domain: 'Penalaran Deduktif',
    subtopic: 'Bahasa Buatan (Bahasa Panda)',
    lang: 'id',
    stimulus: {
      type: 'text',
      paragraphs: [
        'Rina baca puisi di taman : sela vatu niro penaro',
        'Dika membaca peta di kelas : bimo ?vatu! kamo paluri',
        'Rina baca surat di taman : sela vatu lise penaro',
      ],
    },
    stimulusNarration:
      'Berikut terjemahan bahasa buatan. Rina baca puisi di taman artinya sela vatu niro penaro. Dika membaca peta di kelas artinya bimo tanda tanya vatu tanda seru kamo paluri. Rina baca surat di taman artinya sela vatu lise penaro.',
    prompt:
      'Berdasarkan pola bahasa buatan tersebut, bagaimana cara mengatakan "Tika membaca lagu di kelas"?',
    options: [
      { key: 'A', text: 'sela ?vatu! lise penaro' },
      { key: 'B', text: 'bimo vatu niro paluri' },
      { key: 'C', text: 'tora ?vatu! mela paluri' },
      { key: 'D', text: 'tika ?vatu! kamo paluri' },
      { key: 'E', text: 'mela vatu? kamo penaro' },
    ],
    correctAnswer: 'C',
    explanation: {
      formal: [
        'Bandingkan kalimat 1 dan 3 yang hanya berbeda pada objek: sela = Rina, vatu = baca, penaro = di taman, niro = puisi, lise = surat.',
        'Bandingkan dengan kalimat 2 ("Dika membaca peta di kelas : bimo ?vatu! kamo paluri"): bimo = Dika, imbuhan ?…! mengubah kata dasar "baca" (vatu) menjadi bentuk aktif "membaca" (?vatu!), kamo = peta, paluri = di kelas.',
        'Susunan kalimat target "Tika membaca lagu di kelas" terdiri dari: (1) subjek baru "Tika" → kata baru selain sela/bimo (bukan kata Indonesia asli tika jika tersedia padanan konsisten seperti tora), (2) predikat "membaca" → ?vatu!, (3) objek baru "lagu" → kata baru selain niro/lise/kamo (yaitu mela), (4) keterangan "di kelas" → paluri.',
        'Hanya opsi (C) "tora ?vatu! mela paluri" yang memenuhi seluruh aturan kata, imbuhan, dan struktur posisi tersebut.',
        'Opsi (A) memakai subjek/objek/tempat salah; (B) memakai subjek bimo, tanpa imbuhan ?…!, dan objek salah; (D) memakai objek kamo (peta); (E) salah imbuhan, salah objek, dan salah tempat.',
      ],
      fastTrack: [
        'Cek dua penanda pasti: "membaca" = ?vatu! dan "di kelas" = paluri.',
        'Eliminasi (A) & (E) karena berakhiran penaro (di taman), eliminasi (B) karena tidak ada ?vatu!.',
        'Sisa (C) dan (D). Kata "kamo" di (D) sudah berarti "peta", bukan "lagu" → kunci mutlak (C)!',
      ],
    },
    irt: { a: 1.6, b: 0.9, c: 0.2 },
    headerQuote: 'Waktunya mode detektif Bahasa Panda—tenang, nggak perlu kamus alien!',
    footerQuote: 'Kalau sudah bisa mecahin kode ini, kode dari gebetan mah gampang!',
  },
  {
    id: 16,
    number: 16,
    domain: 'Penalaran Deduktif',
    subtopic: 'Silogisme Kuantor',
    lang: 'id',
    stimulus: {
      type: 'text',
      paragraphs: [
        'Semua tas gunung merek Arktik menggunakan bahan nilon tebal. Sebagian barang berbahan nilon tebal mampu menahan beban di atas 25 kg.',
      ],
    },
    stimulusNarration:
      'Semua tas gunung merek Arktik menggunakan bahan nilon tebal. Sebagian barang berbahan nilon tebal mampu menahan beban di atas 25 kilogram.',
    prompt: 'Berdasarkan informasi di atas, manakah simpulan berikut yang PALING BENAR?',
    options: [
      {
        key: 'A',
        text: 'Semua tas gunung merek Arktik pasti mampu menahan beban di atas 25 kg.',
      },
      {
        key: 'B',
        text: 'Sebagian tas gunung merek Arktik pasti mampu menahan beban di atas 25 kg.',
      },
      {
        key: 'C',
        text: 'Tidak ada tas gunung merek Arktik yang menggunakan bahan nilon tebal.',
      },
      {
        key: 'D',
        text: 'Sebagian barang yang tidak mampu menahan beban di atas 25 kg mungkin menggunakan bahan nilon tebal.',
      },
      {
        key: 'E',
        text: 'Semua barang berbahan nilon tebal merupakan tas gunung merek Arktik.',
      },
    ],
    correctAnswer: 'D',
    explanation: {
      formal: [
        'Premis 1: himpunan tas gunung Arktik (A) berada sepenuhnya di dalam himpunan barang berbahan nilon tebal (N), ditulis A ⊆ N.',
        'Premis 2: terdapat irisan antara N dan barang tahan beban >25 kg (B). Namun, irisan tersebut bisa saja berada di luar himpunan A, sehingga kita tidak dapat memastikan apakah sebagian A termasuk B.',
        'Karena itu opsi (A) dan (B) tidak sah (kesesatan middle term tak terdistribusi).',
        'Opsi (C) bertentangan langsung dengan premis 1, dan opsi (E) membalik implikasi A ⊆ N menjadi N ⊆ A secara tidak sah.',
        'Opsi (D) tepat dan paling aman secara logika karena sebagian barang nilon tebal dimungkinkan tidak termasuk dalam kelompok tahan beban di atas 25 kg.',
      ],
      fastTrack: [
        'Gambar 2 lingkaran di kepala: Arktik kecil di dalam Nilon besar. Tahan >25 kg memotong Nilon, belum tentu kena Arktik!',
        'Coret semua opsi yang memaksa Arktik kena "tahan >25 kg" (A, B) atau membalik semua (E) atau mengingkari premis (C).',
        'Tersisa (D) yang tidak melompati fakta.',
      ],
    },
    irt: { a: 1.55, b: 0.85, c: 0.2 },
    headerQuote: 'Semua yang baik bukan berarti selalu beririsan—pakai diagram Venn!',
    footerQuote: 'Jangan buru-buru pilih "Sebagian A adalah C" sebelum cek posisi lingkarannya.',
  },
  {
    id: 17,
    number: 17,
    domain: 'Penalaran Induktif',
    subtopic: 'Dua Simpulan Paling Didukung',
    lang: 'id',
    stimulus: {
      type: 'numbered-list',
      intro:
        'Pendekatan belajar dosen generasi baru cenderung mengutamakan diskusi dua arah dan riset lapangan. Kajian pendidikan tinggi mencatat bahwa dosen tersebut kerap menerapkan pembelajaran berbasis studi kasus nyata (case-based learning) serta memanfaatkan perangkat digital sederhana di kelas. Perhatikan pernyataan berikut:',
      items: [
        'Dosen generasi baru mewajibkan seluruh topik kuliah selesai dalam satu kali pertemuan.',
        'Dosen generasi baru mengaitkan penugasan mahasiswa dengan persoalan nyata di masyarakat.',
        'Dosen generasi baru hanya diizinkan mengajar mata kuliah teknologi informasi.',
        'Dosen generasi baru menilai capaian mahasiswa semata-mata dari ujian hafalan pilihan ganda.',
        'Dosen generasi baru mengintegrasikan alat bantu teknologi sederhana dalam kegiatan pengajaran.',
      ],
    },
    stimulusNarration:
      'Pendekatan belajar dosen generasi baru cenderung mengutamakan diskusi dua arah dan riset lapangan. Kajian pendidikan tinggi mencatat bahwa dosen tersebut kerap menerapkan pembelajaran berbasis studi kasus nyata, atau case-based learning, serta memanfaatkan perangkat digital sederhana di kelas. Pernyataan 1: mewajibkan seluruh topik kuliah selesai dalam satu kali pertemuan. Pernyataan 2: mengaitkan penugasan mahasiswa dengan persoalan nyata di masyarakat. Pernyataan 3: hanya diizinkan mengajar mata kuliah teknologi informasi. Pernyataan 4: menilai capaian mahasiswa semata-mata dari ujian hafalan pilihan ganda. Pernyataan 5: mengintegrasikan alat bantu teknologi sederhana dalam kegiatan pengajaran.',
    prompt: 'Manakah DUA simpulan yang PALING DIDUKUNG oleh bacaan tersebut?',
    options: [
      { key: 'A', text: '1 dan 4' },
      { key: 'B', text: '1 dan 3' },
      { key: 'C', text: '2 dan 3' },
      { key: 'D', text: '2 dan 5' },
      { key: 'E', text: '3 dan 4' },
    ],
    correctAnswer: 'D',
    explanation: {
      formal: [
        'Pernyataan (2) didukung langsung oleh fakta penerapan pembelajaran berbasis studi kasus nyata (case-based learning) dan riset lapangan.',
        'Pernyataan (5) merupakan parafrasa langsung dari kalimat "memanfaatkan perangkat digital sederhana di kelas".',
        'Pernyataan (1) tidak pernah dibahas dalam bacaan. Pernyataan (3) dan (4) memuat kata pembatas "hanya" dan "semata-mata" yang bertentangan dengan semangat riset lapangan dan diskusi dua arah.',
        'Oleh sebab itu, dua simpulan yang paling didukung adalah 2 dan 5 (Opsi D).',
      ],
      fastTrack: [
        'Cari parafrasa langsung: "studi kasus nyata" = nomor 2, "perangkat digital sederhana" = nomor 5.',
        'Cek kata jebakan "hanya" (3) dan "semata-mata" (4) → langsung coret!',
        'Pasangan tepat: 2 dan 5 → (D).',
      ],
    },
    irt: { a: 1.2, b: -0.45, c: 0.2 },
    headerQuote: 'Diskusi dua arah itu seru, asal jangan ngobrolin gosip pas jam kelas!',
    footerQuote: 'Cek dua pernyataan yang punya kembaran makna di bacaan—beres!',
  },
  {
    id: 18,
    number: 18,
    domain: 'Penalaran Induktif',
    subtopic: 'Evaluasi Dua Pendapat Tokoh',
    lang: 'id',
    stimulus: {
      type: 'text',
      paragraphs: [
        'Mentor A menyatakan, "Banyak siswa tetap fokus belajar karena mendengarkan musik instrumental."',
        'Mentor B menyatakan, "Sebagian siswa rajin mengerjakan latihan soal karena dorongan dari orang tua."',
        'Data survei terbaru di SMA Kartika menunjukkan bahwa sebagian siswa yang rajin mengerjakan latihan soal melakukannya atas inisiatif pribadi untuk mengejar jurusan impian, tanpa pernah diminta oleh orang tua.',
      ],
    },
    stimulusNarration:
      'Mentor A menyatakan: Banyak siswa tetap fokus belajar karena mendengarkan musik instrumental. Mentor B menyatakan: Sebagian siswa rajin mengerjakan latihan soal karena dorongan dari orang tua. Data survei terbaru di SMA Kartika menunjukkan bahwa sebagian siswa yang rajin mengerjakan latihan soal melakukannya atas inisiatif pribadi untuk mengejar jurusan impian, tanpa pernah diminta oleh orang tua.',
    prompt: 'Manakah pernyataan berikut yang PALING TEPAT mengenai data survei tersebut?',
    options: [
      { key: 'A', text: 'Memperkuat pernyataan Mentor A.' },
      { key: 'B', text: 'Memperkuat pernyataan Mentor B.' },
      { key: 'C', text: 'Memperlemah pernyataan Mentor A.' },
      { key: 'D', text: 'Memperlemah pernyataan Mentor B.' },
      { key: 'E', text: 'Tidak relevan dengan pernyataan Mentor A maupun Mentor B.' },
    ],
    correctAnswer: 'D',
    explanation: {
      formal: [
        'Data survei secara spesifik membahas penyebab sebagian siswa rajin mengerjakan latihan soal, yakni topik yang dikemukakan Mentor B (bukan topik musik instrumental milik Mentor A).',
        'Mentor B berpendapat alasan utamanya adalah dorongan orang tua, sementara data menampilkan fakta berlawanan: sebagian siswa melakukannya atas inisiatif pribadi tanpa pernah diminta orang tua.',
        'Dengan demikian, data tersebut secara langsung memperlemah pernyataan Mentor B (Opsi D).',
      ],
      fastTrack: [
        'Cek topik data: "rajin mengerjakan latihan soal" → ini wilayah Mentor B, coret opsi Mentor A (A, C).',
        'Apakah data sejalan (dorongan orang tua) atau berlawanan (tanpa diminta)? Berlawanan → Memperlemah Mentor B (D)!',
      ],
    },
    irt: { a: 1.25, b: -0.2, c: 0.2 },
    headerQuote: 'Kalau disuruh belajar nunggu diingetin ortu, yuk pindah ke tim inisiatif pribadi!',
    footerQuote: 'Fokus ke tokoh yang topiknya sama persis dengan data survei.',
  },
  {
    id: 19,
    number: 19,
    domain: 'Penalaran Deduktif',
    subtopic: 'Kausalitas Ekosistem',
    lang: 'id',
    stimulus: {
      type: 'text',
      paragraphs: [
        'Penumpukan sampah plastik dalam jumlah besar di pesisir Teluk Biru meningkatkan pencemaran air laut. Peningkatan pencemaran air laut menyebabkan berkurangnya terumbu karang yang sehat. Meskipun relawan setempat rutin melaksanakan aksi bersih-bersih pantai, populasi ikan karang tetap merosot akibat berkurangnya terumbu karang sehat.',
      ],
    },
    stimulusNarration:
      'Penumpukan sampah plastik dalam jumlah besar di pesisir Teluk Biru meningkatkan pencemaran air laut. Peningkatan pencemaran air laut menyebabkan berkurangnya terumbu karang yang sehat. Meskipun relawan setempat rutin melaksanakan aksi bersih-bersih pantai, populasi ikan karang tetap merosot akibat berkurangnya terumbu karang sehat.',
    prompt: 'Berdasarkan informasi di atas, manakah pernyataan berikut yang BENAR?',
    options: [
      {
        key: 'A',
        text: 'Aksi bersih-bersih pantai oleh relawan menyebabkan merosotnya populasi ikan karang.',
      },
      {
        key: 'B',
        text: 'Penumpukan sampah plastik yang besar di Teluk Biru menyebabkan berkurangnya terumbu karang sehat.',
      },
      {
        key: 'C',
        text: 'Berkurangnya populasi ikan karang menjadi penyebab utama penumpukan sampah plastik di pesisir.',
      },
      {
        key: 'D',
        text: 'Pencemaran air laut baru terjadi setelah relawan berhenti membersihkan pantai.',
      },
      {
        key: 'E',
        text: 'Terumbu karang yang sehat meningkatkan jumlah sampah plastik di Teluk Biru.',
      },
    ],
    correctAnswer: 'B',
    explanation: {
      formal: [
        'Rantai sebab-akibat dalam teks: sampah plastik besar → pencemaran air meningkat → terumbu karang sehat berkurang → populasi ikan karang merosot.',
        'Berdasarkan sifat transitif kausalitas, penumpukan sampah plastik yang besar menyebabkan berkurangnya terumbu karang sehat (Opsi B).',
        'Opsi (A) keliru karena aksi bersih-bersih hanya tidak cukup menahan penurunan, bukan penyebabnya. Opsi (C) dan (E) membalik sebab-akibat. Opsi (D) mengarang fakta yang tidak ada.',
      ],
      fastTrack: [
        'Tulis panah singkat: Sampah → Pencemaran → Karang ↓ → Ikan ↓.',
        'Cari opsi yang arah panahnya ke kanan tanpa terbalik → hanya (B)!',
      ],
    },
    irt: { a: 1.05, b: -0.8, c: 0.2 },
    headerQuote: 'Jaga alur sebab-akibatmu tetap lurus, jangan kebalik kayak sandal jepit!',
    footerQuote: 'Bumi dijaga, logika diasah, SNBT 2027 siap disikat!',
  },
  {
    id: 20,
    number: 20,
    domain: 'Penalaran Deduktif',
    subtopic: 'Implikasi Bersyarat Majemuk',
    lang: 'id',
    stimulus: {
      type: 'text',
      paragraphs: [
        'Apabila siswa tidak dapat mengakses laboratorium komputer, sebagian siswa tidak menyelesaikan proyek pemrograman. Kondisi tersebut terjadi apabila teknisi sekolah mematikan jaringan utama.',
      ],
    },
    stimulusNarration:
      'Apabila siswa tidak dapat mengakses laboratorium komputer, sebagian siswa tidak menyelesaikan proyek pemrograman. Kondisi tersebut terjadi apabila teknisi sekolah mematikan jaringan utama.',
    prompt: 'Manakah simpulan berikut yang BENAR?',
    options: [
      {
        key: 'A',
        text: 'Teknisi sekolah tidak mematikan jaringan utama apabila seluruh siswa mengakses laboratorium komputer.',
      },
      {
        key: 'B',
        text: 'Sebagian siswa tidak menyelesaikan proyek pemrograman apabila teknisi sekolah mematikan jaringan utama.',
      },
      {
        key: 'C',
        text: 'Sebagian siswa tetap tidak menyelesaikan proyek pemrograman apabila teknisi tidak mematikan jaringan utama.',
      },
      {
        key: 'D',
        text: 'Jaringan utama tidak dimatikan oleh teknisi apabila sebagian siswa menyelesaikan proyek pemrograman.',
      },
      {
        key: 'E',
        text: 'Seluruh siswa menyelesaikan proyek pemrograman apabila teknisi sekolah mematikan jaringan utama.',
      },
    ],
    correctAnswer: 'B',
    explanation: {
      formal: [
        'Susun kalimat menjadi implikasi: (1) ¬Akses lab → Sebagian ¬Selesai proyek. (2) "Kondisi tersebut terjadi apabila teknisi mematikan jaringan" berarti Mati jaringan → ¬Akses lab.',
        'Dengan silogisme hipotetis diperoleh: Mati jaringan → Sebagian ¬Selesai proyek.',
        'Ditulis kembali: "Sebagian siswa tidak menyelesaikan proyek pemrograman apabila teknisi sekolah mematikan jaringan utama" (Opsi B).',
        'Opsi (A) keliru secara makna kalimat (sebenarnya kontraposisi premis 2 adalah "Jika siswa dapat mengakses lab, teknisi tidak mematikan jaringan"; namun hati-hati pada opsi A terdapat kata "seluruh" sedangkan negasi "tidak dapat mengakses" bukan "seluruh mengakses"). Opsi (C), (D), dan (E) tidak sah secara logika formal.',
      ],
      fastTrack: [
        'Tulis panah: Mati jaringan → Tak akses lab → Sebagian tak selesai.',
        'Sambungkan awal ke akhir: Mati jaringan → Sebagian tak selesai → (B)!',
      ],
    },
    irt: { a: 1.35, b: 0.1, c: 0.2 },
    headerQuote: 'Kalau jaringan mati, proyek tertunda. Kalau koneksi fokusmu putus, langsung tarik napas!',
    footerQuote: 'Fokus lagi—tinggal 10 soal menuju garis finis!',
  },
  {
    id: 21,
    number: 21,
    domain: 'Penalaran Kuantitatif',
    subtopic: 'Grafik Batang — Persentase Keuntungan',
    lang: 'id',
    stimulus: {
      type: 'grouped-bar-chart',
      title: 'Modal dan Pendapatan Toko Nusantara (Tahun ke-1 hingga ke-5)',
      intro:
        'Grafik batang berikut menunjukkan perbandingan modal usaha dan pendapatan total (dalam juta rupiah) Toko Nusantara selama lima tahun terakhir.',
      xLabel: 'Tahun ke-',
      yLabel: 'Nilai (Juta Rp)',
      yMax: 45,
      yStep: 5,
      categories: ['1', '2', '3', '4', '5'],
      series: [
        { label: 'Modal', color: '#0b1d3a', values: [10, 20, 15, 25, 30] },
        { label: 'Pendapatan', color: '#06b6d4', values: [18, 34, 30, 40, 24] },
      ],
      unitSuffix: ' jt',
    },
    stimulusNarration:
      'Grafik batang berkelompok Modal dan Pendapatan Toko Nusantara dalam juta rupiah selama 5 tahun. Tahun ke-1: modal 10 juta, pendapatan 18 juta. Tahun ke-2: modal 20 juta, pendapatan 34 juta. Tahun ke-3: modal 15 juta, pendapatan 30 juta. Tahun ke-4: modal 25 juta, pendapatan 40 juta. Tahun ke-5: modal 30 juta, pendapatan 24 juta.',
    prompt:
      'Berdasarkan grafik di atas, pada tahun keberapakah Toko Nusantara memperoleh persentase keuntungan terbesar?',
    options: [
      { key: 'A', text: 'Tahun ke-1' },
      { key: 'B', text: 'Tahun ke-2' },
      { key: 'C', text: 'Tahun ke-3' },
      { key: 'D', text: 'Tahun ke-4' },
      { key: 'E', text: 'Tahun ke-5' },
    ],
    correctAnswer: 'C',
    explanation: {
      formal: [
        'Persentase keuntungan dihitung dengan rumus: ((Pendapatan − Modal) / Modal) × 100%.',
        'Tahun ke-1: (18 − 10) / 10 × 100% = 8/10 × 100% = 80%.',
        'Tahun ke-2: (34 − 20) / 20 × 100% = 14/20 × 100% = 70%.',
        'Tahun ke-3: (30 − 15) / 15 × 100% = 15/15 × 100% = 100%.',
        'Tahun ke-4: (40 − 25) / 25 × 100% = 15/25 × 100% = 60%.',
        'Tahun ke-5: (24 − 30) / 30 × 100% = −6/30 × 100% = −20% (rugi).',
        'Persentase keuntungan terbesar diraih pada Tahun ke-3 sebesar 100% (Opsi C).',
      ],
      fastTrack: [
        'Trik super cepat: "Untung 100%" terjadi tepat saat batang Pendapatan = 2 × batang Modal!',
        'Cek mata: hanya di Tahun ke-3 batang Pendapatan (30) persis dua kali Modal (15).',
        'Tahun lain tidak ada yang mencapai dua kali lipat → langsung kunci (C)!',
      ],
    },
    irt: { a: 1.45, b: 0.35, c: 0.2 },
    headerQuote: 'Awas jebakan nominal! Untung 15 juta dari modal 15 juta jauh lebih gacor dari modal 25 juta!',
    footerQuote: 'Persentase keuntungan itu selalu dibagi MODAL, bukan dibagi pendapatan.',
  },
  {
    id: 22,
    number: 22,
    domain: 'Penalaran Kuantitatif',
    subtopic: 'Diagram Pencar — Kecepatan Terbesar',
    lang: 'id',
    stimulus: {
      type: 'scatter-plot',
      title: 'Jarak Tempuh vs Waktu Tempuh Lima Kendaraan Kurir',
      intro:
        'Diagram pencar berikut menyajikan data jarak tempuh (km) dan waktu tempuh (jam) dari lima kendaraan kurir, yaitu P, Q, R, S, dan T.',
      xLabel: 'Waktu (jam)',
      yLabel: 'Jarak (km)',
      xMax: 6,
      yMax: 260,
      xStep: 1,
      yStep: 50,
      points: [
        { label: 'P', x: 2, y: 100, color: '#1d4ed8' },
        { label: 'Q', x: 2, y: 130, color: '#06b6d4' },
        { label: 'R', x: 4, y: 240, color: '#0b1d3a' },
        { label: 'S', x: 4, y: 180, color: '#6366f1' },
        { label: 'T', x: 5, y: 150, color: '#0284c7' },
      ],
    },
    stimulusNarration:
      'Diagram pencar jarak tempuh dalam kilometer terhadap waktu tempuh dalam jam. Titik P berada pada waktu 2 jam dan jarak 100 kilometer. Titik Q pada waktu 2 jam dan jarak 130 kilometer. Titik R pada waktu 4 jam dan jarak 240 kilometer. Titik S pada waktu 4 jam dan jarak 180 kilometer. Titik T pada waktu 5 jam dan jarak 150 kilometer.',
    prompt: 'Berdasarkan grafik tersebut, kendaraan kurir yang melaju PALING CEPAT adalah ...',
    options: [
      { key: 'A', text: 'P' },
      { key: 'B', text: 'Q' },
      { key: 'C', text: 'R' },
      { key: 'D', text: 'S' },
      { key: 'E', text: 'T' },
    ],
    correctAnswer: 'B',
    explanation: {
      formal: [
        'Kecepatan rata-rata dirumuskan sebagai v = Jarak / Waktu (kemiringan garis dari titik asal (0,0) ke masing-masing titik).',
        'P: 100 / 2 = 50 km/jam.',
        'Q: 130 / 2 = 65 km/jam.',
        'R: 240 / 4 = 60 km/jam.',
        'S: 180 / 4 = 45 km/jam.',
        'T: 150 / 5 = 30 km/jam.',
        'Kendaraan dengan kecepatan terbesar adalah Q sebesar 65 km/jam (Opsi B).',
      ],
      fastTrack: [
        'Jangan ketipu titik paling tinggi (R)! Tarik garis khayal dari pojok kiri bawah (0,0) ke tiap titik.',
        'Garis paling curam jelas menuju Q (65 km/jam vs R 60 km/jam) → pilih (B)!',
      ],
    },
    irt: { a: 1.5, b: 0.45, c: 0.2 },
    headerQuote: 'Paling jauh belum tentu paling cepat—cek kemiringan garis dari titik nol!',
    footerQuote: 'Kalau Q ngebut 65 km/jam, semoga otakmu ngebut juga pas hitung cepat!',
  },
  {
    id: 23,
    number: 23,
    domain: 'Penalaran Kuantitatif',
    subtopic: 'Interpretasi Tabel Tren Data',
    lang: 'id',
    stimulus: {
      type: 'data-table',
      title: 'Perkembangan Jumlah Produksi Komoditas Hortikultura (Kabupaten Wonosobo)',
      intro:
        'Tabel berikut memuat data perkembangan produksi tiga komoditas hortikultura (dalam ton) di Kabupaten Wonosobo selama periode 2022–2025.',
      rowHeader: 'Komoditas',
      columns: ['2022', '2023', '2024', '2025'],
      unit: 'ton',
      rows: [
        { label: 'Kentang', values: [64, 61, 58, 54] },
        { label: 'Wortel', values: [52, 57, 63, 69] },
        { label: 'Kubis', values: [49, 53, 56, 61] },
      ],
    },
    stimulusNarration:
      'Tabel perkembangan produksi hortikultura dalam ton. Kentang: tahun 2022 sebesar 64, 2023 sebesar 61, 2024 sebesar 58, 2025 sebesar 54. Wortel: 2022 sebesar 52, 2023 sebesar 57, 2024 sebesar 63, 2025 sebesar 69. Kubis: 2022 sebesar 49, 2023 sebesar 53, 2024 sebesar 56, 2025 sebesar 61.',
    prompt:
      'Jika Kepala Dinas Pertanian meninjau data tersebut, saran kebijakan yang PALING TEPAT untuk disampaikan adalah ...',
    options: [
      {
        key: 'A',
        text: 'Petani kubis harus menjadi prioritas utama pemulihan karena jumlah produksinya selalu menurun setiap tahun.',
      },
      {
        key: 'B',
        text: 'Perlu peningkatan penyuluhan dan pendampingan bagi petani kentang karena tren produksinya terus mengalami penurunan.',
      },
      {
        key: 'C',
        text: 'Perlu penghentian sementara budidaya wortel karena produksinya terus merosot tajam.',
      },
      {
        key: 'D',
        text: 'Perlu evaluasi menyeluruh karena total produksi ketiga komoditas mencapai puncak tertinggi hanya pada tahun 2022.',
      },
      {
        key: 'E',
        text: 'Petani wortel harus didampingi lebih intensif karena jumlah produksinya selalu paling rendah sejak 2022.',
      },
    ],
    correctAnswer: 'B',
    explanation: {
      formal: [
        'Analisis tren per komoditas (2022 → 2025): Kentang turun konsisten (64 → 61 → 58 → 54, turun 10 ton).',
        'Wortel meningkat konsisten (52 → 57 → 63 → 69, naik 17 ton). Kubis meningkat konsisten (49 → 53 → 56 → 61, naik 12 ton).',
        'Total produksi tahunan: 2022 = 165 ton; 2023 = 171 ton; 2024 = 177 ton; 2025 = 184 ton (puncak tertinggi justru di 2025, bukan 2022).',
        'Saran berbasis data yang akurat adalah meningkatkan penyuluhan bagi petani kentang karena hanya komoditas tersebut yang terus menurun (Opsi B).',
      ],
      fastTrack: [
        'Scan kanan-kiri tiap baris tabel: Kentang ↓, Wortel ↑, Kubis ↑.',
        'Hanya kentang yang bertanda panah turun! Langsung pilih opsi yang menyarankan pendampingan kentang → (B).',
      ],
    },
    irt: { a: 1.15, b: -0.5, c: 0.2 },
    headerQuote: 'Mata elang aktif: cek siapa yang terus turun, bukan cuma lihat angka terkecil!',
    footerQuote: 'Kentang aja butuh pendampingan, masa kamu nggak butuh latihan?',
  },
  {
    id: 24,
    number: 24,
    domain: 'Penalaran Kuantitatif',
    subtopic: 'Grafik Garis — Penjumlahan Multi-Seri',
    lang: 'id',
    stimulus: {
      type: 'line-chart',
      title: 'Penjualan Harian Tas di Gerai Sentosa (Senin–Jumat)',
      intro:
        'Grafik garis berikut menampilkan jumlah penjualan (dalam unit) untuk tiga model tas — Model A, Model B, dan Model C — pada hari Senin sampai Jumat.',
      xLabel: 'Hari',
      yLabel: 'Jumlah Terjual (unit)',
      yMax: 14,
      yStep: 2,
      categories: ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat'],
      series: [
        { label: 'Model A', color: '#1d4ed8', values: [6, 7, 6, 10, 11] },
        { label: 'Model B', color: '#f97316', values: [9, 8, 10, 6, 10] },
        { label: 'Model C', color: '#06b6d4', values: [11, 11, 10, 12, 6] },
      ],
    },
    stimulusNarration:
      'Grafik garis penjualan tiga model tas di Gerai Sentosa. Senin: Model A 6, Model B 9, Model C 11. Selasa: Model A 7, Model B 8, Model C 11. Rabu: Model A 6, Model B 10, Model C 10. Kamis: Model A 10, Model B 6, Model C 12. Jumat: Model A 11, Model B 10, Model C 6.',
    prompt: 'Berdasarkan grafik di atas, total penjualan tas TERBANYAK terjadi pada hari ...',
    options: [
      { key: 'A', text: 'Senin' },
      { key: 'B', text: 'Selasa' },
      { key: 'C', text: 'Rabu' },
      { key: 'D', text: 'Kamis' },
      { key: 'E', text: 'Jumat' },
    ],
    correctAnswer: 'D',
    explanation: {
      formal: [
        'Hitung jumlah penjualan ketiga model untuk setiap hari:',
        'Senin: 6 + 9 + 11 = 26 unit.',
        'Selasa: 7 + 8 + 11 = 26 unit.',
        'Rabu: 6 + 10 + 10 = 26 unit.',
        'Kamis: 10 + 6 + 12 = 28 unit.',
        'Jumat: 11 + 10 + 6 = 27 unit.',
        'Total penjualan tas tertinggi terjadi pada hari Kamis sebanyak 28 unit (Opsi D).',
      ],
      fastTrack: [
        'Bandingkan tiap kolom vertikal dengan angka jangkar 26: Senin–Rabu semua pas 26.',
        'Kamis menembus puncak tertinggi (10 + 6 + 12 = 28), Jumat 27. Kunci cepat: Kamis (D)!',
      ],
    },
    irt: { a: 1.25, b: -0.15, c: 0.2 },
    headerQuote: 'Jumlahkan per kolom vertikal dengan teliti—selisih 1 unit bisa ganti jawaban!',
    footerQuote: 'Semoga semangatmu tiap hari nggak turun kayak Model C pas hari Jumat.',
  },
  {
    id: 25,
    number: 25,
    domain: 'Penalaran Kuantitatif',
    subtopic: 'Pertumbuhan Eksponensial',
    lang: 'id',
    stimulus: {
      type: 'text',
      paragraphs: [
        'Jumlah penduduk di Kecamatan Timur berlipat menjadi dua kali lipat setiap 8 tahun. Pada tahun 2000, jumlah penduduk kecamatan tersebut adalah 6.000 jiwa.',
      ],
    },
    stimulusNarration:
      'Jumlah penduduk di Kecamatan Timur berlipat menjadi dua kali lipat setiap 8 tahun. Pada tahun 2000, jumlah penduduk kecamatan tersebut adalah 6.000 jiwa.',
    prompt:
      'Pada tahun berapakah jumlah penduduk Kecamatan Timur mulai MELEBIHI 300.000 jiwa?',
    options: [
      { key: 'A', text: '2032' },
      { key: 'B', text: '2040' },
      { key: 'C', text: '2044' },
      { key: 'D', text: '2048' },
      { key: 'E', text: '2056' },
    ],
    correctAnswer: 'D',
    explanation: {
      formal: [
        'Model pertumbuhan: P(n) = 6.000 × 2^n, dengan n menyatakan banyaknya periode 8 tahun sejak tahun 2000.',
        'n = 0 (2000): 6.000 jiwa.',
        'n = 1 (2008): 12.000 jiwa.',
        'n = 2 (2016): 24.000 jiwa.',
        'n = 3 (2024): 48.000 jiwa.',
        'n = 4 (2032): 96.000 jiwa.',
        'n = 5 (2040): 192.000 jiwa (belum melebihi 300.000).',
        'n = 6 (2048): 384.000 jiwa (mulai melebihi 300.000).',
        'Jadi, jumlah penduduk mulai melebihi 300.000 jiwa pada tahun 2048 (Opsi D).',
      ],
      fastTrack: [
        'Sederhanakan nolnya: 6 × 2^n > 300 ⇒ 2^n > 50.',
        'Hafal pangkat 2: 2^5 = 32 (belum), 2^6 = 64 (sudah!).',
        'Tahun = 2000 + (6 × 8) = 2048 → (D)!',
      ],
    },
    irt: { a: 1.4, b: 0.2, c: 0.2 },
    headerQuote: 'Kalau motivasi belajarmu ikut 2 kali lipat tiap minggu, dijamin tembus PTN!',
    footerQuote: 'Coret tiga nol di belakang bikin hitungan jauh lebih enteng.',
  },
  {
    id: 26,
    number: 26,
    domain: 'Penalaran Kuantitatif',
    subtopic: 'Optimasi Pembelian Paket',
    lang: 'id',
    stimulus: {
      type: 'text',
      paragraphs: [
        'Raka membawa uang sebesar Rp138.000 untuk membeli susu kotak di koperasi. Harga susu kotak yang tersedia adalah Rp54.000 untuk paket besar (isi 24 kotak), Rp15.000 untuk paket sedang (isi 6 kotak), dan Rp3.000 untuk pembelian eceran (1 kotak).',
      ],
    },
    stimulusNarration:
      'Raka membawa uang sebesar 138.000 rupiah untuk membeli susu kotak di koperasi. Harga susu kotak adalah 54.000 rupiah untuk paket besar isi 24 kotak, 15.000 rupiah untuk paket sedang isi 6 kotak, dan 3.000 rupiah untuk eceran 1 kotak.',
    prompt: 'Berapakah jumlah susu kotak MAKSIMUM yang dapat dibeli oleh Raka?',
    options: [
      { key: 'A', text: '54 kotak' },
      { key: 'B', text: '56 kotak' },
      { key: 'C', text: '58 kotak' },
      { key: 'D', text: '60 kotak' },
      { key: 'E', text: '62 kotak' },
    ],
    correctAnswer: 'D',
    explanation: {
      formal: [
        'Hitung harga per kotak untuk setiap pilihan kemasan:',
        'Paket besar: Rp54.000 / 24 = Rp2.250 per kotak (paling hemat).',
        'Paket sedang: Rp15.000 / 6 = Rp2.500 per kotak.',
        'Eceran: Rp3.000 per kotak (paling mahal).',
        'Maksimalkan paket besar terlebih dahulu: 2 paket besar = 2 × Rp54.000 = Rp108.000 (memperoleh 48 kotak).',
        'Sisa uang: Rp138.000 − Rp108.000 = Rp30.000.',
        'Gunakan sisa uang untuk paket sedang: 2 paket sedang = 2 × Rp15.000 = Rp30.000 (memperoleh 12 kotak), sisa Rp0.',
        'Total maksimum = 48 + 12 = 60 kotak (Opsi D).',
      ],
      fastTrack: [
        'Selalu borong kemasan yang harga satuannya paling murah dulu (24 kotak).',
        '138k − 108k (48 kotak) = 30k → pas buat 2 paket isi 6 (12 kotak).',
        '48 + 12 = 60 kotak → langsung sikat (D)!',
      ],
    },
    irt: { a: 1.45, b: 0.4, c: 0.2 },
    headerQuote: 'Mental anak kos teruji di sini: cari harga per kotak paling murah!',
    footerQuote: 'Kalau uangnya pas Rp0 sisa, itu tandanya sudah paling maksimal.',
  },
  {
    id: 27,
    number: 27,
    domain: 'Penalaran Kuantitatif',
    subtopic: 'Perbandingan Tiga Komponen',
    lang: 'id',
    stimulus: {
      type: 'text',
      paragraphs: [
        'Chef Laras akan meracik 18 liter minuman sirup pandan rempah. Perbandingan volume air pandan, susu evaporasi, dan gula cair yang digunakan berturut-turut adalah 7 : 5 : 3.',
      ],
    },
    stimulusNarration:
      'Chef Laras akan meracik 18 liter minuman sirup pandan rempah. Perbandingan volume air pandan, susu evaporasi, dan gula cair yang digunakan berturut-turut adalah 7 banding 5 banding 3.',
    prompt: 'Berapa liter susu evaporasi yang dibutuhkan Chef Laras?',
    options: [
      { key: 'A', text: '4,8 liter' },
      { key: 'B', text: '5,4 liter' },
      { key: 'C', text: '6,0 liter' },
      { key: 'D', text: '6,6 liter' },
      { key: 'E', text: '7,2 liter' },
    ],
    correctAnswer: 'C',
    explanation: {
      formal: [
        'Total bagian perbandingan = 7 + 5 + 3 = 15 bagian.',
        'Bagian susu evaporasi = 5 bagian dari total 15 bagian.',
        'Volume susu evaporasi = (5 / 15) × 18 liter = (1 / 3) × 18 liter = 6,0 liter.',
        'Sebagai verifikasi: air pandan = 7 × 1,2 = 8,4 L; susu evaporasi = 5 × 1,2 = 6,0 L; gula cair = 3 × 1,2 = 3,6 L. Total = 8,4 + 6,0 + 3,6 = 18,0 L.',
      ],
      fastTrack: [
        'Perhatikan rasio tengah: 5 dari total 15 → persis 1/3 bagian!',
        '1/3 dari 18 liter = 6,0 liter → (C)! Tanpa perlu hitung desimal sama sekali!',
      ],
    },
    irt: { a: 1.1, b: -0.55, c: 0.2 },
    headerQuote: 'Minuman segar udah kebayang, tapi jangan lupa jaga rasio fokusmu!',
    footerQuote: 'Kalau 5/15 langsung kelihatan 1/3, waktumu hemat banyak!',
  },
  {
    id: 28,
    number: 28,
    domain: 'Penalaran Kuantitatif',
    subtopic: 'Pecahan Bertingkat dari Sisa',
    lang: 'id',
    stimulus: {
      type: 'text',
      paragraphs: [
        'Fajar berkendara menuju rumah pamannya. Dalam perjalanan tersebut, ia beristirahat pertama kali setelah menempuh 1/4 dari total jarak perjalanan. Selanjutnya, ia kembali melaju sejauh 2/5 dari jarak yang tersisa antara titik istirahat pertama dan tujuan, lalu beristirahat kedua kali. Setelah istirahat kedua, Fajar masih menempuh 270 km hingga tiba di rumah pamannya.',
      ],
    },
    stimulusNarration:
      'Fajar berkendara menuju rumah pamannya. Ia beristirahat pertama kali setelah menempuh 1 per 4 dari total jarak perjalanan. Selanjutnya, ia kembali melaju sejauh 2 per 5 dari jarak yang tersisa antara titik istirahat pertama dan tujuan, lalu beristirahat kedua kali. Setelah istirahat kedua, Fajar masih menempuh 270 kilometer hingga tiba di rumah pamannya.',
    prompt: 'Berapakah jarak total perjalanan Fajar hingga sampai di rumah pamannya?',
    options: [
      { key: 'A', text: '450 km' },
      { key: 'B', text: '540 km' },
      { key: 'C', text: '600 km' },
      { key: 'D', text: '675 km' },
      { key: 'E', text: '720 km' },
    ],
    correctAnswer: 'C',
    explanation: {
      formal: [
        'Misalkan total jarak perjalanan adalah S km.',
        'Setelah menempuh 1/4 dari S, sisa jarak pertama adalah: 1 − 1/4 = 3/4 dari S.',
        'Tahap kedua menempuh 2/5 dari sisa tersebut, sehingga sisa akhir yang belum ditempuh adalah: (1 − 2/5) × (3/4)S = (3/5) × (3/4)S = (9/20)S.',
        'Diketahui sisa akhir = 270 km, sehingga (9/20)S = 270.',
        'S = 270 × 20 / 9 = 30 × 20 = 600 km.',
        'Uji balik: 1/4 × 600 = 150 km (sisa 450 km); 2/5 × 450 = 180 km (sisa 270 km). Tepat!',
      ],
      fastTrack: [
        'Kerjakan MUNDUR dari belakang! Sisa 270 km itu adalah 3/5 bagian sebelum istirahat ke-2.',
        'Jadi jarak sebelum istirahat ke-2 = 270 × 5/3 = 450 km.',
        'Angka 450 km adalah 3/4 bagian dari total → Total = 450 × 4/3 = 600 km → (C)!',
      ],
    },
    irt: { a: 1.55, b: 0.7, c: 0.2 },
    headerQuote: 'Mundur dari sisa akhir sering jauh lebih ngebut daripada bikin persamaan X!',
    footerQuote: 'Ingat frasa "dari jarak yang tersisa"—jangan dikali total awal!',
  },
  {
    id: 29,
    number: 29,
    domain: 'Penalaran Kuantitatif',
    subtopic: 'Perbandingan Desimal & Pecahan',
    lang: 'id',
    stimulus: {
      type: 'text',
      paragraphs: [
        'Perhatikan bentuk perkalian bilangan desimal dan pecahan berikut: 0,84 × 5/12.',
      ],
    },
    stimulusNarration:
      'Perhatikan bentuk perkalian bilangan desimal dan pecahan berikut: 0,84 dikali 5 per 12.',
    prompt: 'Bilangan yang nilainya LEBIH KECIL dari 0,84 × 5/12 adalah ...',
    options: [
      { key: 'A', text: '0,42 × 10/12' },
      { key: 'B', text: '0,42 × 12/12' },
      { key: 'C', text: '0,84 × 10/24' },
      { key: 'D', text: '0,84 × 9/24' },
      { key: 'E', text: '0,84 × 11/24' },
    ],
    correctAnswer: 'D',
    explanation: {
      formal: [
        'Sederhanakan nilai acuan: 0,84 × 5/12 = 0,84 × 10/24 = 0,35.',
        'Opsi (A): 0,42 × 10/12 = (0,84 / 2) × (2 × 5/12) = 0,84 × 5/12 = 0,35 (sama besar).',
        'Opsi (B): 0,42 × 12/12 = 0,42 > 0,35 (lebih besar).',
        'Opsi (C): 0,84 × 10/24 = 0,84 × 5/12 = 0,35 (sama besar).',
        'Opsi (D): 0,84 × 9/24 = 0,315 < 0,35 (LEBIH KECIL).',
        'Opsi (E): 0,84 × 11/24 = 0,385 > 0,35 (lebih besar).',
        'Jadi, jawaban yang tepat adalah (D).',
      ],
      fastTrack: [
        'Jangan hitung desimal panjang! Ubah acuan jadi penyebut 24: 0,84 × 10/24.',
        'Bandingkan pembilangnya saja pada (C), (D), (E): yang di bawah 10 cuma 9/24 → langsung sikat (D)!',
      ],
    },
    irt: { a: 1.45, b: 0.3, c: 0.2 },
    headerQuote: 'Kalau bisa dibandingkan tanpa dikali penuh, ngapain capek-capek cakar kertas?',
    footerQuote: 'Satu langkah lagi menuju garis finis—selesaikan dengan elegan!',
  },
  {
    id: 30,
    number: 30,
    domain: 'Penalaran Kuantitatif',
    subtopic: 'Pola Bilangan Larik Ganda',
    lang: 'id',
    stimulus: {
      type: 'text',
      paragraphs: [
        'Sebuah taman bacaan mencatat jumlah pengunjung harian dari hari pertama hingga hari keenam secara berturut-turut sebagai berikut: 5, 14, 11, 26, 17, 38.',
      ],
    },
    stimulusNarration:
      'Sebuah taman bacaan mencatat jumlah pengunjung harian dari hari pertama hingga hari keenam secara berturut-turut sebagai berikut: 5, 14, 11, 26, 17, 38.',
    prompt:
      'Jika pola peningkatan jumlah pengunjung bersifat konstan, berapakah jumlah pengunjung pada hari kedelapan?',
    options: [
      { key: 'A', text: '44 orang' },
      { key: 'B', text: '46 orang' },
      { key: 'C', text: '50 orang' },
      { key: 'D', text: '54 orang' },
      { key: 'E', text: '58 orang' },
    ],
    correctAnswer: 'C',
    explanation: {
      formal: [
        'Perhatikan bahwa barisan membentuk dua pola selang-seling (larik ganjil dan larik genap):',
        'Suku ganjil (hari ke-1, 3, 5, 7): 5, 11, 17, … bertambah konstan +6 setiap langkah, sehingga hari ke-7 = 17 + 6 = 23.',
        'Suku genap (hari ke-2, 4, 6, 8): 14, 26, 38, … bertambah konstan +12 setiap langkah, sehingga hari ke-8 = 38 + 12 = 50.',
        'Jadi, jumlah pengunjung pada hari kedelapan adalah 50 orang (Opsi C).',
      ],
      fastTrack: [
        'Mau cari hari ke-8 (genap)? Abaikan angka ganjil, fokus saja ke lompatan genap: 14 → 26 → 38.',
        'Selisih selalu +12. Jadi 38 + 12 = 50 → (C)! Cepat, tepat, anti-pusing!',
      ],
    },
    irt: { a: 1.5, b: 0.6, c: 0.2 },
    headerQuote: 'Soal terakhir! Gaspol pakai lompatan pola biar nutup try out dengan senyum!',
    footerQuote: 'Selamat sudah berjuang sampai nomor 30—kamu layak dapat skor gacor!',
  },
];
