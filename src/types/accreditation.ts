export type MadrasahJenjang = 'MTs' | 'MA';
export type MadrasahStatus = 'Negeri' | 'Swasta';

export interface MadrasahProfile {
  jenjang: MadrasahJenjang;
  status: MadrasahStatus;
  namaMadrasah: string;
  namaYayasan: string;
  nsm: string;
  npsn: string;
  alamat: string;
  kabupatenKota: string;
  provinsi: string;
  telepon: string;
  email: string;
  website: string;
  kepalaMadrasah: string;
  nipKepala: string;
  ketuaTimAkreditasi: string;
  tahunPelajaran: string;
}

export type CriterionStatus = 'belum' | 'sebagian' | 'terpenuhi';

export interface CriterionAssessment {
  status: CriterionStatus;
  catatan: string;
}

export type DocumentCategory =
  | 'SK'
  | 'SOP'
  | 'Program Kerja'
  | 'Modul/Jurnal'
  | 'Berita Acara'
  | 'Tabel Rekap';

export interface ButirPresetDocument {
  kategori: DocumentCategory;
  judul: string;
  deskripsiSingkat: string;
}

export interface InstrumentCriterion {
  kode: string;
  judul: string;
  deskripsi: string;
}

export interface InstrumentButir {
  id: string; // e.g. '1.1'
  komponenId: number; // 1..4
  kode: string; // 'Butir 1.1'
  judul: string;
  ringkasan: string;
  kriteria: InstrumentCriterion[];
  dokumenDisarankan: ButirPresetDocument[];
  catatanKhusus?: string;
}

export interface InstrumentKomponen {
  id: number;
  kode: string;
  judul: string;
  deskripsi: string;
}

export interface GeneratedDocumentSection {
  judulBagian: string;
  isiParagraf?: string[];
  poin?: string[];
  tabel?: {
    kolom: string[];
    baris: string[][];
  };
}

export interface GeneratedEvidencePackage {
  id: string;
  butirId: string;
  createdAt: string;
  kategoriDokumen: DocumentCategory;
  judulDokumen: string;
  nomorSurat: string;
  tanggalDokumen: string;
  narasiSispena: string;
  pembukaDokumen: string;
  bagianDokumen: GeneratedDocumentSection[];
  penutupDokumen: string;
  daftarChecklistBukti: string[];
  penandaTanganJabatan: string;
}

export interface Butir44CategoryCounts {
  a_partisipasiAjang: number;
  b_keterampilanNonakademik: number;
  c_karyaInisiatif: number;
  d_kontribusiSosial: number;
  e_tanggungJawabOrganisasi: number;
  f_penghargaan: number;
}

export interface Butir44Data {
  namaKelompokTarget: string; // e.g., "Kelas 4-6 / Fase B-C" or "Seluruh Murid Kelas Sasaran"
  totalMuridPeriode: number;
  jumlahMuridUnikDenganBukti: number;
  rincianKategori: Butir44CategoryCounts;
  periodeData: string;
  catatanVerifikasi: string;
}

export interface AccreditationWorkspaceState {
  profile: MadrasahProfile;
  assessments: Record<string, Record<string, CriterionAssessment>>; // butirId -> criterionKode -> assessment
  butir44: Butir44Data;
  documents: GeneratedEvidencePackage[];
}
