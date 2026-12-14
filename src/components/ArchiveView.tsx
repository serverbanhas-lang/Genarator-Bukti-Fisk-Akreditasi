import { Download, Eye, FileUp, FolderOpen, Trash2 } from 'lucide-react';
import { ChangeEvent, useMemo, useRef, useState } from 'react';
import { INSTRUMENT_BUTIR, INSTRUMENT_KOMPONEN } from '../data/instrument2026';
import {
  AccreditationWorkspaceState,
  DocumentCategory,
  GeneratedEvidencePackage,
  MadrasahProfile,
} from '../types/accreditation';
import { downloadDocumentAsWord } from '../utils/exportWord';

interface ArchiveViewProps {
  documents: GeneratedEvidencePackage[];
  profile: MadrasahProfile;
  workspaceState: AccreditationWorkspaceState;
  onOpenDocument: (butirId: string, docId: string) => void;
  onDeleteDocument: (docId: string) => void;
  onImportState: (imported: AccreditationWorkspaceState) => void;
}

const CATEGORIES: Array<DocumentCategory | 'Semua'> = [
  'Semua',
  'SK',
  'SOP',
  'Program Kerja',
  'Modul/Jurnal',
  'Berita Acara',
  'Tabel Rekap',
];

export function ArchiveView({
  documents,
  profile,
  workspaceState,
  onOpenDocument,
  onDeleteDocument,
  onImportState,
}: ArchiveViewProps) {
  const [selectedCategory, setSelectedCategory] = useState<DocumentCategory | 'Semua'>('Semua');
  const [selectedKomponen, setSelectedKomponen] = useState<number>(0);
  const [importError, setImportError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const filteredDocs = useMemo(() => {
    return documents.filter((d) => {
      if (selectedCategory !== 'Semua' && d.kategoriDokumen !== selectedCategory) return false;
      if (selectedKomponen !== 0) {
        const butir = INSTRUMENT_BUTIR.find((b) => b.id === d.butirId);
        if (!butir || butir.komponenId !== selectedKomponen) return false;
      }
      return true;
    });
  }, [documents, selectedCategory, selectedKomponen]);

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(workspaceState, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `backup_akreditasi_${profile.namaMadrasah.toLowerCase().replace(/[^a-z0-9]+/g, '_')}_2026.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleImportJson = (e: ChangeEvent<HTMLInputElement>) => {
    setImportError(null);
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result)) as AccreditationWorkspaceState;
        if (!parsed.profile || !parsed.assessments || !Array.isArray(parsed.documents)) {
          throw new Error('Struktur berkas cadangan tidak valid.');
        }
        onImportState(parsed);
      } catch (err: unknown) {
        setImportError(
          err instanceof Error ? err.message : 'Berkas JSON tidak dapat dibaca.'
        );
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <div className="space-y-6">
      <div className="bg-white border border-slate-200 rounded-lg p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900">
            Arsip Bukti Fisik &amp; Cadangan Data Akreditasi
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Kelola seluruh dokumen SK, SOP, Program Kerja, Modul/Jurnal, Berita Acara, dan Tabel Rekap yang telah dihasilkan.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json"
            onChange={handleImportJson}
            className="hidden"
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-300 rounded-md hover:bg-slate-50 whitespace-nowrap"
          >
            <FileUp className="w-4 h-4" />
            <span>Impor Cadangan JSON</span>
          </button>
          <button
            type="button"
            onClick={handleExportJson}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-emerald-700 rounded-md hover:bg-emerald-800 whitespace-nowrap"
          >
            <Download className="w-4 h-4" />
            <span>Ekspor Cadangan JSON</span>
          </button>
        </div>
      </div>

      {importError && (
        <div className="bg-red-50 border border-red-200 text-red-800 text-xs px-4 py-3 rounded-md">
          {importError}
        </div>
      )}

      <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
        <div className="p-4 border-b border-slate-200 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-md">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-2.5 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap ${
                  selectedCategory === cat
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <select
            value={selectedKomponen}
            onChange={(e) => setSelectedKomponen(Number(e.target.value))}
            className="px-3 py-1.5 text-xs font-medium border border-slate-300 rounded-md bg-white text-slate-700 focus:outline-none focus:border-emerald-700"
          >
            <option value={0}>Semua Komponen (1–4)</option>
            {INSTRUMENT_KOMPONEN.map((k) => (
              <option key={k.id} value={k.id}>
                {k.kode}: {k.judul}
              </option>
            ))}
          </select>
        </div>

        {filteredDocs.length === 0 ? (
          <div className="p-12 text-center">
            <FolderOpen className="w-10 h-10 text-slate-300 mx-auto mb-3" />
            <h2 className="text-sm font-bold text-slate-900">Belum Ada Dokumen di Arsip</h2>
            <p className="text-xs text-slate-500 mt-1 max-w-md mx-auto">
              Pilih salah satu dari 23 butir pada menu sebelah kiri lalu jalankan Generator Bukti Fisik untuk membuat SK, SOP, Program Kerja, atau Tabel Rekap.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                  <th className="py-3 px-4">Butir</th>
                  <th className="py-3 px-4">Jenis</th>
                  <th className="py-3 px-4">Judul &amp; Nomor Dokumen</th>
                  <th className="py-3 px-4">Tanggal</th>
                  <th className="py-3 px-4 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {filteredDocs.map((doc) => (
                  <tr key={doc.id} className="hover:bg-slate-50/70">
                    <td className="py-3 px-4 font-mono text-xs font-semibold text-emerald-800 tabular-nums whitespace-nowrap">
                      Butir {doc.butirId}
                    </td>
                    <td className="py-3 px-4 text-xs font-medium text-slate-700 whitespace-nowrap">
                      {doc.kategoriDokumen}
                    </td>
                    <td className="py-3 px-4">
                      <div className="font-semibold text-slate-900 text-sm">{doc.judulDokumen}</div>
                      <div className="text-xs text-slate-500 font-mono mt-0.5">{doc.nomorSurat}</div>
                    </td>
                    <td className="py-3 px-4 text-xs text-slate-600 whitespace-nowrap">
                      {doc.tanggalDokumen}
                    </td>
                    <td className="py-3 px-4 text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => onOpenDocument(doc.butirId, doc.id)}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-emerald-800 bg-emerald-50 hover:bg-emerald-100 rounded"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>Pratinjau</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => downloadDocumentAsWord(doc, profile)}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 rounded"
                          title="Unduh Word (.doc)"
                        >
                          <Download className="w-3.5 h-3.5" />
                          <span>.doc</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => onDeleteDocument(doc.id)}
                          className="p-1.5 text-slate-400 hover:text-red-700 rounded"
                          aria-label="Hapus dokumen"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
