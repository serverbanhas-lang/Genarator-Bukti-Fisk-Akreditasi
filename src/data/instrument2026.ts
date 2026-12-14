import {
  InstrumentButir,
  InstrumentKomponen,
  MadrasahProfile,
  Butir44Data,
} from '../types/accreditation';

export const DEFAULT_MADRASAH_PROFILE: MadrasahProfile = {
  jenjang: 'MA',
  status: 'Swasta',
  namaMadrasah: 'MAS BANU HASYIM',
  namaYayasan: 'Yayasan Banu Hasyim',
  nsm: '131235150045',
  npsn: '20584112',
  alamat: 'Jl. Pendidikan Madrasah No. 14',
  kabupatenKota: 'Kabupaten Sidoarjo',
  provinsi: 'Jawa Timur',
  telepon: '(031) 8964-2104',
  email: 'tatausaha@masbanuhasyim.sch.id',
  website: 'https://masbanuhasyim.sch.id',
  kepalaMadrasah: 'Drs. H. Wahyu Hadi Pramono',
  nipKepala: '-',
  ketuaTimAkreditasi: 'Usman Karim Khan',
  tahunPelajaran: '2026/2027',
};

export const DEFAULT_BUTIR_44: Butir44Data = {
  namaKelompokTarget: 'Murid Kelas Sasaran (Kelas 4–6 / Fase Terkait Periode Berjalan)',
  totalMuridPeriode: 160,
  jumlahMuridUnikDenganBukti: 124,
  rincianKategori: {
    a_partisipasiAjang: 68,
    b_keterampilanNonakademik: 92,
    c_karyaInisiatif: 54,
    d_kontribusiSosial: 88,
    e_tanggungJawabOrganisasi: 46,
    f_penghargaan: 29,
  },
  periodeData: 'Tahun Pelajaran 2025/2026 – 2026/2027',
  catatanVerifikasi:
    'Setiap murid dihitung tepat 1 (satu) kali meskipun memiliki lebih dari satu jenis bukti pada kriteria (a)–(f). Kemenangan lomba tidak diwajibkan sebagai syarat.',
};

export const INSTRUMENT_KOMPONEN: InstrumentKomponen[] = [
  {
    id: 1,
    kode: 'Komponen 1',
    judul: 'Proses Pembelajaran oleh Peserta Didik',
    deskripsi:
      'Pendampingan sosial-emosional, pengelolaan kelas, fasilitasi penalaran, asesmen formatif-sumatif, penguatan iman & akhlak, serta kecakapan komunikasi dan teknologi sehat.',
  },
  {
    id: 2,
    kode: 'Komponen 2',
    judul: 'Kepemimpinan dalam Pengelolaan Satuan Pendidikan',
    deskripsi:
      'Perumusan visi-misi, pengembangan kurikulum madrasah, supervisi & kesejahteraan PTK, pembiayaan transparan, sarpras inklusif, kemitraan, dan budaya refleksi SPMI.',
  },
  {
    id: 3,
    kode: 'Komponen 3',
    judul: 'Lingkungan dan Budaya Belajar yang Berkualitas',
    deskripsi:
      'Budaya menghargai perbedaan, layanan inklusif, pelindungan murid & disiplin positif, kesejahteraan psikologis BK, keselamatan & simulasi bencana, serta budaya hidup sehat & UKS.',
  },
  {
    id: 4,
    kode: 'Komponen 4',
    judul: 'Capaian Kompetensi Pembelajaran Murid',
    deskripsi:
      'Capaian literasi, capaian numerasi, perkembangan 8 dimensi karakter dalam laporan asesmen, serta partisipasi dan capaian nonakademik murid.',
  },
];

export const INSTRUMENT_BUTIR: InstrumentButir[] = [
  // KOMPONEN 1
  {
    id: '1.1',
    komponenId: 1,
    kode: 'Butir 1.1',
    judul: 'Pendampingan Pribadi & Sosial',
    ringkasan:
      'Pendidik membangun interaksi yang setara, aman, responsif terhadap kebutuhan sosial emosional murid, serta membimbing pengelolaan emosi dan relasi sebaya.',
    kriteria: [
      {
        kode: '1.1.1',
        judul: 'Interaksi setara, aman, & menghargai identitas',
        deskripsi:
          'Guru membangun interaksi kelas yang setara, aman secara psikologis, dan menghargai identitas latar belakang setiap murid.',
      },
      {
        kode: '1.1.2',
        judul: 'Respons kebutuhan sosial emosional',
        deskripsi:
          'Pendidik merespons kebutuhan sosial emosional murid terkait relasi sebaya, dinamika keluarga, interaksi digital, dan tekanan belajar.',
      },
      {
        kode: '1.1.3',
        judul: 'Penguatan keyakinan & motivasi diri',
        deskripsi:
          'Guru memberikan penguatan keyakinan diri (self-efficacy) dan motivasi belajar yang membangun kepercayaan diri murid.',
      },
      {
        kode: '1.1.4',
        judul: 'Bimbingan pengelolaan emosi & pengambilan keputusan',
        deskripsi:
          'Murid dibimbing mengenali, mengelola emosi secara sehat, dan mengambil keputusan yang bertanggung jawab.',
      },
      {
        kode: '1.1.5',
        judul: 'Relasi sebaya saling menghargai',
        deskripsi:
          'Lingkungan belajar menumbuhkan relasi antarmurid yang saling menghargai, suportif, dan bebas dari perundungan.',
      },
    ],
    dokumenDisarankan: [
      {
        kategori: 'Modul/Jurnal',
        judul: 'Jurnal Pendampingan Sosial-Emosional Guru Wali / Mapel',
        deskripsiSingkat: 'Catatan rutin respons kebutuhan sosial-emosional murid di kelas dan ruang digital.',
      },
      {
        kategori: 'Program Kerja',
        judul: 'Program Penguatan Relasi Sebaya & Kompetensi Sosial Emosional (KSE)',
        deskripsiSingkat: 'Rencana kegiatan pembiasaan kelas untuk regulasi emosi dan empati sebaya.',
      },
      {
        kategori: 'SOP',
        judul: 'SOP Pendampingan Pribadi dan Komunikasi Empatik di Madrasah',
        deskripsiSingkat: 'Prosedur guru dalam merespons kendala belajar, keluarga, atau dinamika sebaya murid.',
      },
    ],
  },
  {
    id: '1.2',
    komponenId: 1,
    kode: 'Butir 1.2',
    judul: 'Kesepakatan & Pengelolaan Kelas',
    ringkasan:
      'Pengelolaan kelas partisipatif melalui kesepakatan kelas, penerapan aturan yang adil, pembimbingan pengaturan diri, serta penataan waktu, ruang, dan kelompok.',
    kriteria: [
      {
        kode: '1.2.1',
        judul: 'Pelibatan murid menyusun kesepakatan kelas',
        deskripsi:
          'Guru melibatkan murid secara aktif dalam merumuskan dan menyepakati aturan/kesepakatan kelas di awal tahun atau semester.',
      },
      {
        kode: '1.2.2',
        judul: 'Penerapan kesepakatan secara adil',
        deskripsi:
          'Kesepakatan kelas diterapkan secara konsisten, adil, dan tidak diskriminatif oleh seluruh warga kelas.',
      },
      {
        kode: '1.2.3',
        judul: 'Bimbingan pengaturan diri (self-regulation)',
        deskripsi:
          'Pendidik membimbing murid melakukan pengaturan diri dalam menjaga fokus belajar dan tanggung jawab bersama.',
      },
      {
        kode: '1.2.4',
        judul: 'Pengelolaan waktu, ruang, alur, & kelompok',
        deskripsi:
          'Pengelolaan alokasi waktu, tata letak ruang kelas, alur aktivitas, dan pengelompokan belajar berlangsung efektif dan fleksibel.',
      },
      {
        kode: '1.2.5',
        judul: 'Suasana belajar aman & nyaman',
        deskripsi:
          'Tercipta suasana belajar yang kondusif, tertib, aman secara fisik-psikis, dan nyaman bagi seluruh murid.',
      },
    ],
    dokumenDisarankan: [
      {
        kategori: 'Berita Acara',
        judul: 'Berita Acara & Naskah Kesepakatan Kelas Partisipatif',
        deskripsiSingkat: 'Rekaman musyawarah penyusunan kesepakatan kelas beserta daftar tanda tangan murid.',
      },
      {
        kategori: 'Modul/Jurnal',
        judul: 'Jurnal Pengelolaan Kelas & Pengaturan Kelompok Belajar',
        deskripsiSingkat: 'Dokumentasi variasi tata ruang, alur pembelajaran, dan refleksi ketertiban kelas.',
      },
      {
        kategori: 'SOP',
        judul: 'SOP Tata Kelola Ruang Belajar dan Kesepakatan Kelas',
        deskripsiSingkat: 'Panduan standar penegakan kesepakatan kelas secara dialogis dan adil.',
      },
    ],
  },
  {
    id: '1.3',
    komponenId: 1,
    kode: 'Butir 1.3',
    judul: 'Fasilitasi Pembelajaran & Penalaran',
    ringkasan:
      'Pembelajaran berdiferensiasi selaras CP dan asesmen awal untuk mendorong eksplorasi informasi, pengujian gagasan, penalaran berbasis bukti, dan pemecahan masalah nyata.',
    kriteria: [
      {
        kode: '1.3.1',
        judul: 'Tujuan selaras CP & asesmen awal',
        deskripsi:
          'Tujuan pembelajaran dirumuskan selaras dengan Capaian Pembelajaran (CP) dan hasil asesmen awal kesiapan murid.',
      },
      {
        kode: '1.3.2',
        judul: 'Penyesuaian strategi, bahan, & media digital-nondigital',
        deskripsi:
          'Guru menyesuaikan strategi mengajar, bahan ajar, serta perpaduan media digital dan nondigital sesuai kebutuhan murid.',
      },
      {
        kode: '1.3.3',
        judul: 'Eksplorasi informasi & pengujian gagasan',
        deskripsi:
          'Murid difasilitasi untuk mengeksplorasi beragam sumber informasi serta menguji dan membandingkan gagasan secara aktif.',
      },
      {
        kode: '1.3.4',
        judul: 'Penalaran berbasis data & bukti',
        deskripsi:
          'Proses pembelajaran melatih murid menyusun argumen dan kesimpulan berdasarkan data, fakta, serta bukti yang dapat dipertanggungjawabkan.',
      },
      {
        kode: '1.3.5',
        judul: 'Pemecahan masalah kehidupan nyata',
        deskripsi:
          'Aktivitas belajar mengaitkan materi pelajaran dengan pemecahan masalah kontekstual dalam kehidupan nyata murid.',
      },
      {
        kode: '1.3.6',
        judul: 'Refleksi pembelajaran oleh murid',
        deskripsi:
          'Guru menyediakan ruang dan panduan rutin bagi murid untuk merefleksikan proses, pemahaman, dan tantangan belajarnya.',
      },
    ],
    dokumenDisarankan: [
      {
        kategori: 'Modul/Jurnal',
        judul: 'Modul Ajar Berdiferensiasi Berbasis Penalaran & Konteks Nyata',
        deskripsiSingkat: 'Perangkat ajar lengkap memuat asesmen awal, strategi media digital-nondigital, dan lembar refleksi murid.',
      },
      {
        kategori: 'Tabel Rekap',
        judul: 'Rekap Pemetaan Asesmen Awal & Penyesuaian Strategi Belajar',
        deskripsiSingkat: 'Matriks hasil diagnosis awal per kelas dan tindak lanjut diferensiasi bahan ajar.',
      },
    ],
  },
  {
    id: '1.4',
    komponenId: 1,
    kode: 'Butir 1.4',
    judul: 'Asesmen Formatif, Sumatif & Umpan Balik',
    ringkasan:
      'Pelaksanaan asesmen formatif dan sumatif beragam teknik, umpan balik konstruktif, asesmen diri/antarteman, pelaporan ke orang tua, serta perbaikan perangkat ajar.',
    kriteria: [
      {
        kode: '1.4.1',
        judul: 'Asesmen formatif awal & selama proses',
        deskripsi:
          'Guru melaksanakan asesmen formatif di awal dan sepanjang proses pembelajaran untuk memantau kemajuan belajar murid.',
      },
      {
        kode: '1.4.2',
        judul: 'Ragam teknik asesmen sumatif',
        deskripsi:
          'Asesmen sumatif menggunakan beragam teknik (proyek, unjuk kerja, portofolio, tes tertulis/lisan) sesuai karakteristik kompetensi.',
      },
      {
        kode: '1.4.3',
        judul: 'Umpan balik kemajuan belajar',
        deskripsi:
          'Murid menerima umpan balik yang spesifik, membangun, dan tepat waktu atas capaian serta hal yang perlu ditingkatkan.',
      },
      {
        kode: '1.4.4',
        judul: 'Perbaikan perangkat berdasarkan hasil asesmen',
        deskripsi:
          'Guru menggunakan data hasil asesmen untuk merevisi dan menyempurnakan perangkat serta strategi pembelajaran berikutnya.',
      },
      {
        kode: '1.4.5',
        judul: 'Komunikasi hasil asesmen ke orang tua/wali',
        deskripsi:
          'Hasil kemajuan belajar dan kebutuhan pendampingan murid dikomunikasikan secara berkala dan jelas kepada orang tua/wali.',
      },
      {
        kode: '1.4.6',
        judul: 'Tindak lanjut penguatan & pengayaan',
        deskripsi:
          'Tersedia program tindak lanjut terstruktur berupa penguatan (remedial) bagi murid yang belum tuntas dan pengayaan bagi murid yang melampaui target.',
      },
      {
        kode: '1.4.7',
        judul: 'Asesmen diri & antarteman',
        deskripsi:
          'Murid dilibatkan dalam asesmen diri (self-assessment) dan asesmen antarteman (peer-assessment) menggunakan rubrik yang dipahami.',
      },
      {
        kode: '1.4.8',
        judul: 'Refleksi perencanaan oleh guru',
        deskripsi:
          'Guru melakukan refleksi tertulis terhadap efektivitas perencanaan, instrumen asesmen, dan ketuntasan belajar kelas.',
      },
    ],
    dokumenDisarankan: [
      {
        kategori: 'Tabel Rekap',
        judul: 'Rekap Analisis Hasil Asesmen, Penguatan & Pengayaan',
        deskripsiSingkat: 'Daftar analisis ketuntasan formatif-sumatif beserta rencana tindak lanjut per murid.',
      },
      {
        kategori: 'Modul/Jurnal',
        judul: 'Jurnal Refleksi Guru & Rubrik Asesmen Diri/Antarteman',
        deskripsiSingkat: 'Instrumen rubrik asesmen sejawat serta catatan revisi modul ajar berbasis data asesmen.',
      },
      {
        kategori: 'Berita Acara',
        judul: 'Laporan & Berita Acara Komunikasi Hasil Belajar ke Orang Tua/Wali',
        deskripsiSingkat: 'Dokumentasi pertemuan wali murid dan penyampaian progres akademik-karakter.',
      },
    ],
  },
  {
    id: '1.5',
    komponenId: 1,
    kode: 'Butir 1.5',
    judul: 'Penguatan Iman, Akhlak, Integritas & Kewargaan',
    ringkasan:
      'Internalisasi nilai keimanan, keteladanan integritas pendidik, penghormatan perbedaan, wawasan kebinekaan, partisipasi sosial lintas keyakinan, dan dialog refleksi nilai.',
    kriteria: [
      {
        kode: '1.5.1',
        judul: 'Pemahaman nilai iman, takwa, & akhlak',
        deskripsi:
          'Pembelajaran memfasilitasi pemahaman mendalam dan pengamalan nilai keimanan, ketakwaan, serta akhlak mulia sesuai agama murid.',
      },
      {
        kode: '1.5.2',
        judul: 'Keteladanan integritas & kejujuran guru',
        deskripsi:
          'Pendidik menunjukkan keteladanan nyata dalam integritas, kejujuran akademik, kedisiplinan, dan keadilan.',
      },
      {
        kode: '1.5.3',
        judul: 'Menghormati perbedaan agama, gender, budaya, & sosial',
        deskripsi:
          'Proses belajar membiasakan murid menghargai keberagaman agama, gender, budaya, dan latar belakang sosial ekonomi.',
      },
      {
        kode: '1.5.4',
        judul: 'Pemahaman kewargaan & kebinekaan',
        deskripsi:
          'Murid memahami nilai kewargaan, Pancasila, moderasi beragama, serta tanggung jawab sebagai warga negara yang majemuk.',
      },
      {
        kode: '1.5.5',
        judul: 'Partisipasi sosial lintas agama/keyakinan',
        deskripsi:
          'Satuan pendidikan memfasilitasi kegiatan partisipasi sosial dan kemanusiaan yang inklusif lintas latar belakang atau keyakinan.',
      },
      {
        kode: '1.5.6',
        judul: 'Dialog refleksi nilai',
        deskripsi:
          'Tersedia ruang dialog reflektif bagi murid untuk mendiskusikan dilema moral, etika, dan penerapan nilai kebaikan dalam keseharian.',
      },
    ],
    dokumenDisarankan: [
      {
        kategori: 'Program Kerja',
        judul: 'Program Pembiasaan Akhlak Mulia, Moderasi Beragama & Bakti Sosial',
        deskripsiSingkat: 'Agenda tahunan penguatan iman, integritas, dan partisipasi sosial kemasyarakatan murid.',
      },
      {
        kategori: 'Modul/Jurnal',
        judul: 'Jurnal Dialog Refleksi Nilai & Integritas Kelas',
        deskripsiSingkat: 'Panduan diskusi reflektif dan rekam jejak pembiasaan kejujuran serta toleransi.',
      },
    ],
  },
  {
    id: '1.6',
    komponenId: 1,
    kode: 'Butir 1.6',
    judul: 'Komunikasi, Kolaborasi, Kreativitas & Teknologi Sehat',
    ringkasan:
      'Pengembangan kecakapan komunikasi beretika, kolaborasi kelompok beragam, inovasi karya, kebiasaan sehat, literasi digital aman, kemandirian, dan kesiapan jenjang lanjut.',
    kriteria: [
      {
        kode: '1.6.1',
        judul: 'Komunikasi lisan, tulisan, & multimodal beretika',
        deskripsi:
          'Murid dilatih berkomunikasi secara efektif melalui lisan, tulisan, dan media multimodal dengan menjunjung etika dan kesantunan.',
      },
      {
        kode: '1.6.2',
        judul: 'Kerja sama kelompok beragam merespons isu sosial/lingkungan',
        deskripsi:
          'Murid berkolaborasi dalam kelompok heterogen untuk merancang respons atas isu sosial atau pelestarian lingkungan sekitar.',
      },
      {
        kode: '1.6.3',
        judul: 'Karya kreatif & inovatif',
        deskripsi:
          'Pembelajaran mendorong murid menghasilkan gagasan orisinal, produk, atau karya kreatif dan inovatif.',
      },
      {
        kode: '1.6.4',
        judul: 'Kebiasaan hidup sehat',
        deskripsi:
          'Kegiatan belajar dan budaya kelas mengintegrasikan kebiasaan hidup bersih, sehat, dan menjaga kebugaran.',
      },
      {
        kode: '1.6.5',
        judul: 'Penggunaan teknologi sehat, aman, & bertanggung jawab',
        deskripsi:
          'Murid dibimbing memanfaatkan perangkat digital dan internet secara sehat, aman dari risiko siber, dan bertanggung jawab secara etis.',
      },
      {
        kode: '1.6.6',
        judul: 'Kemandirian belajar',
        deskripsi:
          'Pendidik menumbuhkan kemandirian murid dalam merencanakan target belajar, mencari sumber, dan mengevaluasi tugasnya.',
      },
      {
        kode: '1.6.7',
        judul: 'Keterhubungan intra, ko, & ekstra untuk kesiapan lanjut',
        deskripsi:
          'Pembelajaran intrakurikuler, kokurikuler (P5RA), dan ekstrakurikuler terhubung untuk menyiapkan murid ke jenjang menengah/lanjut.',
      },
    ],
    dokumenDisarankan: [
      {
        kategori: 'Program Kerja',
        judul: 'Program Kokurikuler & Ekstrakurikuler Terintegrasi Kecakapan Abad 21',
        deskripsiSingkat: 'Rancangan proyek kolaborasi sosial-lingkungan, karya kreatif, dan kesiapan studi lanjut.',
      },
      {
        kategori: 'SOP',
        judul: 'SOP Pemanfaatan Teknologi Digital Aman dan Etika Siber Madrasah',
        deskripsiSingkat: 'Pedoman penggunaan gawai, platform belajar, dan etika komunikasi digital murid.',
      },
    ],
  },

  // KOMPONEN 2
  {
    id: '2.1',
    komponenId: 2,
    kode: 'Butir 2.1',
    judul: 'Visi, Misi & Nilai',
    ringkasan:
      'Perumusan visi-misi secara partisipatif, sosialisasi luas, pemahaman peran tiap warga madrasah, dan penggunaannya sebagai dasar perencanaan serta inovasi layanan.',
    kriteria: [
      {
        kode: '2.1.1',
        judul: 'Pelibatan pemangku kepentingan merumuskan visi-misi',
        deskripsi:
          'Kepala madrasah melibatkan guru, tendik, perwakilan murid, orang tua, dan komite madrasah dalam merumuskan atau meninjau visi-misi.',
      },
      {
        kode: '2.1.2',
        judul: 'Komunikasi visi-misi ke seluruh warga',
        deskripsi:
          'Visi, misi, dan nilai madrasah dikomunikasikan secara aktif dan berkelanjutan melalui beragam media.',
      },
      {
        kode: '2.1.3',
        judul: 'Pemahaman peran tiap unsur terhadap visi-misi',
        deskripsi:
          'Setiap unsur madrasah (pimpinan, guru, tendik, komite) memahami kontribusi perannya dalam mewujudkan visi-misi.',
      },
      {
        kode: '2.1.4',
        judul: 'Dasar perencanaan program & layanan',
        deskripsi:
          'Visi dan misi menjadi rujukan utama dalam penyusunan RJM/RKT dan seluruh program layanan pendidikan.',
      },
      {
        kode: '2.1.5',
        judul: 'Penetapan prioritas karakter & kemandirian',
        deskripsi:
          'Madrasah menetapkan prioritas pengembangan karakter islami, akhlak, dan kemandirian murid secara jelas dalam program kerja.',
      },
      {
        kode: '2.1.6',
        judul: 'Dasar pengambilan keputusan pimpinan',
        deskripsi:
          'Pengambilan keputusan strategis dan operasional madrasah selalu diselaraskan dengan nilai dan arah visi-misi.',
      },
      {
        kode: '2.1.7',
        judul: 'Inovasi layanan pendidikan',
        deskripsi:
          'Kepemimpinan mendorong lahirnya inovasi layanan pembelajaran, kesiswaan, maupun tata kelola yang relevan dengan kebutuhan zaman.',
      },
      {
        kode: '2.1.8',
        judul: 'Koordinasi pembagian kewenangan pemerintah/yayasan',
        deskripsi:
          'Terdapat kejelasan koordinasi dan pembagian kewenangan antara kepala madrasah, Kemenag/pemerintah, dan badan penyelenggara/yayasan.',
      },
    ],
    dokumenDisarankan: [
      {
        kategori: 'Berita Acara',
        judul: 'Berita Acara Musyawarah Peninjauan & Penetapan Visi, Misi, Tujuan Madrasah',
        deskripsiSingkat: 'Notulen lengkap melibatkan guru, tendik, komite, orang tua, dan OSIM/perwakilan murid.',
      },
      {
        kategori: 'SK',
        judul: 'SK Kepala Madrasah tentang Tim Perumus & Penetapan Visi-Misi serta Tata Kewenangan',
        deskripsiSingkat: 'Surat Keputusan penetapan visi-misi dan pembagian kewenangan madrasah dengan yayasan/komite.',
      },
    ],
  },
  {
    id: '2.2',
    komponenId: 2,
    kode: 'Butir 2.2',
    judul: 'Pengembangan & Evaluasi Kurikulum',
    ringkasan:
      'Penyusunan Kurikulum Madrasah (KOM) selaras standar nasional, karakteristik lokal, kebutuhan murid, transisi antarkelas, serta evaluasi dan perbaikan berkelanjutan.',
    kriteria: [
      {
        kode: '2.2.1',
        judul: 'Selaras kerangka nasional (SKL, SI, Proses)',
        deskripsi:
          'Kurikulum madrasah disusun selaras dengan standar kompetensi lulusan (SKL), standar isi, dan standar proses nasional.',
      },
      {
        kode: '2.2.2',
        judul: 'Berbasis visi-misi, muatan lokal, & sosial budaya',
        deskripsi:
          'Pengembangan kurikulum mengintegrasikan kekhasan visi-misi madrasah, muatan lokal, serta konteks sosial budaya daerah.',
      },
      {
        kode: '2.2.3',
        judul: 'Berbasis kebutuhan, karakter, & kepedulian murid',
        deskripsi:
          'Struktur dan isi kurikulum dirancang berdasarkan analisis kebutuhan belajar, karakteristik, dan kepedulian murid.',
      },
      {
        kode: '2.2.4',
        judul: 'Keterhubungan intra, ko, ekstra, & budaya sekolah',
        deskripsi:
          'Kurikulum menghubungkan secara utuh pembelajaran intrakurikuler, kokurikuler (P5RA), ekstrakurikuler, dan pembiasaan budaya madrasah.',
      },
      {
        kode: '2.2.5',
        judul: 'Kesinambungan transisi kelas & jenjang menengah',
        deskripsi:
          'Terdapat penyelarasan alur tujuan pembelajaran antar-tingkat kelas serta program pendampingan transisi ke jenjang berikutnya.',
      },
      {
        kode: '2.2.6',
        judul: 'Evaluasi kurikulum berbasis asesmen & masukan',
        deskripsi:
          'Evaluasi kurikulum dilakukan berkala memanfaatkan data hasil asesmen murid serta masukan guru, orang tua, dan komite.',
      },
      {
        kode: '2.2.7',
        judul: 'Perbaikan kurikulum berkelanjutan',
        deskripsi:
          'Hasil evaluasi ditindaklanjuti menjadi revisi nyata dokumen dan implementasi kurikulum pada semester/tahun ajaran berikutnya.',
      },
    ],
    dokumenDisarankan: [
      {
        kategori: 'SK',
        judul: 'SK Tim Pengembang Kurikulum (TPK) Madrasah',
        deskripsiSingkat: 'Penetapan susunan tim perancang dan evaluator Kurikulum Operasional Madrasah (KOM).',
      },
      {
        kategori: 'Berita Acara',
        judul: 'Berita Acara Review, Evaluasi, & Revisi Kurikulum Madrasah',
        deskripsiSingkat: 'Laporan evaluasi berbasis data asesmen murid dan masukan pemangku kepentingan.',
      },
      {
        kategori: 'Program Kerja',
        judul: 'Program Penyelarasan Transisi Kelas & Kesiapan Jenjang Lanjut',
        deskripsiSingkat: 'Rencana kerja kesinambungan materi dan bimbingan karier/studi lanjut MTs ke MA atau MA ke PT.',
      },
    ],
  },
  {
    id: '2.3',
    komponenId: 2,
    kode: 'Butir 2.3',
    judul: 'Kinerja, Supervisi & Kesejahteraan PTK',
    ringkasan:
      'Penugasan sesuai kompetensi, supervisi akademik terjadwal, penilaian kinerja objektif, pengembangan profesional, dukungan psikologis, serta pelindungan profesi dan K3 PTK.',
    kriteria: [
      {
        kode: '2.3.1',
        judul: 'Penugasan PTK sesuai kompetensi',
        deskripsi:
          'Pembagian tugas mengajar dan tugas tambahan guru serta tenaga kependidikan ditetapkan sesuai kualifikasi dan kompetensi.',
      },
      {
        kode: '2.3.2',
        judul: 'Pelaksanaan supervisi terjadwal',
        deskripsi:
          'Kepala madrasah/tim supervisor melaksanakan supervisi perencanaan, proses pembelajaran, dan asesmen secara terjadwal.',
      },
      {
        kode: '2.3.3',
        judul: 'Evaluasi kinerja objektif berbasis bukti',
        deskripsi:
          'Evaluasi kinerja PTK (PKG/SKP) dilakukan secara objektif berdasarkan bukti observasi dan portofolio kinerja.',
      },
      {
        kode: '2.3.4',
        judul: 'Umpan balik kekuatan & perbaikan',
        deskripsi:
          'Setiap PTK menerima umpan balik konstruktif mengenai kekuatan praktik mengajar serta aspek yang perlu ditingkatkan.',
      },
      {
        kode: '2.3.5',
        judul: 'Fasilitasi pengembangan profesional & karier',
        deskripsi:
          'Madrasah memfasilitasi pelatihan, MGMP, KKG, diklat, atau studi lanjut untuk pengembangan profesional dan karier PTK.',
      },
      {
        kode: '2.3.6',
        judul: 'Pendampingan penerapan hasil pelatihan',
        deskripsi:
          'PTK yang telah mengikuti pelatihan didampingi dalam menerapkan praktik baik baru di kelas melalui komunitas belajar.',
      },
      {
        kode: '2.3.7',
        judul: 'Tindak lanjut pembinaan & penghargaan adil',
        deskripsi:
          'Hasil evaluasi kinerja ditindaklanjuti melalui pembinaan terarah maupun pemberian penghargaan secara adil dan transparan.',
      },
      {
        kode: '2.3.8',
        judul: 'Dukungan kesehatan psikologis PTK',
        deskripsi:
          'Satuan pendidikan memperhatikan beban kerja wajar dan menyediakan dukungan kesehatan mental/psikologis bagi PTK.',
      },
      {
        kode: '2.3.9',
        judul: 'Akses pelindungan hukum, profesi, & K3',
        deskripsi:
          'PTK memperoleh kejelasan hak dan akses mekanisme pelindungan hukum, profesi, serta keselamatan dan kesehatan kerja (K3).',
      },
    ],
    dokumenDisarankan: [
      {
        kategori: 'SK',
        judul: 'SK Pembagian Tugas Mengajar, Tugas Tambahan & Tim Supervisi Akademik',
        deskripsiSingkat: 'Keputusan resmi pembagian beban kerja PTK sesuai kompetensi dan kualifikasi.',
      },
      {
        kategori: 'Program Kerja',
        judul: 'Program Supervisi Akademik, Pengembangan Profesi & Kesejahteraan PTK',
        deskripsiSingkat: 'Jadwal supervisi kelas, jadwal MGMP internal, pembinaan, dan skema pelindungan K3 PTK.',
      },
      {
        kategori: 'Tabel Rekap',
        judul: 'Rekap Hasil Supervisi, Umpan Balik & Tindak Lanjut Pembinaan PTK',
        deskripsiSingkat: 'Instrumen rekapitulasi skor supervisi, catatan kekuatan/perbaikan, dan rencana tindak lanjut.',
      },
    ],
  },
  {
    id: '2.4',
    komponenId: 2,
    kode: 'Butir 2.4',
    judul: 'Perencanaan & Pertanggungjawaban Pembiayaan',
    ringkasan:
      'Penyusunan RKAM berbasis kebutuhan murid, alokasi strategis untuk pembelajaran dan PTK, pengendalian perubahan anggaran, LPJ akuntabel, serta transparansi publik.',
    kriteria: [
      {
        kode: '2.4.1',
        judul: 'Prioritas anggaran berbasis data kebutuhan murid',
        deskripsi:
          'Penyusunan RKAM/RAPBM memprioritaskan program berdasarkan data kebutuhan belajar, pelindungan, dan kesejahteraan murid.',
      },
      {
        kode: '2.4.2',
        judul: 'Rencana investasi & operasional sesuai kapasitas',
        deskripsi:
          'Perencanaan anggaran investasi dan operasional disesuaikan secara realistis dengan kapasitas sumber dana madrasah.',
      },
      {
        kode: '2.4.3',
        judul: 'Alokasi pembelajaran, pelindungan, & pengembangan PTK',
        deskripsi:
          'Anggaran secara jelas dialokasikan untuk peningkatan mutu pembelajaran, program pelindungan murid, dan peningkatan kompetensi PTK.',
      },
      {
        kode: '2.4.4',
        judul: 'Pencatatan & pengendalian perubahan anggaran',
        deskripsi:
          'Setiap pergeseran atau perubahan anggaran dicatat, disetujui sesuai prosedur, dan dikendalikan dengan tertib.',
      },
      {
        kode: '2.4.5',
        judul: 'Pemantauan jadwal pelaksanaan anggaran',
        deskripsi:
          'Realisasi serapan anggaran dipantau secara berkala terhadap jadwal pelaksanaan kegiatan yang direncanakan.',
      },
      {
        kode: '2.4.6',
        judul: 'Laporan pertanggungjawaban dapat ditelusuri',
        deskripsi:
          'Laporan pertanggungjawaban keuangan (LPJ BOS/komite/yayasan) lengkap dengan bukti transaksi yang sah dan dapat diaudit.',
      },
      {
        kode: '2.4.7',
        judul: 'Publikasi transparansi anggaran ke pemangku kepentingan',
        deskripsi:
          'Ringkasan rencana dan realisasi anggaran dipublikasikan secara transparan melalui papan informasi, rapat komite, atau kanal resmi.',
      },
      {
        kode: '2.4.8',
        judul: 'Koordinasi kewenangan pembiayaan pemerintah/yayasan',
        deskripsi:
          'Pengelolaan dan pelaporan anggaran terkoordinasi jelas antara bendahara, kepala madrasah, pemerintah (e-RKAM), dan yayasan.',
      },
    ],
    dokumenDisarankan: [
      {
        kategori: 'Tabel Rekap',
        judul: 'Matriks Prioritas RKAM Berbasis Data Kebutuhan Murid & Realisasi Anggaran',
        deskripsiSingkat: 'Rekapitulasi pos anggaran pembelajaran, pelindungan siswa, pengembangan PTK, dan serapan.',
      },
      {
        kategori: 'Berita Acara',
        judul: 'Berita Acara Penyusunan, Revisi & Publikasi Transparansi RKAM',
        deskripsiSingkat: 'Notulen rapat bersama komite/yayasan dan bukti publikasi laporan keuangan.',
      },
      {
        kategori: 'SOP',
        judul: 'SOP Pengelolaan, Pengendalian Perubahan & Audit Internal Keuangan',
        deskripsiSingkat: 'Alur persetujuan belanja, perubahan pos anggaran, dan penelusuran bukti pertanggungjawaban.',
      },
    ],
  },
  {
    id: '2.5',
    komponenId: 2,
    kode: 'Butir 2.5',
    judul: 'Pengelolaan Sarpras Inklusif',
    ringkasan:
      'Pemetaan sarpras termasuk akses disabilitas, penyediaan sesuai standar, SOP penggunaan aman, optimalisasi sarana literasi-numerasi-praktikum, serta pemeliharaan & inventarisasi.',
    kriteria: [
      {
        kode: '2.5.1',
        judul: 'Pemetaan kebutuhan sarpras & akses disabilitas',
        deskripsi:
          'Madrasah memetakan kondisi dan kebutuhan sarana prasarana termasuk penyediaan aksesibilitas ramah penyandang disabilitas.',
      },
      {
        kode: '2.5.2',
        judul: 'Penyediaan sesuai standar lewat anggaran/kemitraan',
        deskripsi:
          'Pemenuhan sarpras sesuai standar dilakukan terencana melalui anggaran madrasah maupun dukungan kemitraan.',
      },
      {
        kode: '2.5.3',
        judul: 'Pengaturan akses termasuk bagi disabilitas',
        deskripsi:
          'Sarpras utama (ruang kelas, toilet, perpustakaan, lapangan) diatur agar dapat diakses secara aman oleh seluruh murid termasuk disabilitas.',
      },
      {
        kode: '2.5.4',
        judul: 'Prosedur & jadwal penggunaan aman',
        deskripsi:
          'Tersedia prosedur operasional (SOP) dan jadwal penggunaan laboratorium, perpustakaan, ruang komputer, dan fasilitas olahraga yang aman.',
      },
      {
        kode: '2.5.5',
        judul: 'Pemanfaatan sarana literasi, numerasi, praktikum, & penataan kelas',
        deskripsi:
          'Sarana belajar dimanfaatkan aktif untuk pojok literasi, alat peraga numerasi, praktikum IPA/TIK, dan penataan kelas interaktif.',
      },
      {
        kode: '2.5.6',
        judul: 'Pemeliharaan sarpras terjadwal',
        deskripsi:
          'Pemeliharaan rutin gedung, sanitasi, instalasi listrik, serta alat belajar dilaksanakan secara terjadwal.',
      },
      {
        kode: '2.5.7',
        judul: 'Tindak lanjut perbaikan kerusakan',
        deskripsi:
          'Temuan kerusakan sarana prasarana segera ditindaklanjuti dengan perbaikan atau pengamanan agar tidak membahayakan.',
      },
      {
        kode: '2.5.8',
        judul: 'Inventarisasi berkala',
        deskripsi:
          'Pendataan dan pelabelan inventaris barang milik madrasah (KIR/KIB) diperbarui secara berkala.',
      },
      {
        kode: '2.5.9',
        judul: 'Pelaporan pengelolaan sarpras',
        deskripsi:
          'Tersedia laporan berkala kondisi, pemanfaatan, pemeliharaan, dan penghapusan sarpras kepada pimpinan/yayasan.',
      },
    ],
    dokumenDisarankan: [
      {
        kategori: 'SOP',
        judul: 'SOP Penggunaan Aman Laboratorium, Perpustakaan & Sarana Inklusif',
        deskripsiSingkat: 'Tata tertib keselamatan, jadwal pemakaian, dan panduan akses ramah disabilitas.',
      },
      {
        kategori: 'Tabel Rekap',
        judul: 'Tabel Pemetaan Kebutuhan, Inventarisasi & Jadwal Pemeliharaan Sarpras',
        deskripsiSingkat: 'Daftar inventaris, status kelayakan, aksesibilitas disabilitas, dan catatan tindak lanjut perbaikan.',
      },
    ],
  },
  {
    id: '2.6',
    komponenId: 2,
    kode: 'Butir 2.6',
    judul: 'Pelibatan Pemangku Kepentingan & Kemitraan',
    ringkasan:
      'Penyediaan wadah aspirasi warga madrasah dan orang tua, pelibatan murid, kolaborasi antarguru, kemitraan eksternal yang relevan, dan evaluasi manfaat kemitraan.',
    kriteria: [
      {
        kode: '2.6.1',
        judul: 'Wadah masukan warga sekolah, orang tua, & komite',
        deskripsi:
          'Madrasah menyediakan kanal komunikasi dan forum resmi untuk menampung masukan dari guru, tendik, orang tua, dan komite.',
      },
      {
        kode: '2.6.2',
        judul: 'Pelibatan murid mengembangkan layanan',
        deskripsi:
          'Aspirasi murid (melalui OSIM/MPK/survei) dilibatkan dalam merancang kegiatan dan memperbaiki kualitas layanan madrasah.',
      },
      {
        kode: '2.6.3',
        judul: 'Penggunaan masukan untuk pengambilan keputusan',
        deskripsi:
          'Masukan dari pemangku kepentingan dianalisis dan dijadikan bahan nyata dalam keputusan perbaikan program madrasah.',
      },
      {
        kode: '2.6.4',
        judul: 'Kolaborasi guru mapel & layanan pendampingan',
        deskripsi:
          'Terjalin kolaborasi aktif antara guru mata pelajaran, guru wali/kelas, dan layanan BK dalam mendampingi perkembangan murid.',
      },
      {
        kode: '2.6.5',
        judul: 'Kemitraan dengan masyarakat, pemerintah, & yayasan',
        deskripsi:
          'Madrasah menjalin kerja sama produktif dengan instansi pemerintah (Puskesmas, Kepolisian, Kemenag), DUDI/masyarakat, dan yayasan.',
      },
      {
        kode: '2.6.6',
        judul: 'Koordinasi kewenangan kerja sama',
        deskripsi:
          'Setiap perjanjian kemitraan memperhatikan batas kewenangan dan aturan tata kelola antara madrasah dan pihak mitra.',
      },
      {
        kode: '2.6.7',
        judul: 'Kemitraan mendukung pelindungan & keberlanjutan',
        deskripsi:
          'Program kemitraan berkontribusi langsung pada pelindungan anak, kesehatan, peningkatan mutu belajar, atau keberlanjutan studi murid.',
      },
      {
        kode: '2.6.8',
        judul: 'Evaluasi manfaat kemitraan',
        deskripsi:
          'Dampak dan manfaat setiap program kemitraan dievaluasi secara berkala untuk menentukan kelanjutan atau perbaikannya.',
      },
    ],
    dokumenDisarankan: [
      {
        kategori: 'Program Kerja',
        judul: 'Program Kemitraan Strategis & Forum Aspirasi Warga Madrasah',
        deskripsiSingkat: 'Peta kerja sama lintas lembaga, jadwal forum orang tua/OSIM, dan kolaborasi guru-BK.',
      },
      {
        kategori: 'Tabel Rekap',
        judul: 'Matriks Rekap Masukan Pemangku Kepentingan, MoU & Evaluasi Manfaat Mitra',
        deskripsiSingkat: 'Rekam jejak tindak lanjut aspirasi warga madrasah dan hasil evaluasi kemitraan.',
      },
    ],
  },
  {
    id: '2.7',
    komponenId: 2,
    kode: 'Butir 2.7',
    judul: 'Budaya Refleksi & Penjaminan Mutu (SPMI)',
    ringkasan:
      'Implementasi siklus SPMI secara utuh: penetapan standar mutu, refleksi terbuka PTK dan warga madrasah, pemetaan kesenjangan berbasis data, perbaikan, dan tindak lanjut SPME.',
    kriteria: [
      {
        kode: '2.7.1',
        judul: 'Penetapan standar mutu SPMI',
        deskripsi:
          'Madrasah menetapkan standar mutu internal (SPMI) sebagai acuan capaian layanan pendidikan dan pengelolaan.',
      },
      {
        kode: '2.7.2',
        judul: 'Jadwal & waktu refleksi terbuka PTK',
        deskripsi:
          'Tersedia jadwal dan alokasi waktu khusus bagi guru dan tendik untuk melakukan refleksi kinerja secara terbuka dan konstruktif.',
      },
      {
        kode: '2.7.3',
        judul: 'Pelibatan murid, orang tua, & komite dalam refleksi',
        deskripsi:
          'Murid, orang tua, dan komite madrasah dilibatkan dalam proses refleksi evaluasi diri madrasah (EDM).',
      },
      {
        kode: '2.7.4',
        judul: 'Pemetaan kesenjangan mutu berbasis data',
        deskripsi:
          'Tim penjaminan mutu memetakan kesenjangan antara kondisi aktual dengan standar mutu menggunakan data rapor pendidikan/EDM dan asesmen.',
      },
      {
        kode: '2.7.5',
        judul: 'Langkah konfirmasi perbedaan data sistem vs aktual',
        deskripsi:
          'Terdapat prosedur verifikasi lapangan apabila ditemukan perbedaan antara data di sistem (EMIS/Rapor) dengan kondisi faktual.',
      },
      {
        kode: '2.7.6',
        judul: 'Rencana perbaikan berbasis refleksi',
        deskripsi:
          'Hasil refleksi dan pemetaan kesenjangan dituangkan ke dalam rencana aksi perbaikan mutu yang konkret.',
      },
      {
        kode: '2.7.7',
        judul: 'Pelaksanaan perbaikan mutu',
        deskripsi:
          'Rencana perbaikan mutu dijalankan secara konsisten oleh unit kerja terkait sesuai linimasa yang ditetapkan.',
      },
      {
        kode: '2.7.8',
        judul: 'Evaluasi efektivitas perbaikan',
        deskripsi:
          'Tim SPMI mengevaluasi apakah tindakan perbaikan yang dijalankan efektif menutup kesenjangan mutu.',
      },
      {
        kode: '2.7.9',
        judul: 'Tindak lanjut pencegahan & penguatan',
        deskripsi:
          'Hasil evaluasi digunakan untuk menyusun langkah pencegahan terulangnya masalah dan penguatan praktik baik.',
      },
      {
        kode: '2.7.10',
        judul: 'Penyediaan hasil SPMI untuk SPME',
        deskripsi:
          'Dokumentasi lengkap hasil siklus SPMI disediakan secara transparan sebagai bahan akreditasi/evaluasi eksternal (SPME).',
      },
      {
        kode: '2.7.11',
        judul: 'Tindak lanjut hasil SPME',
        deskripsi:
          'Rekomendasi dari evaluasi eksternal/akreditasi terdahulu (SPME) ditindaklanjuti dalam perencanaan mutu madrasah.',
      },
    ],
    dokumenDisarankan: [
      {
        kategori: 'SK',
        judul: 'SK Tim Penjaminan Mutu Pendidikan Madrasah (TPMPM / SPMI)',
        deskripsiSingkat: 'Surat Keputusan penetapan tim SPMI, uraian tugas, dan standar mutu internal madrasah.',
      },
      {
        kategori: 'Tabel Rekap',
        judul: 'Matriks Pemetaan Kesenjangan Mutu, Verifikasi Data & Tindak Lanjut SPMI-SPME',
        deskripsiSingkat: 'Tabel lengkap siklus PPEPP: standar, data aktual, kesenjangan, aksi perbaikan, dan evaluasi efektivitas.',
      },
      {
        kategori: 'Berita Acara',
        judul: 'Berita Acara Refleksi Mutu Tahunan Bersama PTK, Murid, Orang Tua & Komite',
        deskripsiSingkat: 'Rekaman forum refleksi terbuka dan kesepakatan prioritas perbaikan EDM/RKAM.',
      },
    ],
  },

  // KOMPONEN 3
  {
    id: '3.1',
    komponenId: 3,
    kode: 'Butir 3.1',
    judul: 'Budaya Menghargai Perbedaan',
    ringkasan:
      'Jaminan hak beribadah aman, ruang ekspresi budaya, keteladanan anti-diskriminasi SARA/gender/kemampuan, keadilan akses fasilitas, dan penghargaan keragaman bahasa.',
    kriteria: [
      {
        kode: '3.1.1',
        judul: 'Menjamin hak menjalankan agama/keyakinan dengan aman',
        deskripsi:
          'Madrasah menjamin hak setiap warga untuk beribadah dan menjalankan keyakinannya secara aman dan khidmat.',
      },
      {
        kode: '3.1.2',
        judul: 'Ruang ekspresi identitas budaya',
        deskripsi:
          'Murid diberi ruang positif untuk mengekspresikan kekayaan budaya daerah dan tradisi positif melalui kegiatan belajar maupun seni.',
      },
      {
        kode: '3.1.3',
        judul: 'Keteladanan menghargai perbedaan SARA, gender, & kemampuan',
        deskripsi:
          'Pimpinan dan guru memberi teladan sikap menghargai perbedaan suku, agama, ras, antargolongan, gender, serta keragaman kemampuan.',
      },
      {
        kode: '3.1.4',
        judul: 'Kesempatan adil organisasi, kepemimpinan, & fasilitas',
        deskripsi:
          'Seluruh murid memperoleh kesempatan yang adil dan setara dalam organisasi OSIM, kepemimpinan kelas, serta penggunaan fasilitas.',
      },
      {
        kode: '3.1.5',
        judul: 'Kegiatan bersama menumbuhkan empati sosial',
        deskripsi:
          'Diselenggarakan kegiatan kolaboratif lintas kelas atau kelompok sosial yang menumbuhkan empati dan kepedulian.',
      },
      {
        kode: '3.1.6',
        judul: 'Ruang komunikasi langsung & digital saling menghormati',
        deskripsi:
          'Budaya komunikasi tatap muka maupun grup digital madrasah dijaga agar santun dan saling menghormati.',
      },
      {
        kode: '3.1.7',
        judul: 'Penghargaan keragaman bahasa',
        deskripsi:
          'Madrasah menghargai penggunaan Bahasa Indonesia yang baik, pelestarian bahasa daerah, serta penguasaan bahasa asing (Arab/Inggris).',
      },
    ],
    dokumenDisarankan: [
      {
        kategori: 'Program Kerja',
        judul: 'Program Budaya Inklusif, Kesetaraan Gender & Apresiasi Keragaman Budaya-Bahasa',
        deskripsiSingkat: 'Rencana kegiatan OSIM, festival budaya/bahasa, dan gerakan empati sosial madrasah.',
      },
      {
        kategori: 'SOP',
        judul: 'SOP Tata Tertib Komunikasi Santun Langsung & Digital serta Akses Adil Organisasi',
        deskripsiSingkat: 'Pedoman pencegahan diskriminasi SARA/gender dan jaminan kesetaraan hak murid.',
      },
    ],
  },
  {
    id: '3.2',
    komponenId: 3,
    kode: 'Butir 3.2',
    judul: 'Layanan Inklusif',
    ringkasan:
      'Kesempatan setara sejak PPDB, identifikasi hambatan belajar, penyesuaian pembelajaran-asesmen, akomodasi layak disabilitas, pelibatan keluarga/GPK, dan evaluasi berkala.',
    kriteria: [
      {
        kode: '3.2.1',
        judul: 'Kesempatan setara sejak PPDB hingga kelulusan',
        deskripsi:
          'Kebijakan penerimaan murid (PPDB/PMBM) hingga kelulusan memberikan kesempatan setara tanpa diskriminasi.',
      },
      {
        kode: '3.2.2',
        judul: 'Pengenalan kesiapan, potensi, & hambatan belajar murid',
        deskripsi:
          'Madrasah melakukan identifikasi dini terhadap kesiapan, bakat, dan hambatan belajar atau kebutuhan khusus murid.',
      },
      {
        kode: '3.2.3',
        judul: 'Penyesuaian asesmen, pembelajaran, & lingkungan',
        deskripsi:
          'Guru melakukan penyesuaian metode pembelajaran, instrumen asesmen, dan lingkungan kelas sesuai keragaman kebutuhan murid.',
      },
      {
        kode: '3.2.4',
        judul: 'Akomodasi layak penyandang disabilitas',
        deskripsi:
          'Tersedia akomodasi layak (fisik, alat bantu, atau waktu tambahan asesmen) bagi murid penyandang disabilitas.',
      },
      {
        kode: '3.2.5',
        judul: 'Penguatan kompetensi PTK tentang keragaman',
        deskripsi:
          'PTK memperoleh pelatihan atau penguatan kapasitas dalam memahami dan mendampingi keragaman serta pendidikan inklusif.',
      },
      {
        kode: '3.2.6',
        judul: 'Pelibatan keluarga & akses GPK/tenaga ahli',
        deskripsi:
          'Madrasah melibatkan orang tua dan menyediakan akses kolaborasi dengan Guru Pembimbing Khusus (GPK) atau tenaga ahli bila diperlukan.',
      },
      {
        kode: '3.2.7',
        judul: 'Bimbingan murid mengomunikasikan kebutuhan bantuan',
        deskripsi:
          'Murid dibimbing agar nyaman dan percaya diri menyampaikan kebutuhan bantuan atau hambatan belajarnya kepada guru.',
      },
      {
        kode: '3.2.8',
        judul: 'Evaluasi kesesuaian dukungan',
        deskripsi:
          'Efektivitas dukungan pembelajaran dan akomodasi yang diberikan dievaluasi secara berkala bersama guru dan orang tua.',
      },
      {
        kode: '3.2.9',
        judul: 'Perbaikan dukungan berkelanjutan',
        deskripsi:
          'Hasil evaluasi dijadikan dasar untuk memperbaiki rencana layanan individual (PPI) dan dukungan inklusif selanjutnya.',
      },
    ],
    dokumenDisarankan: [
      {
        kategori: 'SOP',
        judul: 'SOP Layanan Pendidikan Inklusif & Akomodasi Layak Disabilitas (PPDB s.d. Kelulusan)',
        deskripsiSingkat: 'Prosedur identifikasi kebutuhan belajar, PPI, modifikasi asesmen, dan jejaring rujukan GPK/ahli.',
      },
      {
        kategori: 'Program Kerja',
        judul: 'Program Penguatan Kompetensi Inklusif PTK & Pendampingan Individual',
        deskripsiSingkat: 'Jadwal IHT keragaman belajar, pelibatan keluarga, dan evaluasi berkala dukungan murid.',
      },
    ],
  },
  {
    id: '3.3',
    komponenId: 3,
    kode: 'Butir 3.3',
    judul: 'Pelindungan Murid & Disiplin Positif',
    ringkasan:
      'Pencegahan perundungan dan kekerasan seksual, pelatihan PTK, pembentukan TPPK (SK/SOP), kanal pelaporan rahasia, respons pemulihan korban, dan disiplin positif dialogis.',
    kriteria: [
      {
        kode: '3.3.1',
        judul: 'Keteladanan interaksi aman langsung & digital',
        deskripsi:
          'Seluruh PTK memberi teladan interaksi yang aman, bermartabat, dan menjaga batasan profesional baik langsung maupun di ruang digital.',
      },
      {
        kode: '3.3.2',
        judul: 'Edukasi pencegahan perundungan & kekerasan seksual',
        deskripsi:
          'Murid memperoleh edukasi rutin tentang pencegahan perundungan (bullying), intoleransi, serta pencegahan kekerasan seksual.',
      },
      {
        kode: '3.3.3',
        judul: 'Pelatihan PTK mengenali risiko & merespons',
        deskripsi:
          'PTK dilatih mengenali tanda-tanda risiko kekerasan/perundungan serta langkah respons awal yang tepat.',
      },
      {
        kode: '3.3.4',
        judul: 'Pembekalan murid menjaga diri & data pribadi',
        deskripsi:
          'Murid dibekali keterampilan melindungi keselamatan diri serta menjaga kerahasiaan data pribadi di dunia nyata dan digital.',
      },
      {
        kode: '3.3.5',
        judul: 'Kebijakan tertulis & pembagian tugas (SK/SOP TPPK)',
        deskripsi:
          'Madrasah memiliki kebijakan tertulis anti-kekerasan serta SK dan SOP Tim Pencegahan dan Penanganan Kekerasan (TPPK).',
      },
      {
        kode: '3.3.6',
        judul: 'Kanal pelaporan aman & rahasia',
        deskripsi:
          'Tersedia kanal pelaporan kasus (kotak pengaduan, tautan/QR rahasia, kontak BK/TPPK) yang aman dan menjaga kerahasiaan pelapor.',
      },
      {
        kode: '3.3.7',
        judul: 'Respons awal mengamankan korban',
        deskripsi:
          'SOP mengatur langkah cepat tim untuk segera melindungi dan mengamankan korban saat laporan diterima.',
      },
      {
        kode: '3.3.8',
        judul: 'Penanganan, pemulihan, & rujukan',
        deskripsi:
          'Penanganan kasus memprioritaskan pemulihan psikologis/medis korban serta melakukan rujukan ke lembaga terkait (PPA/Puskesmas) bila perlu.',
      },
      {
        kode: '3.3.9',
        judul: 'Pelibatan orang tua/wali',
        deskripsi:
          'Orang tua/wali dilibatkan secara bijak dan konstruktif dalam proses penanganan serta pemulihan.',
      },
      {
        kode: '3.3.10',
        judul: 'Pemantauan tindak lanjut kasus',
        deskripsi:
          'TPPK memantau perkembangan pasca-penanganan guna memastikan tidak ada perulangan atau reviktimisasi.',
      },
      {
        kode: '3.3.11',
        judul: 'Penerapan disiplin adil, tenang, & dialogis',
        deskripsi:
          'Penegakan tata tertib menggunakan pendekatan disiplin positif yang adil, tenang, dialogis, dan tanpa hukuman fisik maupun merendahkan.',
      },
    ],
    dokumenDisarankan: [
      {
        kategori: 'SK',
        judul: 'SK Tim Pencegahan dan Penanganan Kekerasan (TPPK) Madrasah',
        deskripsiSingkat: 'Surat Keputusan lengkap susunan TPPK (unsur pendidik, komite, perwakilan orang tua) beserta uraian tugas.',
      },
      {
        kategori: 'SOP',
        judul: 'SOP Pelaporan Rahasia, Penanganan Kasus Kekerasan & Disiplin Positif',
        deskripsiSingkat: 'Alur pelaporan aman, respons pengamanan korban, pemulihan, rujukan PPA, dan prinsip disiplin dialogis.',
      },
      {
        kategori: 'Program Kerja',
        judul: 'Program Madrasah Ramah Anak, Anti-Perundungan & Keamanan Data Pribadi',
        deskripsiSingkat: 'Agenda edukasi murid, pelatihan PTK, dan sosialisasi kanal aduan TPPK.',
      },
    ],
  },
  {
    id: '3.4',
    komponenId: 3,
    kode: 'Butir 3.4',
    judul: 'Kesejahteraan Psikologis & Layanan BK',
    ringkasan:
      'Lingkungan aman mencari bantuan, deteksi dini kebutuhan psikologis, edukasi kesehatan mental, layanan BK profesional dan rahasia, serta alur rujukan ahli.',
    kriteria: [
      {
        kode: '3.4.1',
        judul: 'Lingkungan aman berekspresi & mencari bantuan',
        deskripsi:
          'Madrasah menciptakan iklim yang membuat murid merasa aman mengekspresikan perasaan dan tidak takut mencari bantuan psikologis.',
      },
      {
        kode: '3.4.2',
        judul: 'Kegiatan menyenangkan sesuai tahap perkembangan',
        deskripsi:
          'Tersedia ragam kegiatan sekolah yang rekreatif, menyenangkan, dan sesuai tahap perkembangan remaja MTs/MA.',
      },
      {
        kode: '3.4.3',
        judul: 'Pengenalan kebutuhan psikologis lewat perilaku & komunikasi',
        deskripsi:
          'Guru wali/kelas dan BK peka mengenali sinyal kebutuhan psikologis murid dari perubahan perilaku maupun komunikasi.',
      },
      {
        kode: '3.4.4',
        judul: 'Edukasi kesehatan mental & pengelolaan emosi',
        deskripsi:
          'Murid mendapat edukasi berkala mengenai kesehatan mental remaja, manajemen stres, dan strategi pengelolaan emosi.',
      },
      {
        kode: '3.4.5',
        judul: 'Dukungan awal oleh guru wali/kelas/BK',
        deskripsi:
          'Guru wali, wali kelas, dan guru BK memberikan dukungan emosional awal (psychological first aid) yang empatik.',
      },
      {
        kode: '3.4.6',
        judul: 'Layanan BK sesuai ketentuan',
        deskripsi:
          'Layanan Bimbingan dan Konseling (pribadi, sosial, belajar, karier) dilaksanakan terprogram sesuai rasio dan kode etik profesi.',
      },
      {
        kode: '3.4.7',
        judul: 'Sosialisasi akses layanan BK rahasia ke murid & ortu',
        deskripsi:
          'Murid dan orang tua mengetahui cara mengakses layanan BK yang menjamin asas kerahasiaan dan kenyamanan.',
      },
      {
        kode: '3.4.8',
        judul: 'Koordinasi pendampingan dengan orang tua',
        deskripsi:
          'Guru BK dan wali kelas berkoordinasi erat dengan orang tua dalam mendampingi murid yang membutuhkan perhatian khusus.',
      },
      {
        kode: '3.4.9',
        judul: 'Alur & akses rujukan ahli',
        deskripsi:
          'Madrasah memiliki alur dan jejaring rujukan ke psikolog klinis, psikiater, atau Puskesmas bagi kasus yang memerlukan penanganan ahli.',
      },
    ],
    dokumenDisarankan: [
      {
        kategori: 'Program Kerja',
        judul: 'Program Layanan Bimbingan Konseling (BK) & Kesehatan Mental Remaja',
        deskripsiSingkat: 'Rencana tahunan layanan dasar, responsif, perencanaan individual, dan edukasi kesehatan mental.',
      },
      {
        kategori: 'SOP',
        judul: 'SOP Konseling Rahasia, Dukungan Awal & Alur Rujukan Ahli Psikologi',
        deskripsiSingkat: 'Prosedur menjaga kerahasiaan konseling, koordinasi wali murid, dan rujukan ke psikolog/Puskesmas.',
      },
      {
        kategori: 'Modul/Jurnal',
        judul: 'Jurnal Deteksi Dini & Pendampingan Psikologis Guru Wali/BK',
        deskripsiSingkat: 'Format pencatatan observasi perilaku, layanan konseling, dan tindak lanjut kolaborasi orang tua.',
      },
    ],
  },
  {
    id: '3.5',
    komponenId: 3,
    kode: 'Butir 3.5',
    judul: 'Keselamatan & Simulasi Bencana',
    ringkasan:
      'Pemetaan risiko fisik bangunan/lab, kesiapsiagaan P3K, sistem peringatan dini dan jalur evakuasi aksesibel, simulasi bencana minimal 1x per semester, serta evaluasi pasca-simulasi.',
    kriteria: [
      {
        kode: '3.5.1',
        judul: 'Pemetaan risiko keselamatan bangunan, lingkungan, praktikum, & olahraga',
        deskripsi:
          'Madrasah memetakan titik rawan risiko keselamatan pada bangunan gedung, lingkungan sekitar, kegiatan praktikum lab, dan olahraga.',
      },
      {
        kode: '3.5.2',
        judul: 'Tindakan pencegahan & pengendalian risiko',
        deskripsi:
          'Risiko keselamatan yang teridentifikasi ditindaklanjuti dengan langkah pencegahan dan pengendalian (rambu, pengaman alat, perbaikan fisik).',
      },
      {
        kode: '3.5.3',
        judul: 'Dukungan P3K & kedaruratan',
        deskripsi:
          'Tersedia prosedur kedaruratan, petugas terlatih, kotak/ruang P3K memadai, serta jejaring kontak darurat (medis, damkar, BPBD).',
      },
      {
        kode: '3.5.4',
        judul: 'Informasi cara meminta pertolongan',
        deskripsi:
          'Warga madrasah mengetahui prosedur jelas dan nomor kontak untuk meminta pertolongan saat terjadi kecelakaan atau keadaan darurat.',
      },
      {
        kode: '3.5.5',
        judul: 'Pengaturan kesiapsiagaan bencana',
        deskripsi:
          'Tersedia pembagian tugas tim siaga, sistem alarm/peringatan dini, rambu arah, jalur evakuasi, dan titik kumpul aman.',
      },
      {
        kode: '3.5.6',
        judul: 'Aksesibilitas jalur evakuasi bagi semua murid',
        deskripsi:
          'Jalur evakuasi dipastikan bebas hambatan dan dapat diakses secara aman oleh seluruh murid termasuk penyandang disabilitas.',
      },
      {
        kode: '3.5.7',
        judul: 'Simulasi bencana minimal 1x setiap semester',
        deskripsi:
          'Madrasah menyelenggarakan latihan/simulasi tanggap darurat bencana secara rutin minimal satu kali pada setiap semester.',
      },
      {
        kode: '3.5.8',
        judul: 'Pelatihan PTK prosedur evakuasi',
        deskripsi:
          'Guru dan tenaga kependidikan dilatih prosedur pengamanan, evakuasi murid, dan penanganan darurat.',
      },
      {
        kode: '3.5.9',
        judul: 'Evaluasi pasca-simulasi untuk perbaikan',
        deskripsi:
          'Setiap pelaksanaan simulasi dievaluasi (waktu tempuh, kendala rute, koordinasi) untuk menyempurnakan SOP kesiapsiagaan.',
      },
      {
        kode: '3.5.10',
        judul: 'Pelibatan peran murid dalam kesiapsiagaan',
        deskripsi:
          'Murid (misalnya melalui PMR/Pramuka/OSIM) dilibatkan aktif sebagai petugas pendukung kesiapsiagaan dan simulasi.',
      },
    ],
    dokumenDisarankan: [
      {
        kategori: 'SK',
        judul: 'SK Tim Kesiapsiagaan Bencana & Keselamatan Lingkungan Madrasah (SPAB)',
        deskripsiSingkat: 'Penetapan koordinator, tim evakuasi, petugas P3K, dan peran relawan murid PMR/Pramuka.',
      },
      {
        kategori: 'SOP',
        judul: 'SOP Mitigasi Risiko, Kedaruratan P3K & Evakuasi Bencana Inklusif',
        deskripsiSingkat: 'Prosedur alarm darurat, jalur evakuasi ramah disabilitas, titik kumpul, dan kontak darurat.',
      },
      {
        kategori: 'Berita Acara',
        judul: 'Berita Acara & Laporan Evaluasi Simulasi Bencana Semesteran',
        deskripsiSingkat: 'Dokumentasi pelaksanaan simulasi minimal 1x/semester lengkap dengan catatan waktu evakuasi dan perbaikan.',
      },
    ],
  },
  {
    id: '3.6',
    komponenId: 3,
    kode: 'Butir 3.6',
    judul: 'Budaya Hidup Sehat & UKS',
    ringkasan:
      'Sanitasi bersih dan pengelolaan sampah, pengawasan keamanan pangan kantin, edukasi kesehatan reproduksi dan pencegahan NAPZA/adiksi gawai, serta kemitraan Puskesmas.',
    kriteria: [
      {
        kode: '3.6.1',
        judul: 'Kebersihan ruang, sanitasi, & air bersih',
        deskripsi:
          'Ruang belajar, toilet, fasilitas cuci tangan, dan ketersediaan air bersih terjaga kebersihan dan kelayakannya.',
      },
      {
        kode: '3.6.2',
        judul: 'Pengelolaan sampah teratur',
        deskripsi:
          'Madrasah menerapkan sistem pemilahan dan pengelolaan sampah secara rutin dan ramah lingkungan.',
      },
      {
        kode: '3.6.3',
        judul: 'Keteladanan PTK hidup bersih, gizi, & aktivitas fisik',
        deskripsi:
          'PTK memberi keteladanan dalam perilaku hidup bersih dan sehat, konsumsi gizi seimbang, serta aktivitas fisik.',
      },
      {
        kode: '3.6.4',
        judul: 'Pembiasaan kebersihan diri, gizi, & istirahat seimbang',
        deskripsi:
          'Murid dibiasakan menjaga kebersihan diri, memilih asupan bergizi, berolahraga, dan mengatur waktu istirahat seimbang.',
      },
      {
        kode: '3.6.5',
        judul: 'Pemantauan keamanan makanan & kantin sehat',
        deskripsi:
          'Kantin dan jajanan sekitar madrasah dipantau secara berkala untuk menjamin kebersihan dan keamanan pangan bebas bahan berbahaya.',
      },
      {
        kode: '3.6.6',
        judul: 'Edukasi kesehatan tubuh, reproduksi, & privasi tubuh',
        deskripsi:
          'Murid memperoleh edukasi kesehatan tubuh, kesehatan reproduksi remaja, batasan privasi tubuh, dan akses sumber informasi terpercaya.',
      },
      {
        kode: '3.6.7',
        judul: 'Edukasi pencegahan NAPZA & adiksi gawai/digital',
        deskripsi:
          'Dilaksanakan program pencegahan penyalahgunaan NAPZA/rokok serta pencegahan kecanduan gawai/gim/judi online.',
      },
      {
        kode: '3.6.8',
        judul: 'Pendampingan penggunaan teknologi sehat & seimbang',
        deskripsi:
          'Pendidik dan orang tua bekerja sama mendampingi murid mengatur durasi layar dan keseimbangan aktivitas fisik-digital.',
      },
      {
        kode: '3.6.9',
        judul: 'Kerja sama fasilitas kesehatan (Puskesmas)',
        deskripsi:
          'Terdapat kerja sama aktif dengan Puskesmas atau faskes setempat untuk pemeriksaan berkala (skrining), edukasi, dan rujukan medis.',
      },
    ],
    dokumenDisarankan: [
      {
        kategori: 'SK',
        judul: 'SK Tim Pelaksana UKS/M & Pengawas Kantin Sehat Madrasah',
        deskripsiSingkat: 'Penetapan pembina UKS, kader kesehatan remaja (KKR), dan tim pengawas keamanan pangan.',
      },
      {
        kategori: 'Program Kerja',
        judul: 'Program Madrasah Sehat, Pencegahan NAPZA-Adiksi Gawai & Kemitraan Puskesmas',
        deskripsiSingkat: 'Jadwal piket sanitasi, pengelolaan sampah, inspeksi kantin, dan agenda skrining Puskesmas.',
      },
      {
        kategori: 'SOP',
        judul: 'SOP Layanan UKS, Pemantauan Kantin Sehat & Rujukan Medis ke Puskesmas',
        deskripsiSingkat: 'Standar operasional pemeriksaan kesehatan berkala dan penjaminan higienitas pangan madrasah.',
      },
    ],
  },

  // KOMPONEN 4
  {
    id: '4.1',
    komponenId: 4,
    kode: 'Butir 4.1',
    judul: 'Capaian Literasi',
    ringkasan:
      'Capaian kemampuan murid memahami, menganalisis, mengevaluasi, dan merefleksikan teks, serta perkembangan dan pemerataan capaian literasi antarkelompok murid.',
    kriteria: [
      {
        kode: '4.1.1',
        judul: 'Tingkat capaian memahami, menganalisis, mengevaluasi, & merefleksikan teks',
        deskripsi:
          'Data asesmen menunjukkan kemampuan murid dalam memahami, menganalisis, mengevaluasi, dan merefleksikan berbagai jenis teks.',
      },
      {
        kode: '4.1.2',
        judul: 'Proporsi murid mencapai kompetensi harapan',
        deskripsi:
          'Proporsi murid yang mencapai atau melampaui batas kompetensi literasi yang diharapkan sesuai jenjang.',
      },
      {
        kode: '4.1.3',
        judul: 'Perkembangan capaian keseluruhan antarperiode',
        deskripsi:
          'Terdapat tren peningkatan atau pemeliharaan capaian literasi madrasah secara keseluruhan dari satu periode asesmen ke periode berikutnya.',
      },
      {
        kode: '4.1.4',
        judul: 'Perkembangan per aspek literasi antarperiode',
        deskripsi:
          'Analisis perkembangan per sub-kompetensi literasi (menemukan informasi, interpretasi-integrasi, evaluasi-refleksi) antarperiode.',
      },
      {
        kode: '4.1.5',
        judul: 'Pemerataan capaian antarkelompok murid',
        deskripsi:
          'Kesenjangan capaian literasi antarkelompok murid (kelas, gender, atau tingkat kesiapan) berkurang atau merata.',
      },
    ],
    dokumenDisarankan: [
      {
        kategori: 'Tabel Rekap',
        judul: 'Tabel Rekap & Analisis Tren Capaian Literasi Madrasah (ANBK / Asesmen Madrasah)',
        deskripsiSingkat: 'Data proporsi ketuntasan, perbandingan antarperiode, rincian aspek literasi, dan pemerataan kelompok.',
      },
      {
        kategori: 'Program Kerja',
        judul: 'Program Tindak Lanjut Penguatan Literasi Membaca & Teks Multimodal',
        deskripsiSingkat: 'Strategi intervensi berbasis data kesenjangan aspek literasi antarkelompok murid.',
      },
    ],
  },
  {
    id: '4.2',
    komponenId: 4,
    kode: 'Butir 4.2',
    judul: 'Capaian Numerasi',
    ringkasan:
      'Capaian pengetahuan, representasi, dan penalaran matematis murid beserta tren peningkatan dan pemerataan capaian numerasi antarkelompok.',
    kriteria: [
      {
        kode: '4.2.1',
        judul: 'Tingkat capaian pengetahuan, representasi, & penalaran matematis',
        deskripsi:
          'Data asesmen menunjukkan penguasaan murid dalam memahami konsep, merepresentasikan situasi, dan melakukan penalaran matematis.',
      },
      {
        kode: '4.2.2',
        judul: 'Proporsi murid mencapai kompetensi harapan',
        deskripsi:
          'Proporsi murid yang memenuhi atau melampaui standar kompetensi numerasi pada jenjang MTs/MA.',
      },
      {
        kode: '4.2.3',
        judul: 'Perkembangan capaian keseluruhan antarperiode',
        deskripsi:
          'Tren capaian numerasi keseluruhan madrasah menunjukkan perkembangan positif antarperiode evaluasi.',
      },
      {
        kode: '4.2.4',
        judul: 'Perkembangan per aspek numerasi antarperiode',
        deskripsi:
          'Tersedia analisis perkembangan per domain/aspek numerasi (bilangan, aljabar, geometri, data & ketidakpastian) antarperiode.',
      },
      {
        kode: '4.2.5',
        judul: 'Pemerataan capaian antarkelompok murid',
        deskripsi:
          'Capaian numerasi merata antarkelompok murid tanpa ketimpangan signifikan antar-rombel atau latar belakang.',
      },
    ],
    dokumenDisarankan: [
      {
        kategori: 'Tabel Rekap',
        judul: 'Tabel Rekap & Analisis Tren Capaian Numerasi Antarperiode',
        deskripsiSingkat: 'Data proporsi kompetensi harapan, rincian domain numerasi, dan pemerataan capaian antarkelas.',
      },
      {
        kategori: 'Program Kerja',
        judul: 'Program Klinik Numerasi & Penguatan Penalaran Matematis Kontekstual',
        deskripsiSingkat: 'Intervensi belajar berbasis analisis domain numerasi terlemah.',
      },
    ],
  },
  {
    id: '4.3',
    komponenId: 4,
    kode: 'Butir 4.3',
    judul: 'Perkembangan Karakter',
    ringkasan:
      'Rekaman perkembangan 8 dimensi karakter profil lulusan dalam laporan asesmen murid secara terukur dan berkesinambungan.',
    kriteria: [
      {
        kode: '4.3.1',
        judul: 'Dimensi 1: Keimanan & ketakwaan',
        deskripsi: 'Laporan asesmen mendokumentasikan perkembangan sikap keimanan, ibadah, dan ketakwaan kepada Tuhan YME.',
      },
      {
        kode: '4.3.2',
        judul: 'Dimensi 2: Kewargaan',
        deskripsi: 'Laporan asesmen mencatat perkembangan sikap kebinekaan, toleransi, dan tanggung jawab kewargaan.',
      },
      {
        kode: '4.3.3',
        judul: 'Dimensi 3: Penalaran kritis',
        deskripsi: 'Laporan asesmen merekam kemampuan murid berpikir kritis, objektif, dan berbasis argumen.',
      },
      {
        kode: '4.3.4',
        judul: 'Dimensi 4: Kreativitas',
        deskripsi: 'Laporan asesmen mencatat inisiatif dan kemampuan murid menghasilkan gagasan atau karya kreatif.',
      },
      {
        kode: '4.3.5',
        judul: 'Dimensi 5: Kolaborasi',
        deskripsi: 'Laporan asesmen menggambarkan kemampuan bekerja sama, berbagi peran, dan peduli dalam tim.',
      },
      {
        kode: '4.3.6',
        judul: 'Dimensi 6: Kemandirian',
        deskripsi: 'Laporan asesmen mencatat kemandirian belajar, inisiatif, dan tanggung jawab pribadi murid.',
      },
      {
        kode: '4.3.7',
        judul: 'Dimensi 7: Kesehatan',
        deskripsi: 'Laporan asesmen memuat perkembangan kesadaran menjaga kesehatan fisik, mental, dan kebersihan diri.',
      },
      {
        kode: '4.3.8',
        judul: 'Dimensi 8: Komunikasi',
        deskripsi: 'Laporan asesmen mencatat kecakapan murid berkomunikasi secara santun, jelas, dan efektif.',
      },
    ],
    dokumenDisarankan: [
      {
        kategori: 'Tabel Rekap',
        judul: 'Tabel Rekap Perkembangan 8 Dimensi Karakter dalam Laporan Asesmen Murid',
        deskripsiSingkat: 'Rekapitulasi agregat capaian 8 dimensi karakter dari rapor P5RA dan penilaian sikap.',
      },
      {
        kategori: 'Modul/Jurnal',
        judul: 'Instrumen Observasi & Rubrik Laporan Asesmen 8 Dimensi Karakter',
        deskripsiSingkat: 'Format rubrik deskriptif yang digunakan wali kelas dalam menyusun laporan perkembangan karakter.',
      },
    ],
  },
  {
    id: '4.4',
    komponenId: 4,
    kode: 'Butir 4.4',
    judul: 'Partisipasi & Capaian Nonakademik (Kelas 4–6 / Sasaran)',
    ringkasan:
      'Persentase murid unik pada kelompok sasaran (Kelas 4–6 / rombel sasaran periode sama) yang memiliki minimal 1 bukti pada kriteria (a)–(f), dihitung 1 kali per murid tanpa wajib menang.',
    catatanKhusus:
      'Aturan Khusus Penskoran Butir 4.4: Tingkat 1 (<25%), Tingkat 2 (25%–50%), Tingkat 3 (>50%–75%), Tingkat 4 (>75%). Rumus: (Jumlah murid kelas sasaran/4–6 dengan minimal 1 bukti pada kriteria a–f ÷ Total seluruh murid kelas pada periode sama) × 100%. Setiap murid dihitung 1 kali; kemenangan tidak wajib.',
    kriteria: [
      {
        kode: '4.4.a',
        judul: '(a) Partisipasi kegiatan/ajang dalam atau luar sekolah',
        deskripsi:
          'Keikutsertaan murid dalam lomba, olimpiade, KSM, MTQ, festival seni, olahraga, atau ajang nonakademik di tingkat madrasah maupun luar madrasah.',
      },
      {
        kode: '4.4.b',
        judul: '(b) Keterampilan nonakademik',
        deskripsi:
          'Penguasaan dan unjuk keterampilan nonakademik seperti tahfidz, tilawah, kaligrafi, pramuka, bela diri, coding, atau kewirausahaan.',
      },
      {
        kode: '4.4.c',
        judul: '(c) Karya/inisiatif yang ditampilkan langsung/digital',
        deskripsi:
          'Karya tulis, buletin, poster, produk daur ulang, vlog edukasi, atau proyek inisiatif murid yang dipamerkan langsung maupun melalui kanal digital.',
      },
      {
        kode: '4.4.d',
        judul: '(d) Kontribusi sosial bagi orang lain/lingkungan',
        deskripsi:
          'Keterlibatan nyata dalam aksi sosial, bakti lingkungan, Jumat bersih, penggalangan donasi kemanusiaan, atau relawan sebaya.',
      },
      {
        kode: '4.4.e',
        judul: '(e) Tanggung jawab dalam kelompok/organisasi/kepanitiaan',
        deskripsi:
          'Peran aktif sebagai pengurus OSIM, MPK, Pramuka, PMR, Rohis, ketua kelas, atau panitia kegiatan hari besar madrasah.',
      },
      {
        kode: '4.4.f',
        judul: '(f) Penghargaan yang diperoleh',
        deskripsi:
          'Piagam, sertifikat prestasi, medali, atau apresiasi resmi dari madrasah maupun lembaga eksternal (kemenangan tidak wajib untuk kategori a–e).',
      },
    ],
    dokumenDisarankan: [
      {
        kategori: 'Tabel Rekap',
        judul: 'Tabel Rekapitulasi Partisipasi Nonakademik Murid Unik & Perhitungan Skor Butir 4.4',
        deskripsiSingkat: 'Daftar verifikasi murid unik per kriteria (a–f) lengkap dengan persentase otomatis sesuai rumus BAN-PDM 2026.',
      },
      {
        kategori: 'Berita Acara',
        judul: 'Berita Acara Verifikasi Bukti Partisipasi Nonakademik Murid (Tanpa Hitung Ganda)',
        deskripsiSingkat: 'Pengesahan kepala madrasah atas rekap bukti sertifikat, foto kegiatan, SK kepanitiaan, dan portofolio karya.',
      },
    ],
  },
];

export function calculateButir44Metrics(data: Butir44Data): {
  persentase: number;
  tingkat: 1 | 2 | 3 | 4;
  labelTingkat: string;
  validCount: number;
} {
  const total = Math.max(0, data.totalMuridPeriode);
  const uniqueCount = Math.min(Math.max(0, data.jumlahMuridUnikDenganBukti), total);
  const persentase = total > 0 ? (uniqueCount / total) * 100 : 0;

  let tingkat: 1 | 2 | 3 | 4 = 1;
  let labelTingkat = 'Tingkat 1 (<25%)';

  if (persentase > 75) {
    tingkat = 4;
    labelTingkat = 'Tingkat 4 (>75%)';
  } else if (persentase > 50) {
    tingkat = 3;
    labelTingkat = 'Tingkat 3 (>50%–75%)';
  } else if (persentase >= 25) {
    tingkat = 2;
    labelTingkat = 'Tingkat 2 (25%–50%)';
  }

  return {
    persentase,
    tingkat,
    labelTingkat,
    validCount: uniqueCount,
  };
}
