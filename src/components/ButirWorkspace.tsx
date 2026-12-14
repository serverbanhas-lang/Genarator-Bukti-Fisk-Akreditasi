import {
  AlertCircle,
  Calculator,
  ChevronLeft,
  ChevronRight,
  FilePlus2,
  Loader2,
  Printer,
} from 'lucide-react';
import { FormEvent, useEffect, useState } from 'react';
import { calculateButir44Metrics, INSTRUMENT_BUTIR } from '../data/instrument2026';
import {
  Butir44Data,
  CriterionAssessment,
  CriterionStatus,
  DocumentCategory,
  GeneratedEvidencePackage,
  InstrumentButir,
  InstrumentKomponen,
  MadrasahProfile,
} from '../types/accreditation';
import { computeButirScore } from '../utils/scoring';
import { DocumentPrintPreview } from './DocumentPrintPreview';

export type WorkspaceTab = 'eds' | 'generator' | 'preview';

interface ButirWorkspaceProps {
  butir: InstrumentButir;
  komponen: InstrumentKomponen;
  profile: MadrasahProfile;
  butirAssessments: Record<string, CriterionAssessment>;
  butir44Data: Butir44Data;
  documentsForButir: GeneratedEvidencePackage[];
  activeTab: WorkspaceTab;
  activeDocId: string | null;
  onChangeTab: (tab: WorkspaceTab) => void;
  onSelectDocId: (docId: string) => void;
  onUpdateCriterion: (criterionKode: string, assessment: CriterionAssessment) => void;
  onMarkAllTerpenuhi: () => void;
  onSaveGeneratedDoc: (doc: GeneratedEvidencePackage) => void;
  onUpdateDocument: (doc: GeneratedEvidencePackage) => void;
  onSelectButir: (butirId: string) => void;
  onOpenCalculator44: () => void;
}

const DOC_CATEGORIES: DocumentCategory[] = [
  'SK',
  'SOP',
  'Program Kerja',
  'Modul/Jurnal',
  'Berita Acara',
  'Tabel Rekap',
];

export function ButirWorkspace({
  butir,
  komponen,
  profile,
  butirAssessments,
  butir44Data,
  documentsForButir,
  activeTab,
  activeDocId,
  onChangeTab,
  onSelectDocId,
  onUpdateCriterion,
  onMarkAllTerpenuhi,
  onSaveGeneratedDoc,
  onUpdateDocument,
  onSelectButir,
  onOpenCalculator44,
}: ButirWorkspaceProps) {
  const defaultPreset = butir.dokumenDisarankan[0];
  const [kategori, setKategori] = useState<DocumentCategory>(defaultPreset?.kategori ?? 'SK');
  const [topikDokumen, setTopikDokumen] = useState<string>(defaultPreset?.judul ?? '');
  const [nomorSuratAwal, setNomorSuratAwal] = useState<string>(
    `0${butir.id.replace('.', '')}/${profile.jenjang}.01/PP.00/07/2026`
  );
  const [tanggalDokumen, setTanggalDokumen] = useState<string>('14 Juli 2026');
  const [konteksTambahan, setKonteksTambahan] = useState<string>('');
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    const preset = butir.dokumenDisarankan[0];
    setKategori(preset?.kategori ?? 'SK');
    setTopikDokumen(preset?.judul ?? `${butir.judul} (${butir.kode})`);
    setNomorSuratAwal(`0${butir.id.replace('.', '')}/${profile.jenjang}.01/PP.00/07/2026`);
    setErrorMsg(null);
  }, [butir.id, butir.judul, butir.kode, butir.dokumenDisarankan, profile.jenjang]);

  const score = computeButirScore(butir, butirAssessments, butir44Data);
  const currentIndex = INSTRUMENT_BUTIR.findIndex((b) => b.id === butir.id);
  const prevButir = currentIndex > 0 ? INSTRUMENT_BUTIR[currentIndex - 1] : null;
  const nextButir =
    currentIndex < INSTRUMENT_BUTIR.length - 1 ? INSTRUMENT_BUTIR[currentIndex + 1] : null;

  const selectedDoc =
    documentsForButir.find((d) => d.id === activeDocId) ?? documentsForButir[0] ?? null;

  const handleGenerate = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setIsGenerating(true);

    try {
      const butir44Metrics = butir.id === '4.4' ? calculateButir44Metrics(butir44Data) : null;

      const res = await fetch('/api/generate-evidence', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          profile,
          butir: {
            id: butir.id,
            kode: butir.kode,
            judul: butir.judul,
            ringkasan: butir.ringkasan,
            komponenJudul: `${komponen.kode}: ${komponen.judul}`,
            catatanKhusus: butir.catatanKhusus,
            kriteria: butir.kriteria.map((k) => ({
              kode: k.kode,
              judul: k.judul,
              deskripsi: k.deskripsi,
              status: butirAssessments[k.kode]?.status ?? 'belum',
              catatan: butirAssessments[k.kode]?.catatan ?? '',
            })),
          },
          kategoriDokumen: kategori,
          topikDokumen: topikDokumen.trim() || `${kategori} ${butir.judul}`,
          nomorSuratAwal: nomorSuratAwal.trim(),
          tanggalDokumen: tanggalDokumen.trim(),
          konteksTambahan: konteksTambahan.trim(),
          butir44Ringkasan: butir44Metrics
            ? {
                totalMuridPeriode: butir44Data.totalMuridPeriode,
                jumlahMuridUnikDenganBukti: butir44Data.jumlahMuridUnikDenganBukti,
                persentase: butir44Metrics.persentase,
                labelTingkat: butir44Metrics.labelTingkat,
                rincianKategori: butir44Data.rincianKategori,
              }
            : undefined,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.error || 'Terjadi kesalahan saat membuat dokumen.');
      }

      const newDoc: GeneratedEvidencePackage = {
        id: `doc_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
        butirId: butir.id,
        createdAt: new Date().toISOString(),
        kategoriDokumen: kategori,
        judulDokumen: data.judulDokumen || topikDokumen,
        nomorSurat: data.nomorSurat || nomorSuratAwal,
        tanggalDokumen: data.tanggalDokumen || tanggalDokumen,
        narasiSispena: data.narasiSispena || '',
        pembukaDokumen: data.pembukaDokumen || '',
        bagianDokumen: Array.isArray(data.bagianDokumen) ? data.bagianDokumen : [],
        penutupDokumen: data.penutupDokumen || '',
        daftarChecklistBukti: Array.isArray(data.daftarChecklistBukti)
          ? data.daftarChecklistBukti
          : [],
        penandaTanganJabatan: data.penandaTanganJabatan || 'Kepala Madrasah',
      };

      onSaveGeneratedDoc(newDoc);
      onSelectDocId(newDoc.id);
      onChangeTab('preview');
    } catch (err: unknown) {
      setErrorMsg(
        err instanceof Error ? err.message : 'Gagal menghubungi server generator dokumen.'
      );
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Butir */}
      <section className="no-print bg-white border border-slate-200 rounded-lg p-6">
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
          <div className="space-y-2 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 font-medium">
              <span className="text-emerald-800 font-semibold">{komponen.kode}</span>
              <span aria-hidden="true">·</span>
              <span>{komponen.judul}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">{butir.kriteria.length} Kriteria</span>
            </div>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900">
              {butir.kode}: {butir.judul}
            </h1>
            <p className="text-sm text-slate-600 leading-relaxed">{butir.ringkasan}</p>
          </div>

          <div className="flex flex-col items-start lg:items-end gap-3 shrink-0">
            <div className="text-left lg:text-right">
              <div className="text-xs text-slate-500">Proyeksi Capaian Mandiri</div>
              <div className="text-lg font-bold text-slate-900 tabular-nums mt-0.5">
                {score.labelTingkat}{' '}
                <span className="text-sm font-mono font-normal text-slate-500">
                  ({score.persentase.toFixed(0)}%)
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={!prevButir}
                onClick={() => prevButir && onSelectButir(prevButir.id)}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-300 rounded hover:bg-slate-50 disabled:opacity-40 disabled:pointer-events-none whitespace-nowrap"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
                <span>{prevButir ? prevButir.id : 'Awal'}</span>
              </button>
              <button
                type="button"
                disabled={!nextButir}
                onClick={() => nextButir && onSelectButir(nextButir.id)}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-300 rounded hover:bg-slate-50 disabled:opacity-40 disabled:pointer-events-none whitespace-nowrap"
              >
                <span>{nextButir ? nextButir.id : 'Akhir'}</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Segmented Workspace Mode Switch */}
        <div className="mt-6 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-md">
            <button
              type="button"
              onClick={() => onChangeTab('eds')}
              className={`px-3.5 py-2 text-xs font-semibold rounded transition-colors whitespace-nowrap ${
                activeTab === 'eds'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              1. Penilaian Mandiri (EDS)
            </button>
            <button
              type="button"
              onClick={() => onChangeTab('generator')}
              className={`px-3.5 py-2 text-xs font-semibold rounded transition-colors whitespace-nowrap ${
                activeTab === 'generator'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              2. Generator Bukti &amp; Sispena
            </button>
            <button
              type="button"
              onClick={() => onChangeTab('preview')}
              className={`px-3.5 py-2 text-xs font-semibold rounded transition-colors whitespace-nowrap ${
                activeTab === 'preview'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              3. Pratinjau Cetak ({documentsForButir.length})
            </button>
          </div>

          {butir.id === '4.4' && (
            <button
              type="button"
              onClick={onOpenCalculator44}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-emerald-800 bg-emerald-50 hover:bg-emerald-100 rounded-md transition-colors whitespace-nowrap"
            >
              <Calculator className="w-3.5 h-3.5" />
              <span>Buka Kalkulator Rumus Butir 4.4</span>
            </button>
          )}
        </div>
      </section>

      {/* TAB 1: PENILAIAN MANDIRI (EDS) */}
      {activeTab === 'eds' && (
        <section className="no-print bg-white border border-slate-200 rounded-lg overflow-hidden">
          <div className="p-5 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-bold text-slate-900">
                Checklist Kriteria Penilaian Mandiri ({butir.kriteria.length} Kriteria)
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Tandai keterpenuhan kondisi faktual di madrasah dan tambahkan catatan bukti nyata untuk memperkaya narasi Sispena.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onMarkAllTerpenuhi}
                className="px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-md transition-colors whitespace-nowrap"
              >
                Tandai Semua Terpenuhi
              </button>
              <button
                type="button"
                onClick={() => onChangeTab('generator')}
                className="px-3.5 py-1.5 text-xs font-semibold text-white bg-emerald-700 hover:bg-emerald-800 rounded-md transition-colors whitespace-nowrap"
              >
                Lanjut Buat Bukti Fisik
              </button>
            </div>
          </div>

          {butir.catatanKhusus && (
            <div className="px-5 py-3.5 bg-amber-50 border-b border-amber-200 text-xs text-amber-900 leading-relaxed">
              <span className="font-bold">Catatan Instrumen: </span>
              {butir.catatanKhusus}
            </div>
          )}

          <div className="divide-y divide-slate-200">
            {butir.kriteria.map((k) => {
              const current: CriterionAssessment = butirAssessments[k.kode] ?? {
                status: 'belum',
                catatan: '',
              };

              const statuses: Array<{ value: CriterionStatus; label: string }> = [
                { value: 'belum', label: 'Belum' },
                { value: 'sebagian', label: 'Sebagian' },
                { value: 'terpenuhi', label: 'Terpenuhi' },
              ];

              return (
                <div key={k.kode} className="p-5 space-y-3">
                  <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                    <div className="space-y-1 max-w-2xl">
                      <div className="flex items-baseline gap-2">
                        <span className="font-mono text-xs font-semibold text-emerald-800 tabular-nums shrink-0">
                          {k.kode}
                        </span>
                        <h3 className="text-sm font-bold text-slate-900">{k.judul}</h3>
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed">{k.deskripsi}</p>
                    </div>

                    <div className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-md shrink-0 self-start">
                      {statuses.map((st) => {
                        const isSelected = current.status === st.value;
                        const activeStyle =
                          st.value === 'terpenuhi'
                            ? 'bg-emerald-700 text-white'
                            : st.value === 'sebagian'
                            ? 'bg-amber-600 text-white'
                            : 'bg-slate-800 text-white';

                        return (
                          <button
                            key={st.value}
                            type="button"
                            onClick={() =>
                              onUpdateCriterion(k.kode, { ...current, status: st.value })
                            }
                            className={`px-3 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap ${
                              isSelected
                                ? activeStyle
                                : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
                            }`}
                          >
                            {st.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <input
                      type="text"
                      value={current.catatan}
                      onChange={(e) =>
                        onUpdateCriterion(k.kode, { ...current, catatan: e.target.value })
                      }
                      placeholder="Catatan bukti faktual di madrasah (opsional, otomatis masuk ke draf dokumen & Sispena)..."
                      className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-md text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-emerald-700 focus:bg-white"
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* TAB 2: GENERATOR BUKTI FISIK & SISPENA */}
      {activeTab === 'generator' && (
        <section className="no-print grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-white border border-slate-200 rounded-lg p-5">
              <h2 className="text-sm font-bold text-slate-900">
                Rekomendasi Bukti Fisik Prioritas Asesor
              </h2>
              <p className="text-xs text-slate-500 mt-1 mb-3">
                Klik salah satu templat di bawah untuk mengisi topik dan kategori dokumen secara otomatis.
              </p>

              <div className="divide-y divide-slate-100 border border-slate-200 rounded-md">
                {butir.dokumenDisarankan.map((preset, idx) => {
                  const isSelected = topikDokumen === preset.judul && kategori === preset.kategori;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => {
                        setKategori(preset.kategori);
                        setTopikDokumen(preset.judul);
                      }}
                      className={`w-full text-left p-3.5 transition-colors ${
                        isSelected ? 'bg-emerald-50' : 'hover:bg-slate-50'
                      }`}
                    >
                      <div className="text-[11px] font-semibold text-emerald-800">
                        {preset.kategori}
                      </div>
                      <div className="text-xs font-bold text-slate-900 mt-0.5">{preset.judul}</div>
                      <div className="text-xs text-slate-500 mt-1 leading-snug">
                        {preset.deskripsiSingkat}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-lg p-6">
            <h2 className="text-base font-bold text-slate-900">
              Konfigurasi Generator Dokumen &amp; Narasi Sispena
            </h2>
            <p className="text-xs text-slate-500 mt-0.5 mb-5">
              Menghasilkan naskah administrasi siap cetak berkop {profile.namaMadrasah} beserta narasi isian Sispena 2026.
            </p>

            {errorMsg && (
              <div className="mb-4 p-3.5 bg-red-50 border border-red-200 rounded-md flex items-start gap-2.5 text-xs text-red-800">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold">Gagal membuat dokumen: </span>
                  {errorMsg}
                </div>
              </div>
            )}

            <form onSubmit={handleGenerate} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Jenis Dokumen Administrasi
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {DOC_CATEGORIES.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setKategori(cat)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap ${
                        kategori === cat
                          ? 'bg-emerald-700 text-white border-emerald-700'
                          : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Judul / Topik Dokumen
                </label>
                <input
                  type="text"
                  required
                  value={topikDokumen}
                  onChange={(e) => setTopikDokumen(e.target.value)}
                  placeholder="Contoh: SK Tim TPPK Madrasah atau SOP Evakuasi Bencana"
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md focus:outline-none focus:border-emerald-700"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Nomor Surat / Kode Dokumen
                  </label>
                  <input
                    type="text"
                    value={nomorSuratAwal}
                    onChange={(e) => setNomorSuratAwal(e.target.value)}
                    className="w-full px-3 py-2 text-sm font-mono border border-slate-300 rounded-md focus:outline-none focus:border-emerald-700"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Tanggal Penetapan Dokumen
                  </label>
                  <input
                    type="text"
                    value={tanggalDokumen}
                    onChange={(e) => setTanggalDokumen(e.target.value)}
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md focus:outline-none focus:border-emerald-700"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Konteks Nyata &amp; Nama Program Khas Madrasah (Opsional)
                </label>
                <textarea
                  rows={4}
                  value={konteksTambahan}
                  onChange={(e) => setKonteksTambahan(e.target.value)}
                  placeholder="Misal: Program Tahfidz Pagi, Riset Karya Ilmiah Remaja (KIR), kerja sama Puskesmas Sukamakmur, nama Waka Kurikulum/Kesiswaan/Guru BK, atau temuan nyata madrasah..."
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md focus:outline-none focus:border-emerald-700"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-3">
                <button
                  type="submit"
                  disabled={isGenerating}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-emerald-700 rounded-md hover:bg-emerald-800 disabled:opacity-60 transition-colors whitespace-nowrap"
                >
                  {isGenerating ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Menyusun Dokumen &amp; Narasi...</span>
                    </>
                  ) : (
                    <>
                      <FilePlus2 className="w-4 h-4" />
                      <span>Hasilkan Dokumen &amp; Narasi Sispena</span>
                    </>
                  )}
                </button>
              </div>
            </form>

            {isGenerating && (
              <div className="mt-6 pt-5 border-t border-slate-100 space-y-2.5 animate-pulse">
                <div className="h-3.5 bg-slate-200 rounded w-1/3" />
                <div className="h-3 bg-slate-100 rounded w-full" />
                <div className="h-3 bg-slate-100 rounded w-5/6" />
                <div className="h-3 bg-slate-100 rounded w-4/6" />
              </div>
            )}
          </div>
        </section>
      )}

      {/* TAB 3: PRATINJAU CETAK & SISPENA */}
      {activeTab === 'preview' && (
        <section className="space-y-4">
          {documentsForButir.length === 0 ? (
            <div className="no-print bg-white border border-slate-200 rounded-lg p-12 text-center">
              <Printer className="w-10 h-10 text-slate-300 mx-auto mb-3" />
              <h2 className="text-sm font-bold text-slate-900">
                Belum Ada Dokumen Bukti Fisik untuk {butir.kode}
              </h2>
              <p className="text-xs text-slate-500 mt-1 max-w-md mx-auto">
                Buat dokumen SK, SOP, Program Kerja, Modul/Jurnal, Berita Acara, atau Tabel Rekap sekaligus dengan narasi isian Sispena 2026.
              </p>
              <button
                type="button"
                onClick={() => onChangeTab('generator')}
                className="mt-4 inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-emerald-700 rounded-md hover:bg-emerald-800"
              >
                <FilePlus2 className="w-4 h-4" />
                <span>Buat Dokumen Sekarang</span>
              </button>
            </div>
          ) : (
            <>
              {documentsForButir.length > 1 && (
                <div className="no-print bg-white border border-slate-200 rounded-lg p-3 flex flex-wrap items-center gap-2">
                  <span className="text-xs font-semibold text-slate-600 px-1">
                    Dokumen Tersimpan ({documentsForButir.length}):
                  </span>
                  {documentsForButir.map((d) => (
                    <button
                      key={d.id}
                      type="button"
                      onClick={() => onSelectDocId(d.id)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-md border transition-colors truncate max-w-xs ${
                        selectedDoc?.id === d.id
                          ? 'bg-emerald-50 text-emerald-900 border-emerald-300 font-semibold'
                          : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      {d.kategoriDokumen}: {d.judulDokumen}
                    </button>
                  ))}
                </div>
              )}

              {selectedDoc && (
                <DocumentPrintPreview
                  doc={selectedDoc}
                  profile={profile}
                  onUpdateDocument={onUpdateDocument}
                />
              )}
            </>
          )}
        </section>
      )}
    </div>
  );
}
