import { DocumentStats, TOCItem, DocumentItem } from '../types';

/**
 * Calculates word count, characters, reading time, and heading count.
 */
export function calculateDocumentStats(markdown: string): DocumentStats {
  const plainText = markdown
    .replace(/```[\s\S]*?```/g, '') // remove code blocks
    .replace(/`.*?`/g, '') // remove inline code
    .replace(/[#*`~_\[\]()!><]/g, '') // remove markdown symbols
    .trim();

  const words = plainText.length > 0 ? plainText.split(/\s+/).filter(Boolean).length : 0;
  const characters = markdown.length;
  const readingTimeMinutes = Math.max(1, Math.ceil(words / 200));
  
  const headingMatches = markdown.match(/^#{1,6}\s+.+$/gm);
  const headingsCount = headingMatches ? headingMatches.length : 0;
  const linesCount = markdown.split('\n').length;

  return {
    words,
    characters,
    readingTimeMinutes,
    headingsCount,
    linesCount,
  };
}

/**
 * Generate anchor-friendly slug from heading text.
 */
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/<[^>]*>/g, '') // remove html tags
    .replace(/[\*\_\`\~]/g, '') // remove markdown formatting
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/**
 * Extract Table of Contents from Markdown string.
 */
export function extractTOC(markdown: string): TOCItem[] {
  const headingRegex = /^(#{1,6})\s+(.+)$/gm;
  const toc: TOCItem[] = [];
  let match: RegExpExecArray | null;

  const seenIds = new Map<string, number>();

  while ((match = headingRegex.exec(markdown)) !== null) {
    const level = match[1].length;
    const rawText = match[2].trim();
    // clean markdown formatting from TOC title
    const cleanText = rawText.replace(/[*_`~[\]]/g, '');
    let id = slugify(cleanText) || `heading-${toc.length}`;

    // Handle duplicates
    const count = seenIds.get(id) || 0;
    if (count > 0) {
      seenIds.set(id, count + 1);
      id = `${id}-${count}`;
    } else {
      seenIds.set(id, 1);
    }

    toc.push({
      id,
      text: cleanText,
      level,
    });
  }

  return toc;
}

/**
 * Extract title from Markdown (first H1 or fallback).
 */
export function extractTitle(markdown: string, fallback: string = 'Untitled Document'): string {
  const match = markdown.match(/^#\s+(.+)$/m);
  if (match && match[1]) {
    return match[1].replace(/[*_`~]/g, '').trim();
  }
  const firstLine = markdown.trim().split('\n')[0];
  if (firstLine && firstLine.length > 0 && firstLine.length < 60) {
    return firstLine.replace(/^[#*-\s]+/, '').trim() || fallback;
  }
  return fallback;
}

export const SAMPLE_DOCUMENTS: DocumentItem[] = [
  {
    id: 'sample-panduan-lengkap',
    title: 'Panduan Lengkap & Showcase Markdown',
    createdAt: Date.now() - 3600000 * 2,
    updatedAt: Date.now() - 3600000 * 2,
    isSample: true,
    content: `# Panduan Lengkap & Showcase Markdown

Selamat datang di **Markdown Reader & Converter**! Aplikasi ini dirancang untuk membaca file Markdown dengan visual yang bersih dan nyaman, serta mengonversinya secara instan ke format **Microsoft Word (.docx)** dan **PDF berkualitas tinggi**.

---

## 📌 Ringkasan Fitur Utama

- 📖 **Penampil Markdown Bersih**: Tampilan tipografi modern, mode malam/siang, dan navigasi daftar isi otomatis.
- 📄 **Konverter ke DOCS (.docx)**: Ekspor langsung ke file Word standar dengan mempertahankan judul, tabel, daftar, dan pemformatan teks.
- 🖨️ **Konverter ke PDF**: Cetak langsung atau simpan file PDF vektor beresolusi tinggi.
- ⚡ **Offline & Siap Pakai**: Bekerja 100% di browser tanpa perlu server eksternal, sangat cepat dan aman.

---

## 1. Tipografi & Pemformatan Teks

Anda dapat menggunakan berbagai gaya teks dasar Markdown:
* Teks **Tebal (Bold)** atau __Strong__
* Teks *Miring (Italic)* atau _Emphasis_
* Teks ~~Dicoret (Strikethrough)~~
* Teks \`Kode Sebaris (Inline Code)\`
* Kombinasi ***Tebal & Miring***

> **Kutipan Inspiratif (Blockquote):**
> "Kesederhanaan adalah kunci kecanggihan tertinggi." — Leonardo da Vinci
> 
> Kutipan dapat memiliki beberapa paragraf dan tetap mempertahankan margin yang elegan saat diekspor ke dokumen Word maupun PDF.

---

## 2. Struktur Daftar & Task List

### Daftar Tak Berurutan (Bullet List)
- Desain antarmuka minimalis dan responsif
- Dukungan mode baca:
  - Mode Terang (*Paper Light*)
  - Mode Hangat (*Sepia Warm*)
  - Mode Gelap (*Slate Dark*)
  - Mode Malam Pekat (*Midnight Dark*)
- Ekspor satu klik tanpa ribet

### Daftar Berurutan (Numbered List)
1. Buka atau seret file \`.md\` ke dalam aplikasi
2. Sesuaikan ukuran font atau tema sesuai kenyamanan membaca
3. Klik tombol **Ekspor** di sudut kanan atas
4. Pilih format **DOCS (.docx)** atau **PDF**

### Daftar Tugas Interaktif (Task List)
- [x] Mendukung pembacaan Markdown standar & GFM (GitHub Flavored Markdown)
- [x] Konversi tabel, kode, dan kutipan ke Microsoft Word
- [x] Navigasi cepat melalui Daftar Isi (Table of Contents)
- [ ] Bagikan dokumen ke rekan kerja

---

## 3. Tabel Data Komprehensif

Tabel terformat secara rapi dengan batas garis, perataan teks, dan latar belakang judul:

| Fitur | Dukungan Web | Format DOCX | Format PDF | Keterangan |
| :--- | :---: | :---: | :---: | :--- |
| **Heading H1-H6** | ✅ Ya | ✅ Ya | ✅ Ya | Hirarki font terstruktur |
| **Tabel Rapi** | ✅ Ya | ✅ Ya | ✅ Ya | Lengkap dengan border & header |
| **Blok Kode** | ✅ Ya | ✅ Ya | ✅ Ya | Font monospace & shading |
| **Daftar Tugas** | ✅ Ya | ✅ Ya | ✅ Ya | Simbol checkbox rapi |
| **Rumus Matematika**| ✅ Ya | ⚠️ Teks | ✅ Ya | Formula KaTeX rendered |

---

## 4. Blok Kode dengan Syntax Highlighting

Contoh potongan kode JavaScript / TypeScript:

\`\`\`typescript
interface DocumentExportOptions {
  format: 'docx' | 'pdf' | 'html';
  fontSize: number;
  orientation: 'portrait' | 'landscape';
}

export async function exportMarkdownDocument(content: string, options: DocumentExportOptions): Promise<void> {
  console.log(\`Mengonversi dokumen ke format \${options.format.toUpperCase()}...\`);
  // Proses konversi berlangsung instan di browser lokal
  return Promise.resolve();
}
\`\`\`

Contoh potongan kode Python untuk pemrosesan teks:

\`\`\`python
def hitung_statistik_kata(teks: str) -> dict:
    kata = teks.split()
    return {
        "total_kata": len(kata),
        "estimasi_baca_menit": max(1, round(len(kata) / 200))
    }

print(hitung_statistik_kata("Halo dunia Markdown yang luar biasa!"))
\`\`\`

---

## 5. Rumus Matematika (KaTeX / LaTeX)

Aplikasi ini mendukung penulisan rumus ilmiah secara sebaris seperti $E = mc^2$ atau rumus integral distribusi normal:

$$
f(x) = \\frac{1}{\\sigma \\sqrt{2\\pi}} e^{-\\frac{1}{2}\\left(\\frac{x-\\mu}{\\sigma}\\right)^2}
$$

Dan matriks matematika:

$$
\\mathbf{A} = \\begin{pmatrix}
a_{11} & a_{12} & a_{13} \\\\
a_{21} & a_{22} & a_{23} \\\\
a_{31} & a_{32} & a_{33}
\\end{pmatrix}
$$

---

## 6. Catatan Khusus & Callout Box

> [!NOTE]
> Anda dapat menyalin hasil konversi ke clipboard kapan saja untuk langsung ditempelkan ke Google Docs atau aplikasi pengolah kata lainnya.

> [!TIP]
> Gunakan pintasan keyboard **Ctrl + P** (atau **Cmd + P**) untuk langsung membuka jendela cetak / simpan sebagai PDF beresolusi tajam!

---

*Dokumen ini siap Anda coba konversikan langsung ke DOCS (.docx) atau PDF sekarang.*
`,
  },
  {
    id: 'sample-laporan-proyek',
    title: 'Laporan Kemajuan Proyek Pengembangan',
    createdAt: Date.now() - 3600000 * 24,
    updatedAt: Date.now() - 3600000 * 24,
    isSample: true,
    content: `# Laporan Kemajuan Proyek: Sistem Informasi Manajemen Dokumen

**Penyusun:** Tim Pengembang Perangkat Lunak  
**Tanggal:** 31 Agustus 2026  
**Status Proyek:** Fase 3 - Pengujian & Finalisasi

---

## 1. Pendahuluan

Laporan ini merangkum pencapaian dan status terkini dari pengembangan aplikasi manajemen dan konversi dokumen. Fokus utama pada iterasi ini adalah memastikan dokumen dapat dibaca secara ergonomis dalam kondisi minim cahaya (mode gelap) serta dapat diekspor secara akurat ke format perkantoran standar.

## 2. Capaian Kerja (Milestones)

### A. Pengoptimalan Antarmuka Pengguna
- Implementasi sistem warna ramah mata dengan kontras rasio WCAG AA.
- Penyediaan opsi tipografi bervariasi: *Plus Jakarta Sans*, *Lora Serif*, dan *Fira Code*.
- Navigasi cepat berbasis Outline Heading otomatis.

### B. Modul Konversi Berkas
- **Modul DOCX**: Menghasilkan dokumen Word standar dengan struktur XML valid.
- **Modul PDF**: Integrasi rendering resolusi tinggi tanpa distorsi tata letak.
- **Modul HTML**: Template mandiri dengan gaya CSS tersemat (*self-contained*).

## 3. Evaluasi Kinerja Sistem

| Metrik Pengujian | Target | Hasil Rata-rata | Status |
| :--- | :---: | :---: | :---: |
| Waktu Muat Awal (*First Load*) | < 1.0 detik | **0.42 detik** | Sesuai Target |
| Waktu Konversi DOCX (10 Halaman) | < 2.0 detik | **0.85 detik** | Sangat Cepat |
| Rasio Ketepatan Format Tabel | 100% | **100%** | Sempurna |
| Penggunaan Memori (*RAM Usage*) | < 50 MB | **28 MB** | Sangat Ringan |

## 4. Rencana Kerja Selanjutnya

1. Melakukan uji kompatibilitas pada berbagai versi Microsoft Word (2016, 2019, 2021, Microsoft 365) serta LibreOffice Writer.
2. Menyediakan template kustom untuk kop surat resmi instansi.
3. Finalisasi dokumentasi pengguna akhir.

---
*Dokumen ini dibuat otomatis sebagai contoh laporan resmi.*
`,
  },
  {
    id: 'sample-tech-spec',
    title: 'Technical Specification & API Architecture',
    createdAt: Date.now() - 3600000 * 48,
    updatedAt: Date.now() - 3600000 * 48,
    isSample: true,
    content: `# Technical Specification: Real-time Markdown Engine

## Abstract
This document outlines the architectural specifications for the client-side Markdown rendering and document generation subsystem. The design prioritizes zero-latency user interaction, full offline capability, and high-fidelity output for both Microsoft Office Open XML (DOCX) and Portable Document Format (PDF).

## Architecture Overview

\`\`\`
+---------------------+     +-----------------------+     +--------------------+
|  Markdown Source    | --> | AST & Tokenizer       | --> | DOCX Builder       |
|  (Input / Editor)   |     | (remark / custom ast) |     | (docx library)     |
+---------------------+     +-----------------------+     +--------------------+
           |                            |                            |
           v                            v                            v
+---------------------+     +-----------------------+     +--------------------+
|  Interactive React  |     | KaTeX & Highlight.js  |     | Vector Print / PDF |
|  Reader DOM View    |     | Extensions Engine     |     | (300 DPI Rendering)|
+---------------------+     +-----------------------+     +--------------------+
\`\`\`

## Key Technical Specifications

### Document Node Mapping
1. **Headings**: Map AST depth \`1..6\` to DOCX \`HeadingLevel.HEADING_1..6\`.
2. **Tables**: Generate \`Table\` entities with calculated column widths, header shading (\`#F1F5F9\`), and unified border styling (\`#CBD5E1\`).
3. **Code Blocks**: Formatted with \`Consolas\` / \`Courier New\` font, \`#F8FAFC\` background fill, and 4pt cell padding.
4. **Lists**: Recursive nested bullet and ordered number item generators.

### Storage & State Management
- Local persistent store using \`localStorage\` key \`md_reader_docs_v1\`.
- Real-time dirty-state tracking with 500ms debounce cycle.
- Graceful fallback for corrupted local entries.
`,
  }
];
